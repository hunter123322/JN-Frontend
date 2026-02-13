import axios from "axios"
import { ref } from "vue"
import { useRoute } from "vue-router"


export type BookingStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export type BookingType = {
    _id: string
    name: string
    email: string
    phone: string
    serviceType: string
    eventDate?: Date
    message: string
    status: BookingStatus
    createdAt: Date
    isRead: boolean
}
export const bookings = ref<BookingType[]>([])

const route = useRoute()

export class Booking {
    static async get() {
        try {
            const { data, status } = await axios.get("http://localhost:3000/bookings")
            if (status !== 200) return

            bookings.value = data
        } catch (error) {

        }
    }

    static async put(option: BookingStatus | "READ", bookingId: string): Promise<boolean> {
        try {
            const { data, status } = await axios.put(`http://localhost:3000/bookings/${bookingId}`, { option: option })
            if (status !== 201) return false

            if (data.message === "updated") return true
            return false
        } catch (error) {
            return false
        }
    }

    static async post() {
        try {
            const { data, status } = await axios.get("http://localhost:3000/bookings")


        } catch (error) {

        }
    }

    static async delete() {
        try {
            const { data, status } = await axios.get("http://localhost:3000/bookings")


        } catch (error) {

        }
    }
}