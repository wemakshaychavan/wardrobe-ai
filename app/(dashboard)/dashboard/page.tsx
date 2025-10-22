import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { OutfitDisplay } from '@/components/outfit/outfit-display'
import { DashboardClient } from './page-client'

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    return null
  }

  // Fetch user's stats
  const [wardrobeCount, outfitCount, latestOutfit] = await Promise.all([
    prisma.wardrobeItem.count({
      where: { userId: session.user.id },
    }),
    prisma.outfitRecommendation.count({
      where: { userId: session.user.id },
    }),
    prisma.outfitRecommendation.findFirst({
      where: { userId: session.user.id },
      include: {
        items: {
          include: {
            wardrobeItem: true,
          },
        },
      },
      orderBy: { generatedAt: 'desc' },
    }),
  ])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome back, {session?.user?.name}!
        </h1>
        <p className="text-slate-600 mt-2">
          {wardrobeCount > 0
            ? "Here's your daily style overview"
            : 'Get started by adding items to your wardrobe'}
        </p>
      </div>

      {wardrobeCount === 0 ? (
        /* Empty State - No Wardrobe */
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👔</div>
              <h2 className="text-2xl font-bold mb-2">Start Your Wardrobe</h2>
              <p className="text-slate-600 mb-6 max-w-md mx-auto">
                Add clothing items to your wardrobe and let AI create amazing outfit
                combinations for you!
              </p>
              <Link href="/wardrobe/upload">
                <Button size="lg">Add Your First Item</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : latestOutfit ? (
        /* Show Latest Outfit */
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Your Latest Outfit</CardTitle>
            <CardDescription>
              AI-generated recommendation from your wardrobe
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OutfitDisplay
              outfit={latestOutfit}
              weather={latestOutfit.weather as any}
            />
          </CardContent>
        </Card>
      ) : (
        /* No Outfits Yet */
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-2xl font-bold mb-2">
                Ready for Your First Outfit?
              </h2>
              <p className="text-slate-600 mb-6">
                You have {wardrobeCount} items in your wardrobe. Let AI create your
                first outfit!
              </p>
              <DashboardClient
                wardrobeCount={wardrobeCount}
                outfitCount={outfitCount}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      {wardrobeCount > 0 && latestOutfit && (
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Wardrobe</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold mb-2">{wardrobeCount}</p>
              <p className="text-slate-600 mb-4">Total Items</p>
              <Link href="/wardrobe">
                <Button variant="outline" className="w-full">
                  Manage Wardrobe
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Outfit History</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold mb-2">{outfitCount}</p>
              <p className="text-slate-600 mb-4">Outfits Generated</p>
              <Link href="/outfits">
                <Button variant="outline" className="w-full">
                  View History
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
            <CardHeader>
              <CardTitle>Premium</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-4 text-sm">
                <li>✓ Unlimited outfits</li>
                <li>✓ Virtual try-on</li>
                <li>✓ Trend alerts</li>
              </ul>
              <Link href="/subscription">
                <Button variant="secondary" className="w-full">
                  Upgrade
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
