import axios from "axios";
import type { AlbumType } from "./admin/Albums.script";
import { ref } from "vue";

export const galleryAlbums = ref<AlbumType[]>([])

export const privateGalleryAlbum = ref<AlbumType[]>([])

export class Gallery {
    static async get() {
        try {
            const token = localStorage.getItem("token") || "";

            const { data, status } = await axios.get("http://localhost:3000/gallery", {
                headers: {
                    Authorization: token
                }
            });
            if (status !== 200) return

            const publicPhoto: any = []
            const privatePhotos: any = []

            data.forEach((e: AlbumType) => {
                if (e.isGold) {
                    privatePhotos.push(e)

                } else {
                    publicPhoto.push(e)
                }
            });

            privateGalleryAlbum.value = privatePhotos
            galleryAlbums.value = publicPhoto
        } catch (error) {

        }
    }

    static async getPrivateAlbum(accessCode: string) {
        try {
            const response = await axios.get("http://localhost:3000/gallery/PrivateAlbum", { params: { accessCode: accessCode } })
            if (response.status !== 200) return

            const token = response.headers["authorization"];
            console.log(token);

            if (token) {
                localStorage.setItem("token", token);
            }

            privateGalleryAlbum.value = response.data
        } catch (error) {

        }
    }
}