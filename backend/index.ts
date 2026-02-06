type User = {
  _id: string,
  username: string,
  email: string,
  passwordHash: string,
  role: "ADMIN" | "DEVELOPER",
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date
}

type Album = {
  _id: string,
  title: string,
  clientName: string,
  category: "Wedding" | "Event" | "Portrait" | "SchoolID" | "Custom",
  coverUrl: string,
  accessCodeHash: string,
  isGold: boolean,
  externalUrl?: string, // for Silver (Google Drive)
  isActive: boolean,
  createdAt: Date
}

type AlbumPhoto = {
  _id: string,
  albumId: string,
  imageUrl: string,
  isFeatured: boolean,
  order: number,
  createdAt: Date
}

type HighlightPhoto = {
  _id: string,
  imageUrl: string,
  isActive: boolean,
  order: number,
  createdAt: Date
}

type Booking = {
  _id: string,
  name: string,
  email: string,
  phone: string,
  serviceType: string,
  eventDate?: Date,
  message: string,
  status: "PENDING" | "APPROVED" | "REJECTED",
  createdAt: Date
}
