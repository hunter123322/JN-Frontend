import axios from "axios"
import { photos } from "./AlbumPhotos.script"
import { ref } from "vue";

export type AlbumType = {
    _id: string;
    title: string;
    clientName: string;
    category: "Wedding" | "Event" | "Portrait" | "SchoolID" | "Custom";
    coverUrl: string;
    accessCode: string;
    isGold: boolean;
    externalUrl?: string;
    createdAt: string;
    updatedAt: string
}

export const albums = ref<AlbumType[]>([])

export class Album {
    static async open(albumId: string) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;


            const { data, status } = await axios.get(`http://localhost:3000/albums/${albumId}`, {
                headers: {
                    Authorization: token
                }
            })
            if (status !== 200) return
            photos.value = data
        } catch (error) {

        }
    }

    static async init() {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.get("http://localhost:3000/albums", {
                headers: {
                    Authorization: token
                }
            })
            if (status !== 200) return
            albums.value = data
        } catch (error) {
            console.log(error);

        }
    }

    static async edit(form: AlbumType) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.put("http://localhost:3000/albums/edit", form, {
                headers: {
                    Authorization: token
                }
            })
            if (status !== 201) return

            const i = albums.value.findIndex(a => a._id === form._id)
            if (i !== -1) albums.value[i] = { ...form }
        } catch (error) {

        }
    }

    static async create(albumFrom: AlbumType) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.post("http://localhost:3000/albums/", albumFrom, {
                headers: {
                    Authorization: token
                }
            })
            console.log(status);

            if (status !== 201) return
            albums.value.unshift(data)
        } catch (error) {

        }
    }

    static async delete(albumId: string) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const { data, status } = await axios.delete(`http://localhost:3000/albums/${albumId}`, {
                headers: {
                    Authorization: token
                }
            })
            if (status !== 200) return false
            return true
        } catch (error) {

        }
    }
}