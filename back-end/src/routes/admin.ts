import { Router, Request, Response } from "express";
import { IUser, User } from "../models/User";
import { Album, IAlbum } from "../models/Album";
import { AlbumPhoto } from "../models/AlbumPhoto";
import { HighlightPhoto } from "../models/HighlightPhoto";
import { Service, About } from "../models/Service";
import { Booking } from "../models/Booking";
import { jwtMiddleware, generateToken, verifyToken } from "../middleware/jwt";
import { blob } from "../utils/minio";
import { adminOnly } from "../middleware/adminOnly";
import multer from "multer";
import type { IAlbumPhoto } from "../models/AlbumPhoto";
import mongoose, { ObjectId } from "mongoose";
import { collapseTextChangeRangesAcrossMultipleVersions, isBlock } from "typescript";
const upload = multer({ storage: multer.memoryStorage() });

const router = Router();

// Auth
router.post("/auth/login", async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Try Again" });
        }

        const user = await User.findOne<IUser>({ email });

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await Bun.password.verify(
            password,
            user.passwordHash
        );

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = generateToken({
            username: user.username,
            role: user.role
        });
        console.log(token, "sucess")
        res
            .setHeader("Authorization", `Bearer ${token}`)
            .status(200)
            .json({ message: "Login successful" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

router.put("/albums/edit", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const formData = req.body as IAlbum

        if (!formData) {
            res.status(400).json({ message: "Data required" });
            return
        }

        const { coverUrl, ...updateData } = formData

        const updatedData = await Album.findByIdAndUpdate(updateData._id, updateData, { new: true });
        if (!updatedData) {
            res.status(400).json({ message: `Failed to update the ${formData.title} album` });
            return
        }

        res.status(201).json(updatedData)
    } catch (error) {
        console.log(error);

    }
});

router.post("/albums", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const albumForm = req.body as IAlbum
        if (!albumForm) {
            res.status(400).json({ message: "input field required" })
            return;
        }
        const album = await Album.insertOne(albumForm);

        res.status(201).json(album)
    } catch (error) {
        console.log(error)
    }
});
router.post("/albums/cover/:id", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const albumId = req.params.id as string
        const { photoId } = req.body

        if (!photoId) {
            res.status(400).json({ message: "No picture selected" })
            return
        }

        const data = await Album.findByIdAndUpdate<IAlbum>(albumId, { coverUrl: photoId }, { new: true })
        if (!data) {
            res.status(400).json({ message: "Failed to update the cover" })
            return
        }
        const newCover = await AlbumPhoto.findById(photoId)
        if (!newCover) throw new Error()

        data.coverUrl = await blob.presign(newCover?.imageUrl, {
            method: "GET",
            expiresIn: 60 * 60
        })

        res.status(201).json(data)
    } catch (error) {
        console.log(error)
    }
});
router.get("/albums", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const albums = await Album.aggregate([
            {
                $addFields: {
                    coverUrlSafe: {
                        $cond: [
                            { $or: [{ $eq: ["$coverUrl", ""] }, { $eq: ["$coverUrl", null] }] },
                            null,
                            "$coverUrl"
                        ]
                    }
                }
            },
            { $sort: { createdAt: -1 } },
            { $limit: 20 },
            {
                $lookup: {
                    from: "albumphotos",
                    let: { coverId: "$coverUrlSafe" },
                    pipeline: [
                        {
                            $match: {
                                $expr: { $eq: ["$_id", { $toObjectId: "$$coverId" }] }
                            }
                        }
                    ],
                    as: "coverPhoto"
                }
            },
            {
                $unwind: {
                    path: "$coverPhoto",
                    preserveNullAndEmptyArrays: true
                }
            }
        ]);

        // generate presigned URLs for cover photos
        for (const album of albums) {
            if (album.coverPhoto?.imageUrl && album.coverUrl) {
                album.coverUrl = blob.presign(album.coverPhoto.imageUrl, {
                    method: "GET",
                    expiresIn: 60 * 60 // 1 hour
                });
                delete album.coverPhoto
            }
        }
        console.log(albums);

        res.status(200).json(albums);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/albums/:id", jwtMiddleware, async (req: Request, res: Response) => {
    const albumId = req.params.id

    const albums = await AlbumPhoto.find({ albumId: albumId }).sort({ createdAt: -1 })

    for (const album of albums) {
        let presignedUrl = '';
        presignedUrl = blob.presign(album.imageUrl, {
            method: "GET",
            expiresIn: 60 * 60
        });
        album.imageUrl = presignedUrl;
    }
    console.log(albums);

    res.status(200).json(albums);
});

router.delete("/albums/:id", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const albumId = req.params.id as string
        if (!albumId) {
            res.status(400).json({ message: "Album required" });
            return;
        }

        const deletedAlbum = await Album.findByIdAndDelete(albumId);

        if (!deletedAlbum) {
            return res.status(404).json({ message: "Album not found" });
        }

        const photos = await AlbumPhoto.find({ albumId: deletedAlbum._id });

        for (const photo of photos) {
            if (photo.imageUrl) {
                try {
                    await blob.delete(photo.imageUrl); // make sure your helper deletes by path
                } catch (err) {
                    console.error(`Failed to delete file ${photo.imageUrl}:`, err);
                }
            }
        }

        await AlbumPhoto.deleteMany({ albumId: deletedAlbum._id });

        res.status(200).json({ message: "Album deleted" })
    } catch (error) {
        console.log(error);
    }
});

// Album Photos
router.post(
    "/albums/:id/photos",
    upload.single("file"),
    jwtMiddleware,
    async (req: Request, res: Response) => {
        try {
            const file = req.file
            const fileSize = req.file?.size ?? 0
            const albumId = req.params.id as string

            if (!file) {
                res.status(400).json({ error: "No file uploaded" })
                return
            }

            const fileKey = `albums/${albumId}/${Date.now()}_${file.originalname}`

            // 1. Write image to blob storage
            await blob.write(fileKey, file.buffer, {
                type: file.mimetype,
                retry: 5
            })

            // 2. Save DB record
            const photo: IAlbumPhoto = {
                imageUrl: fileKey,
                albumId: albumId,
                isFeatured: false,
                order: 0,
                fileSizeMB: Math.round((fileSize / (1024 * 1024)) * 10000) / 10000
            }

            const photoData = await AlbumPhoto.insertOne(photo)

            if (!photoData) {
                res.status(400).json({ error: "Failed to save photo record" })
                return;
            }

            // 3. Resolve blob image URL
            const imageUrl = blob.presign(fileKey, {
                method: "GET",
                expiresIn: 60 * 60 // 1 hour
            });

            // 4. Return minimal frontend-ready payload
            return res.status(201).json({
                _id: photoData._id,
                albumId: albumId,
                imageUrl: imageUrl
            })
        } catch (error) {
            console.error(error)
            res.status(500).json({ error: "Internal server error" })
        }
    }
)



router.delete("/photos/:id", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const photoId = req.params.id as string
        console.log(photoId);

        if (!photoId) {
            res.status(400).json({ message: "Try Again" })
            return
        }

        const deletePhoto = await AlbumPhoto.findOneAndDelete<IAlbumPhoto>({ _id: photoId })
        if (!deletePhoto) {
            res.status(400).json({ message: "Error deleting the photo" })
            return
        }

        await blob.delete(deletePhoto.imageUrl);

        res.status(200).json({ message: "Deleted" })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Internal server error" })

    }
});

// highlights
router.get("/admin/highlights/collection", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const type = req.query.type as string;

        if (!type || !["master", "normal"].includes(type)) {
            res.status(400).json({
                message: "Invalid type. Must be 'master' or 'normal'",
            });
            return
        }

        const highlights = await HighlightPhoto.find({ type: type })
            .limit(50)
            .sort({ order: 1, createdAt: -1 })
            .lean();


        for (const album of highlights) {
            let presignedUrl = '';
            presignedUrl = blob.presign(album.imageUrl, {
                method: "GET",
                expiresIn: 60 * 60
            });
            album.imageUrl = presignedUrl;
        }

        res.status(200).json(highlights);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch highlights",
        });
    }
});

router.post("/admin/highlights/collection/master", upload.single("file"), jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const file = req.file
        const fileSize = req.file?.size ?? 0
        const { order } = req.body;


        if (!file) {
            res.status(400).json({ message: "Invalid payload" });
            return
        }

        const highlightCount = await HighlightPhoto.find({ type: "master" })
        if (highlightCount.length >= 15) {
            res.status(400).json({ message: "Number of master highlight reached" })
            return
        }

        const fileKey = `highlights/master/${Date.now()}_${file.originalname}`

        await blob.write(fileKey, file.buffer, {
            type: file.mimetype,
            retry: 5
        })

        const newHighlight = await HighlightPhoto.insertOne({
            imageUrl: fileKey,
            isActive: false,
            order: order,
            type: "master",
            caption: "",
            fileSizeMB: Math.round((fileSize / (1024 * 1024)) * 10000) / 10000,
        });

        const imageUrl = blob.presign(fileKey, {
            method: "GET",
            expiresIn: 60 * 60 // 1 hour
        });

        newHighlight.imageUrl = imageUrl

        res.status(201).json(newHighlight);
    } catch (error) {
        res.status(500).json({ message: "Failed to create highlight" });
    }
});

router.post("/admin/highlights/collection/normal", upload.single("file"), jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const file = req.file
        const fileSize = req.file?.size ?? 0
        const {
            isActive,
            caption,
        } = req.body;

        if (!file) {
            res.status(400).json({ message: "Invalid payload" });
            return
        }

        const fileKey = `highlights/normal/${Date.now()}_${file.originalname}`

        await blob.write(fileKey, file.buffer, {
            type: file.mimetype,
            retry: 5
        })

        const newHighlight = await HighlightPhoto.create({
            imageUrl: fileKey,
            isActive: isActive ?? false,
            order: 0,
            type: "normal",
            caption: caption ?? "",
            fileSizeMB: Math.round((fileSize / (1024 * 1024)) * 10000) / 10000,
        });

        res.status(201).json(newHighlight);
    } catch (error) {
        res.status(500).json({ message: "Failed to create highlight" });
    }
});

router.put("/admin/highlights/collection/reorder", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const type = req.query.type as string;
        const { outdatedData } = req.body;

        if (!type || !["master", "normal"].includes(type)) {
            res.status(400).json({ message: "Invalid type" });
            return
        }

        if (!Array.isArray(outdatedData) || outdatedData.length === 0) {
            res.status(400).json({ message: "Invalid update payload" });
            return
        }

        const limitedData = outdatedData.slice(0, outdatedData.length);

        const operations = limitedData.map((item: any, index: number) => ({
            updateOne: {
                filter: { _id: item._id, type },
                update: {
                    $set: {
                        order: item.order ?? index,
                    },
                },
            },
        }));

        const result = await HighlightPhoto.bulkWrite(operations);

        res.status(200).json({
            matched: result.matchedCount,
            modified: result.modifiedCount,
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to update highlight" });
    }
});

router.delete("/admin/highlights/collection/:id", jwtMiddleware, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const highlight = await HighlightPhoto.findById(id);

        if (!highlight) {
            return res.status(404).json({ message: "Highlight not found" });
        }

        // delete from blob storage
        await blob.delete(highlight.imageUrl);

        await HighlightPhoto.findByIdAndDelete(id);

        return res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to delete highlight" });
    }
});

// Dashboard
router.get("/admin/dashboard", jwtMiddleware, async (req: Request, res: Response) => {
    try {

    } catch (error) {

    }
})

export default router;
