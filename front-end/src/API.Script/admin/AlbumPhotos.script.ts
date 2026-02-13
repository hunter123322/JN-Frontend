import axios from 'axios'
import { ref } from 'vue';
import { albums } from './Albums.script';

export const photos = ref<PhotoType[]>([
    {
        _id: "698859ed5a7a320e1c6e5978",
        albumId: "1",
        imageUrl: "http://localhost:9000/m.a-img/albums/1/1770552483091_IMG_20260122_101615_268.jpg?X-Amz-Acl=public-read&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minioadmin%2F20260208%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20260208T131439Z&X-Amz-Expires=3600&X-Amz-Signature=81ac014a735767d5379918c73310602854bedcb34fc456e4ce429d28133486b6&X-Amz-SignedHeaders=host",
        isFeatured: false,
        order: 1

    }
])

export type PhotoType = {
    _id: string;
    albumId: string;
    imageUrl: string;
    isFeatured: boolean;
    order: number;
}

const API_BASE = 'http://localhost:3000/albums'

export interface UploadPhotoOptions {
    file: File
}

/**
 * Upload a single photo to an album
 */
export async function uploadPhotoAPI(
    albumId: string,
    options: UploadPhotoOptions
) {
    const { file } = options
    if (!file) return

    // 1. Convert File → ArrayBuffer
    const buffer = await file.arrayBuffer()

    // 2. Rewrap buffer as Blob (IMPORTANT)
    const blob = new Blob([buffer], { type: file.type })

    // 3. Send as multipart
    const formData = new FormData()
    formData.append("file", blob, file.name)
    formData.append("albumId", albumId)

    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await axios.post(
        `${API_BASE}/${albumId}/photos`,
        formData,
        {
            headers: { "Content-Type": "multipart/form-data", Authorization: token },
        }
    )

    return res.data as PhotoType
}

/**
 * Bulk delete photos
 */
export async function bulkDeletePhotosAPI(photoIds: string[]) {
    const res = await axios.delete(`${API_BASE}/photos`, { data: { ids: photoIds } })
    return res.data
}

export class Photo {
    static async cover(photo_id: string, albumId: string) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.post(`http://localhost:3000/albums/cover/${albumId}`,
                { photoId: photo_id },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            if (status !== 200) return;

            albums.value = data;

        } catch (error) {
            console.error(error);
        }
    }

    static async deletePhoto(photoId: string) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.delete(`http://localhost:3000/photos/${photoId}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            )
            if (status !== 200) return false

            return true
        } catch (error) {
            return false
        }
    }
}