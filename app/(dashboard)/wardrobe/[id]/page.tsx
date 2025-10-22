'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { ArrowLeft, Heart, Trash2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import type { WardrobeItemData } from '@/types'

export default function WardrobeItemPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const [item, setItem] = useState<WardrobeItemData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    category: '',
    brand: '',
    color: '',
    tags: '',
    season: '',
    occasion: '',
  })

  useEffect(() => {
    fetchItem()
  }, [params.id])

  const fetchItem = async () => {
    try {
      const response = await fetch(`/api/wardrobe/${params.id}`)
      if (!response.ok) throw new Error('Item not found')

      const data = await response.json()
      setItem(data)
      setFormData({
        category: data.category,
        brand: data.brand || '',
        color: data.color.join(', '),
        tags: data.tags.join(', '),
        season: data.season.join(', '),
        occasion: data.occasion.join(', '),
      })
    } catch (error) {
      console.error('Error fetching item:', error)
      router.push('/wardrobe')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!item) return

    setSaving(true)
    try {
      const response = await fetch(`/api/wardrobe/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: formData.category,
          brand: formData.brand || null,
          color: formData.color.split(',').map((c) => c.trim()).filter(Boolean),
          tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
          season: formData.season.split(',').map((s) => s.trim()).filter(Boolean),
          occasion: formData.occasion.split(',').map((o) => o.trim()).filter(Boolean),
        }),
      })

      if (!response.ok) throw new Error('Failed to update item')

      const updated = await response.json()
      setItem(updated)
      setEditing(false)
    } catch (error) {
      console.error('Error updating item:', error)
      alert('Failed to update item')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const response = await fetch(`/api/wardrobe/${params.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete item')

      router.push('/wardrobe')
    } catch (error) {
      console.error('Error deleting item:', error)
      alert('Failed to delete item')
    }
  }

  const handleToggleFavorite = async () => {
    if (!item) return

    try {
      const response = await fetch(`/api/wardrobe/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite: !item.isFavorite }),
      })

      if (!response.ok) throw new Error('Failed to update item')

      const updated = await response.json()
      setItem(updated)
    } catch (error) {
      console.error('Error updating item:', error)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-slate-600">Loading item...</p>
        </div>
      </div>
    )
  }

  if (!item) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back button */}
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Wardrobe
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div>
          <Card className="overflow-hidden">
            <div className="relative aspect-square">
              <Image
                src={item.imageUrl}
                alt={item.category}
                fill
                className="object-cover"
              />
            </div>
          </Card>

          {/* Actions */}
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleToggleFavorite}
            >
              <Heart
                className={`w-4 h-4 mr-2 ${
                  item.isFavorite ? 'fill-red-500 text-red-500' : ''
                }`}
              />
              {item.isFavorite ? 'Favorited' : 'Add to Favorites'}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        {/* Details */}
        <div>
          <Card>
            <CardContent className="pt-6">
              {editing ? (
                <div className="space-y-4">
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
                    >
                      <option value="shirt">Shirt</option>
                      <option value="pants">Pants</option>
                      <option value="dress">Dress</option>
                      <option value="shoes">Shoes</option>
                      <option value="outerwear">Outerwear</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  {/* Brand */}
                  <div>
                    <Label htmlFor="brand">Brand (optional)</Label>
                    <Input
                      id="brand"
                      value={formData.brand}
                      onChange={(e) =>
                        setFormData({ ...formData, brand: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  {/* Color */}
                  <div>
                    <Label htmlFor="color">Colors (comma-separated)</Label>
                    <Input
                      id="color"
                      value={formData.color}
                      onChange={(e) =>
                        setFormData({ ...formData, color: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  {/* Tags */}
                  <div>
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) =>
                        setFormData({ ...formData, tags: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  {/* Season */}
                  <div>
                    <Label htmlFor="season">Seasons (comma-separated)</Label>
                    <Input
                      id="season"
                      placeholder="e.g., spring, summer"
                      value={formData.season}
                      onChange={(e) =>
                        setFormData({ ...formData, season: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  {/* Occasion */}
                  <div>
                    <Label htmlFor="occasion">Occasions (comma-separated)</Label>
                    <Input
                      id="occasion"
                      placeholder="e.g., casual, work"
                      value={formData.occasion}
                      onChange={(e) =>
                        setFormData({ ...formData, occasion: e.target.value })
                      }
                      className="mt-2"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setEditing(false)}
                      disabled={saving}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex-1"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <h1 className="text-2xl font-bold capitalize">
                      {item.category}
                    </h1>
                    <Button size="sm" onClick={() => setEditing(true)}>
                      Edit
                    </Button>
                  </div>

                  {item.brand && (
                    <div>
                      <Label className="text-slate-500">Brand</Label>
                      <p className="mt-1">{item.brand}</p>
                    </div>
                  )}

                  <div>
                    <Label className="text-slate-500">Colors</Label>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      {item.color.map((color, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-slate-100 rounded-full text-sm"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  {item.tags.length > 0 && (
                    <div>
                      <Label className="text-slate-500">Tags</Label>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        {item.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-slate-50 border border-slate-200 rounded text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.season.length > 0 && (
                    <div>
                      <Label className="text-slate-500">Seasons</Label>
                      <p className="mt-1">{item.season.join(', ')}</p>
                    </div>
                  )}

                  {item.occasion.length > 0 && (
                    <div>
                      <Label className="text-slate-500">Occasions</Label>
                      <p className="mt-1">{item.occasion.join(', ')}</p>
                    </div>
                  )}

                  <div className="pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <Label className="text-slate-500">Times Worn</Label>
                        <p className="mt-1 font-semibold">{item.timesWorn}</p>
                      </div>
                      {item.lastWorn && (
                        <div>
                          <Label className="text-slate-500">Last Worn</Label>
                          <p className="mt-1 font-semibold">
                            {new Date(item.lastWorn).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                      <div>
                        <Label className="text-slate-500">Added</Label>
                        <p className="mt-1 font-semibold">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
