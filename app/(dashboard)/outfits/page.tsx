import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { GenerateOutfitModal } from '@/components/outfit/generate-outfit-modal'
import { Calendar, MapPin, ThermometerSun, ThumbsUp, ThumbsDown } from 'lucide-react'

export default async function OutfitsPage() {
  const session = await auth()

  if (!session?.user) {
    return null
  }

  // Fetch all outfit recommendations with items
  const outfits = await prisma.outfitRecommendation.findMany({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          wardrobeItem: true,
        },
      },
    },
    orderBy: { generatedAt: 'desc' },
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Outfit History</h1>
          <p className="text-slate-600 mt-2">
            {outfits.length > 0
              ? `You've generated ${outfits.length} outfit${outfits.length === 1 ? '' : 's'}`
              : 'No outfits generated yet'}
          </p>
        </div>
        <GenerateOutfitModal />
      </div>

      {/* Empty State */}
      {outfits.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-2xl font-bold mb-2">No Outfits Yet</h2>
              <p className="text-slate-600 mb-6 max-w-md mx-auto">
                Start generating AI-powered outfit recommendations based on your wardrobe and the weather!
              </p>
              <GenerateOutfitModal />
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Outfit Grid */
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outfits.map((outfit: any) => {
            const weather = outfit.weather as any
            const aiResponse = JSON.parse(outfit.aiResponse)
            const outfitItems = outfit.items

            return (
              <Link
                key={outfit.id}
                href={`/outfits/${outfit.id}`}
                className="group"
              >
                <Card className="h-full transition-all hover:shadow-lg hover:scale-[1.02]">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg capitalize">
                          {outfit.occasion}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(outfit.generatedAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </CardDescription>
                      </div>
                      {/* Rating Badge */}
                      {outfit.rating !== null && (
                        <div
                          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            outfit.rating === 1
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {outfit.rating === 1 ? (
                            <>
                              <ThumbsUp className="w-3 h-3" />
                              Liked
                            </>
                          ) : (
                            <>
                              <ThumbsDown className="w-3 h-3" />
                              Disliked
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent>
                    {/* Weather Info */}
                    {weather && (
                      <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
                        {weather.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {weather.location}
                          </div>
                        )}
                        {weather.temperature !== undefined && (
                          <div className="flex items-center gap-1">
                            <ThermometerSun className="w-4 h-4" />
                            {Math.round(weather.temperature)}°F
                          </div>
                        )}
                      </div>
                    )}

                    {/* Outfit Items Grid */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {outfitItems.slice(0, 6).map((item: any, index: number) => (
                        <div
                          key={item.id}
                          className="aspect-square rounded-lg overflow-hidden bg-slate-100 border-2 border-slate-200"
                        >
                          {item.wardrobeItem.thumbnailUrl || item.wardrobeItem.imageUrl ? (
                            <Image
                              src={item.wardrobeItem.thumbnailUrl || item.wardrobeItem.imageUrl}
                              alt={item.wardrobeItem.category}
                              width={200}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 text-2xl">
                              👕
                            </div>
                          )}
                        </div>
                      ))}
                      {outfitItems.length > 6 && (
                        <div className="aspect-square rounded-lg overflow-hidden bg-slate-100 border-2 border-slate-200 flex items-center justify-center">
                          <span className="text-slate-600 font-medium text-sm">
                            +{outfitItems.length - 6}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Styling Tip Preview */}
                    {aiResponse.stylingTips && (
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {aiResponse.stylingTips[0]}
                      </p>
                    )}

                    {/* Worn Badge */}
                    {outfit.worn && (
                      <div className="mt-3 inline-flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                        ✓ Worn
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}

      {/* Stats Footer */}
      {outfits.length > 0 && (
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-slate-900">
                  {outfits.length}
                </p>
                <p className="text-sm text-slate-600 mt-1">Total Outfits</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-slate-900">
                  {outfits.filter((o: any) => o.worn).length}
                </p>
                <p className="text-sm text-slate-600 mt-1">Worn</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-slate-900">
                  {outfits.filter((o: any) => o.rating === 1).length}
                </p>
                <p className="text-sm text-slate-600 mt-1">Liked</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
