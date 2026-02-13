import { data } from "autoprefixer";
import axios from "axios";
import { ref } from "vue";

export type HighlightPhoto = {
    _id?: string
    albumId: string
    imageUrl: string
    isFeatured: boolean
    order: number
    type: "master" | "normal"
}
type FormUpload = {
    albumId: string;
    isFeatured: boolean;
    order: any;
    type: string;
    file: {
        buffer: number[];
        originalname: string;
        mimetype: string;
    };
}

export const highlightPhotos = ref<HighlightPhoto[]>([])





export class HighlightMaster {
    static async init(type: "master" | "normal") {
        try {
            const token = localStorage.getItem("token");
            if (!token) return

            const { data, status } = await axios.get("http://localhost:3000/admin/highlights/collection", {
                headers: {
                    Authorization: token
                },
                params: { type: type }
            })
            if (status !== 200) return

            highlightPhotos.value = data
        } catch (error) {

        }
    }

    static async upload(form: FormData) {
        try {
            const token = localStorage.getItem("token");
            if (!token) return

            const { data, status } = await axios.post("http://localhost:3000/admin/highlights/collection/master", form, {
                headers:
                    { Authorization: token }
            })

            if (status !== 201) return

            highlightPhotos.value.push(data)
        } catch (error) {

        }
    }
}
