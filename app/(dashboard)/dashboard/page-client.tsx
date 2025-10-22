'use client'

import { GenerateOutfitModal } from '@/components/outfit/generate-outfit-modal'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface DashboardClientProps {
  wardrobeCount: number
  outfitCount: number
}

export function DashboardClient({ wardrobeCount, outfitCount }: DashboardClientProps) {
  return (
    <>
      {/* Generate Outfit Button */}
      <GenerateOutfitModal />

      {/* Stats */}
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="text-center p-6 bg-white rounded-lg border">
          <p className="text-4xl font-bold mb-2">{wardrobeCount}</p>
          <p className="text-slate-600 mb-4">Wardrobe Items</p>
          <Link href="/wardrobe">
            <Button variant="outline" className="w-full">
              Manage Wardrobe
            </Button>
          </Link>
        </div>

        <div className="text-center p-6 bg-white rounded-lg border">
          <p className="text-4xl font-bold mb-2">{outfitCount}</p>
          <p className="text-slate-600 mb-4">Outfits Generated</p>
          <Link href="/outfits">
            <Button variant="outline" className="w-full">
              View History
            </Button>
          </Link>
        </div>
      </div>
    </>
  )
}
