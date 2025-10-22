'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WardrobeItemCard } from '@/components/wardrobe/wardrobe-item-card'
import type { WardrobeItemData } from '@/types'

export default function WardrobePage() {
  const router = useRouter()
  const [items, setItems] = useState<WardrobeItemData[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string | null>(null)

  // Fetch wardrobe items
  useEffect(() => {
    fetchItems()
  }, [filter])

  const fetchItems = async () => {
    try {
      const url = filter
        ? `/api/wardrobe?category=${filter}`
        : '/api/wardrobe'

      const response = await fetch(url)
      if (!response.ok) throw new Error('Failed to fetch items')

      const data = await response.json()
      setItems(data)
    } catch (error) {
      console.error('Error fetching items:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/wardrobe/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete item')

      // Remove from state
      setItems(items.filter((item) => item.id !== id))
    } catch (error) {
      console.error('Error deleting item:', error)
      alert('Failed to delete item')
    }
  }

  const handleToggleFavorite = async (id: string, isFavorite: boolean) => {
    try {
      const response = await fetch(`/api/wardrobe/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite }),
      })

      if (!response.ok) throw new Error('Failed to update item')

      // Update state
      setItems(
        items.map((item) =>
          item.id === id ? { ...item, isFavorite } : item
        )
      )
    } catch (error) {
      console.error('Error updating item:', error)
    }
  }

  const categories = [
    { value: null, label: 'All Items' },
    { value: 'shirt', label: 'Shirts' },
    { value: 'pants', label: 'Pants' },
    { value: 'dress', label: 'Dresses' },
    { value: 'shoes', label: 'Shoes' },
    { value: 'outerwear', label: 'Outerwear' },
    { value: 'accessories', label: 'Accessories' },
  ]

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-slate-600">Loading your wardrobe...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Wardrobe</h1>
          <p className="text-slate-600 mt-1">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your collection
          </p>
        </div>
        <Button onClick={() => router.push('/wardrobe/upload')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
        {categories.map((category) => (
          <Button
            key={category.value || 'all'}
            variant={filter === category.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(category.value)}
            className="whitespace-nowrap"
          >
            {category.label}
          </Button>
        ))}
      </div>

      {/* Empty state */}
      {items.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-lg">
          <div className="text-6xl mb-4">👔</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Your wardrobe is empty
          </h2>
          <p className="text-slate-600 mb-6">
            Start by adding your first clothing item
          </p>
          <Button onClick={() => router.push('/wardrobe/upload')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Item
          </Button>
        </div>
      ) : (
        /* Grid */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((item) => (
            <WardrobeItemCard
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
