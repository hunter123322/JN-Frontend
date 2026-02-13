# Bun TypeScript Photo Album Backend

This project is a backend API for a photo album service, built with Bun, TypeScript, MongoDB, and MinIO.

## Features
- User authentication (JWT)
- Role-based access control (admin only)
- Album, photo, highlight, booking, and service management
- File uploads to MinIO

## Routes
### Public
- GET /highlights
- GET /albums/public
- POST /albums/access
- GET /services
- GET /services/:id
- GET /about
- POST /bookings

### Admin (JWT-protected, admin only)
- POST /auth/login
- POST /auth/logout
- CRUD for albums, photos, highlights, services, bookings
- GET /admin/metrics
- PUT /about

## Setup
1. Install Bun: https://bun.sh/
2. Run `bun install` to install dependencies
3. Configure `.env` for MongoDB and MinIO
4. Start server: `bun run src/index.ts`

## Environment Variables
- MONGO_URI
- MINIO_ENDPOINT
- MINIO_PORT
- MINIO_ACCESS_KEY
- MINIO_SECRET_KEY
- MINIO_BUCKET
- JWT_SECRET
- PORT

## Folder Structure
- src/models
- src/routes
- src/middleware
- src/utils

## Notes
- Only users with role `ADMIN` can access admin routes.
- File uploads use Bun's S3Client for MinIO.

## Replace placeholder values in `.env` before running.
"# JN-Frontend" 
"# JN-Frontend" 
"# JN-Frontend" 
"# JN-Frontend" 
"# JN-Frontend" 
