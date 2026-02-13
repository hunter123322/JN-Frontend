import { ref } from "vue"
import type { PhotoType } from "./admin/AlbumPhotos.script"
import axios from "axios"

export const publicPhotos = ref<PhotoType[]>([])
export const privatePhotos = ref<PhotoType[]>([])

export class PublicPhoto {
    static async get(paramsId: string) {
        try {
            const { data, status } = await axios.get(`http://localhost:3000/gallery/public/${paramsId}`)
            if (status !== 200) return

            publicPhotos.value = data
        } catch (error) {

        }
    }
    static async privateGet(paramsId: string) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.get(`http://localhost:3000/gallery/private/${paramsId}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            )
            console.log(data, "wiwiwiw");

            if (status !== 200) return

            privatePhotos.value = data
        } catch (error) {

        }
    }
}