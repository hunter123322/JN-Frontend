import { Router, Request, Response } from "express";
import { HighlightPhoto } from "../models/HighlightPhoto";
import { Album, IAlbum } from "../models/Album";
import { Service } from "../models/Service";
import { About } from "../models/Service";
import { Booking } from "../models/Booking";
import { blob } from "../utils/minio";
import { AlbumPhoto } from "../models/AlbumPhoto";
import { generateToken, jwtMiddleware, jwtPublicMiddleware } from "../middleware/jwt";
import jwt from "jsonwebtoken";

const router = Router();

function badRequest(res: Response, message: string) {
    return res.status(400).json({ message });
}

function notFound(res: Response, message = "Resource not found") {
    return res.status(404).json({ message });
}

router.get("/highlights", async (_req: Request, res: Response) => {
    try {
        const highlights = await HighlightPhoto
            .find({ isActive: true })
            .sort({ order: 1 })
            .lean();

        res.json(highlights);
    } catch (error) {
        console.error("GET /highlights", error);
        res.status(500).json({ message: "Failed to fetch highlights" });
    }
});

router.get("/albums/public", async (_req, res) => {
    try {
        const albums = await Album.find({ isActive: true }).lean();
        res.json(albums);
    } catch (error) {
        console.error("GET /albums/public", error);
        res.status(500).json({ message: "Failed to fetch albums" });
    }
});

router.get("/services", async (_req, res) => {
    try {
        const services = await Service.find({ isActive: true }).lean();
        res.json(services);
    } catch (error) {
        console.error("GET /services", error);
        res.status(500).json({ message: "Failed to fetch services" });
    }
});

router.get("/services/:id", async (req, res) => {
    try {
        const service = await Service.findById(req.params.id).lean();

        if (!service) {
            return notFound(res, "Service not found");
        }

        res.json(service);
    } catch (error) {
        console.error("GET /services/:id", error);
        res.status(500).json({ message: "Failed to fetch service" });
    }
});

router.get("/about", async (_req, res) => {
    try {
        const about = await About.findOne().lean();

        if (!about) {
            return notFound(res, "About content not found");
        }

        res.json(about);
    } catch (error) {
        console.error("GET /about", error);
        res.status(500).json({ message: "Failed to fetch about content" });
    }
});

// ________________
router.get("/jwtCheck", async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers["authorization"];

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

        return res.status(200).json({ message: "Authorize" });

    } catch (error: any) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        }

        return res.status(401).json({ message: "Invalid token" });
    }
});

router.post("/bookings", async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            serviceType,
            date,
            message
        } = req.body;

        const booking = new Booking({
            name,
            email,
            phone,
            serviceType,
            eventDate: date ? new Date(date) : undefined,
            message,
        });

        await booking.save();

        res.status(201).json({
            message: "Booking submitted successfully",
            booking
        });
    } catch (error) {
        console.error("POST /bookings", error);
        res.status(500).json({ message: "Internal Server Error" })

    }
});

router.get("/bookings", async (req: Request, res: Response) => {
    try {
        const bookings = await Booking.find()
            .sort({ createdAt: -1 })
            .limit(100);

        res.status(200).json(bookings)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

router.put("/bookings/:id", async (req: Request, res: Response) => {
    try {
        const bookingId = req.params.id as string
        const updateBody = req.body

        if (!bookingId) {
            res.status(400).json({ message: "Booking required" })
            return
        }

        if (updateBody.option === "READ") {
            const bookingUpdate = await Booking.findByIdAndUpdate(bookingId, { isRead: true }, { new: true });
            if (!bookingUpdate) {
                res.status(400).json({ message: `Failed to update the booking to ${updateBody.option}` })
                return
            }
        } else {

            const bookingUpdate = await Booking.findByIdAndUpdate(bookingId, { status: updateBody.option }, { new: true });
            if (!bookingUpdate) {
                res.status(400).json({ message: `Failed to update the booking to ${updateBody.option}` })
                return
            }
        }

        res.status(201).json({ message: "updated" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" })

    }
})

// Gallery
router.get("/gallery", async (req: Request, res: Response) => {
    try {
        const tokenHeaders = (req.headers["authorization"] || "") as string
        const token: any = jwt.decode(tokenHeaders.split(" ")[1]) || ""

        const albums = await Album.aggregate([
            {
                $match: {
                    $or: [
                        { isGold: false },
                        { accessCode: token.accessCode ?? "", isGold: true }
                    ]
                }
            },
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
        res.status(500).json({ message: "Internal Server Error" })

    }
})

router.get("/gallery/public/:id", async (req: Request, res: Response) => {
    try {
        const galleryId = req.params.id as string
        console.log(1);

        if (!galleryId) {
            res.status(400).json({ message: "Try again" })
            return
        }
        console.log(1);


        const album = await Album.findById<IAlbum>(galleryId)
        if (album?.isGold) {
            res.status(400).json({ message: "The album is for gold user" })
            return
        }
        console.log(1);

        const albums = await AlbumPhoto.find({ albumId: galleryId }).sort({ createdAt: -1 })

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
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" })
    }
})

router.get("/gallery/private/:id", jwtPublicMiddleware, async (req: Request, res: Response) => {
    try {
        const galleryId = req.params.id as string
        console.log(1);

        if (!galleryId) {
            res.status(400).json({ message: "Try again" })
            return
        }
        console.log(1);


        const album = await Album.findById<IAlbum>(galleryId)
        if (!album?.isGold) {
            res.status(400).json({ message: "The album is for gold user" })
            return
        }
        console.log(1);

        const albums = await AlbumPhoto.find({ albumId: galleryId }).sort({ createdAt: -1 })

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
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" })
    }
})

router.get("/gallery/PrivateAlbum", async (req: Request, res: Response) => {
    try {
        const accessCode = req.query.accessCode as string
        if (!accessCode) {
            res.status(400).json({ message: "Access code required" })
            return
        }

        const privateAlbum = await Album.aggregate([
            {
                $match: { accessCode: accessCode }
            },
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
        if (!privateAlbum) {
            res.status(400).json({ message: "Access code invalid" })
            return
        }

        const token = generateToken({ accessCode: privateAlbum[0].accessCode })
        if (!token) {
            res.status(400).json({ message: "Failed to access the album" })
            return
        }

        for (const album of privateAlbum) {
            if (album.coverPhoto?.imageUrl && album.coverUrl) {
                album.coverUrl = blob.presign(album.coverPhoto.imageUrl, {
                    method: "GET",
                    expiresIn: 60 * 60
                });
                delete album.coverPhoto
            }
        }

        res
            .setHeader("Authorization", `Bearer ${token}`)
            .status(200)
            .json(privateAlbum);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" })
    }
})
export default router;
