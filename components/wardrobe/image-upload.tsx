'use client'

import { useState, useRef, DragEvent, ChangeEvent } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { X, Upload, Image as ImageIcon } from 'lucide-react'

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  preview?: string | null
  onClear?: () => void
}

export function ImageUpload({ onImageSelect, preview, onClear }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find((file) =>
      file.type.startsWith('image/')
    )

    if (imageFile) {
      onImageSelect(imageFile)
    }
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files[0]) {
      onImageSelect(files[0])
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {preview ? (
        <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-slate-200">
          <Image
            src={preview}
            alt="Preview"
            fill
            className="object-cover"
          />
          {onClear && (
            <button
              onClick={onClear}
              className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          className={`
            w-full aspect-square rounded-lg border-2 border-dashed
            flex flex-col items-center justify-center cursor-pointer
            transition-colors
            ${
              isDragging
                ? 'border-primary bg-primary/5'
                : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
            }
          `}
        >
          <div className="flex flex-col items-center gap-4 p-8">
            {isDragging ? (
              <Upload className="w-16 h-16 text-primary animate-bounce" />
            ) : (
              <ImageIcon className="w-16 h-16 text-slate-400" />
            )}
            <div className="text-center">
              <p className="text-lg font-medium text-slate-700">
                {isDragging ? 'Drop your image here' : 'Upload an image'}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Drag and drop or click to browse
              </p>
              <p className="text-xs text-slate-400 mt-2">
                PNG, JPG, WebP up to 10MB
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
