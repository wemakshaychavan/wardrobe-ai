'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageUpload } from '@/components/wardrobe/image-upload'

export default function UploadPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    category: 'shirt',
    color: '',
    tags: '',
  })

  const handleImageSelect = (selectedFile: File) => {
    setFile(selectedFile)
    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleClearImage = () => {
    setFile(null)
    setPreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      setError('Please select an image')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Create form data
      const uploadData = new FormData()
      uploadData.append('file', file)
      uploadData.append('category', formData.category)
      uploadData.append('color', formData.color)
      uploadData.append('tags', formData.tags)

      // Upload
      const response = await fetch('/api/wardrobe/upload', {
        method: 'POST',
        body: uploadData,
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Upload failed')
      }

      // Success - redirect to wardrobe
      router.push('/wardrobe')
      router.refresh()
    } catch (error: any) {
      setError(error.message || 'Failed to upload item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Back button */}
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Wardrobe
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Add New Item</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}

            {/* Image Upload */}
            <div>
              <Label>Item Photo</Label>
              <div className="mt-2">
                <ImageUpload
                  onImageSelect={handleImageSelect}
                  preview={preview}
                  onClear={handleClearImage}
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mt-2"
                disabled={loading}
              >
                <option value="shirt">Shirt</option>
                <option value="pants">Pants</option>
                <option value="dress">Dress</option>
                <option value="shoes">Shoes</option>
                <option value="outerwear">Outerwear</option>
                <option value="accessories">Accessories</option>
                <option value="shorts">Shorts</option>
                <option value="skirt">Skirt</option>
                <option value="jacket">Jacket</option>
              </select>
            </div>

            {/* Color */}
            <div>
              <Label htmlFor="color">
                Colors (comma-separated)
              </Label>
              <Input
                id="color"
                placeholder="e.g., blue, white, navy"
                value={formData.color}
                onChange={(e) =>
                  setFormData({ ...formData, color: e.target.value })
                }
                disabled={loading}
                className="mt-2"
              />
              <p className="text-xs text-slate-500 mt-1">
                Enter the main colors of the item
              </p>
            </div>

            {/* Tags */}
            <div>
              <Label htmlFor="tags">
                Tags (comma-separated)
              </Label>
              <Input
                id="tags"
                placeholder="e.g., casual, summer, cotton"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
                }
                disabled={loading}
                className="mt-2"
              />
              <p className="text-xs text-slate-500 mt-1">
                Add tags to help organize and find this item
              </p>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={loading}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!file || loading}
                className="flex-1"
              >
                {loading ? 'Uploading...' : 'Add to Wardrobe'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Tips */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">Tips for best results:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use clear, well-lit photos</li>
          <li>• Show the full item against a plain background</li>
          <li>• Take photos from the front</li>
          <li>• Add accurate colors and tags for better outfit recommendations</li>
        </ul>
      </div>
    </div>
  )
}
