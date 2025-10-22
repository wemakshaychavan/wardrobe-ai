import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import sharp from 'sharp'
import crypto from 'crypto'

export interface UploadResult {
  url: string
  thumbnailUrl: string
  filename: string
}

/**
 * Upload and process an image file
 * For development: saves to public/uploads
 * For production: switch to AWS S3 or Firebase Storage
 */
export async function uploadImage(
  file: File,
  folder: string = 'wardrobe'
): Promise<UploadResult> {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // Generate unique filename
  const hash = crypto.randomBytes(16).toString('hex')
  const ext = file.name.split('.').pop()
  const filename = `${hash}.${ext}`
  const thumbnailFilename = `${hash}_thumb.${ext}`

  // Create upload directory if it doesn't exist
  const uploadDir = join(process.cwd(), 'public', 'uploads', folder)
  await mkdir(uploadDir, { recursive: true })

  // Process and save original image (max 1200px width)
  const originalPath = join(uploadDir, filename)
  await sharp(buffer)
    .resize(1200, 1200, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: 85 })
    .toFile(originalPath)

  // Create thumbnail (300px width)
  const thumbnailPath = join(uploadDir, thumbnailFilename)
  await sharp(buffer)
    .resize(300, 300, {
      fit: 'cover',
    })
    .jpeg({ quality: 80 })
    .toFile(thumbnailPath)

  return {
    url: `/uploads/${folder}/${filename}`,
    thumbnailUrl: `/uploads/${folder}/${thumbnailFilename}`,
    filename,
  }
}

/**
 * Validate image file
 */
export function validateImage(file: File): { valid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024 // 10MB
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Please upload a JPEG, PNG, or WebP image.',
    }
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File too large. Maximum size is 10MB.',
    }
  }

  return { valid: true }
}

/**
 * AWS S3 Upload (for production)
 * Uncomment and configure when ready to deploy
 */
/*
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'

const s3Client = new S3Client({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})

export async function uploadToS3(
  buffer: Buffer,
  filename: string,
  contentType: string
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET!,
    Key: `uploads/${filename}`,
    Body: buffer,
    ContentType: contentType,
  })

  await s3Client.send(command)

  return `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/uploads/${filename}`
}
*/
