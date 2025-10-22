'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sparkles } from 'lucide-react'

interface GenerateOutfitModalProps {
  trigger?: React.ReactNode
  onSuccess?: (outfitId: string) => void
}

export function GenerateOutfitModal({ trigger, onSuccess }: GenerateOutfitModalProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    occasion: 'casual',
    city: 'San Francisco',
    useWeather: true,
  })

  const handleGenerate = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/outfit/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to generate outfit')
      }

      const data = await response.json()

      // Close modal
      setOpen(false)

      // Callback or navigate
      if (onSuccess) {
        onSuccess(data.id)
      } else {
        router.push(`/outfits/${data.id}`)
      }

      router.refresh()
    } catch (error: any) {
      setError(error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button size="lg">
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Outfit
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate Your Perfect Outfit</DialogTitle>
          <DialogDescription>
            AI will create a personalized outfit based on your wardrobe, weather, and occasion.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              {error}
            </div>
          )}

          {/* Occasion */}
          <div className="space-y-2">
            <Label htmlFor="occasion">Occasion</Label>
            <select
              id="occasion"
              value={formData.occasion}
              onChange={(e) =>
                setFormData({ ...formData, occasion: e.target.value })
              }
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              disabled={loading}
            >
              <option value="casual">Casual</option>
              <option value="work">Work</option>
              <option value="formal">Formal</option>
              <option value="date">Date Night</option>
              <option value="party">Party</option>
              <option value="sport">Sport/Gym</option>
              <option value="outdoor">Outdoor Activity</option>
            </select>
          </div>

          {/* City */}
          <div className="space-y-2">
            <Label htmlFor="city">Your Location</Label>
            <Input
              id="city"
              placeholder="e.g., New York, London"
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              disabled={loading}
            />
            <p className="text-xs text-slate-500">
              Used to get current weather for outfit suggestions
            </p>
          </div>

          {/* Weather Toggle */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="useWeather"
              checked={formData.useWeather}
              onChange={(e) =>
                setFormData({ ...formData, useWeather: e.target.checked })
              }
              className="w-4 h-4 rounded border-gray-300"
              disabled={loading}
            />
            <Label htmlFor="useWeather" className="cursor-pointer">
              Consider current weather
            </Label>
          </div>

          {/* Info Box */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              AI will analyze your entire wardrobe and create an outfit that:
            </p>
            <ul className="text-sm text-blue-800 mt-2 space-y-1">
              <li>✓ Matches the occasion</li>
              <li>✓ Works with current weather</li>
              <li>✓ Has great color coordination</li>
              <li>✓ Includes styling tips</li>
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <span className="animate-spin mr-2">⚡</span>
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
