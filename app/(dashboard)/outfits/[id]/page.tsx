import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { notFound, redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { OutfitDisplay } from '@/components/outfit/outfit-display'
import { OutfitRatingClient, MarkAsWornClient } from './page-client'

interface OutfitDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function OutfitDetailPage({ params }: OutfitDetailPageProps) {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  const { id } = await params

  // Fetch the outfit with all items
  const outfit = await prisma.outfitRecommendation.findUnique({
    where: { id },
    include: {
      items: {
        include: {
          wardrobeItem: true,
        },
      },
    },
  })

  // Check if outfit exists and belongs to user
  if (!outfit || outfit.userId !== session.user.id) {
    notFound()
  }

  const weather = outfit.weather as any

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link href="/outfits" className="inline-flex items-center text-slate-600 hover:text-slate-900 mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Outfit History
      </Link>

      {/* Outfit Display */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl capitalize">{outfit.occasion} Outfit</CardTitle>
              <p className="text-slate-600 mt-1">
                Generated on {new Date(outfit.generatedAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            {/* Rating Component */}
            <OutfitRatingClient outfitId={outfit.id} currentRating={outfit.rating} />
          </div>
        </CardHeader>

        <CardContent>
          <OutfitDisplay outfit={outfit} weather={weather} />

          {/* Mark as Worn Button */}
          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">Did you wear this outfit?</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Track your outfit usage to get better recommendations
                </p>
              </div>
              <MarkAsWornClient outfitId={outfit.id} isWorn={outfit.worn} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="mt-6 flex gap-4">
        <Link href="/dashboard" className="flex-1">
          <Button variant="outline" className="w-full">
            Go to Dashboard
          </Button>
        </Link>
        <Link href="/wardrobe" className="flex-1">
          <Button variant="outline" className="w-full">
            View Wardrobe
          </Button>
        </Link>
      </div>
    </div>
  )
}
