import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting large wardrobe seed (400+ items)...')

  // Get the test user
  const user = await prisma.user.findFirst({
    where: { email: 'test@example.com' },
  })

  if (!user) {
    throw new Error('Test user not found. Run seed-wardrobe.ts first.')
  }

  console.log('Using user:', user.email)

  // Define comprehensive wardrobe templates
  const categories = {
    shirt: {
      subCategories: ['t-shirt', 'button-up', 'polo', 'henley', 'tank-top', 'sweater', 'hoodie', 'blouse'],
      patterns: ['solid', 'striped', 'plaid', 'graphic', 'floral', 'polka-dot'],
      colors: ['white', 'black', 'navy', 'gray', 'red', 'blue', 'green', 'yellow', 'pink', 'purple', 'beige', 'brown', 'orange'],
      seasons: [['all-season'], ['spring', 'summer', 'fall'], ['fall', 'winter'], ['spring', 'summer']],
      occasions: [['casual'], ['work', 'casual'], ['formal', 'work'], ['party']],
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a',
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990',
        'https://images.unsplash.com/photo-1581655353564-df123a1eb820',
      ],
    },
    pants: {
      subCategories: ['jeans', 'chinos', 'dress-pants', 'cargo-pants', 'joggers', 'leggings', 'shorts'],
      patterns: ['solid', 'distressed', 'washed'],
      colors: ['blue', 'black', 'gray', 'beige', 'khaki', 'navy', 'brown', 'white', 'olive'],
      seasons: [['all-season'], ['spring', 'summer'], ['fall', 'winter']],
      occasions: [['casual'], ['work'], ['formal'], ['sport']],
      images: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d',
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a',
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80',
        'https://images.unsplash.com/photo-1506629082955-511b1aa562c8',
      ],
    },
    shoes: {
      subCategories: ['sneakers', 'dress-shoes', 'boots', 'sandals', 'loafers', 'heels', 'flats', 'athletic'],
      patterns: ['solid', 'leather', 'canvas', 'suede'],
      colors: ['white', 'black', 'brown', 'navy', 'gray', 'beige', 'red', 'blue'],
      seasons: [['all-season'], ['spring', 'summer'], ['fall', 'winter']],
      occasions: [['casual'], ['formal'], ['sport'], ['work']],
      images: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772',
        'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4',
        'https://images.unsplash.com/photo-1608256246200-53e635b5b65f',
        'https://images.unsplash.com/photo-1605348532760-6753d2c43329',
      ],
    },
    outerwear: {
      subCategories: ['jacket', 'blazer', 'coat', 'cardigan', 'vest', 'parka', 'windbreaker', 'bomber'],
      patterns: ['solid', 'leather', 'denim', 'quilted', 'wool'],
      colors: ['black', 'navy', 'brown', 'gray', 'beige', 'olive', 'burgundy', 'camel'],
      seasons: [['fall', 'winter', 'spring'], ['fall', 'winter'], ['spring', 'fall']],
      occasions: [['casual'], ['formal', 'work'], ['sport']],
      images: [
        'https://images.unsplash.com/photo-1551028719-00167b16eac5',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf',
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea',
        'https://images.unsplash.com/photo-1539533018447-63fcce2678e3',
      ],
    },
    dress: {
      subCategories: ['casual-dress', 'cocktail-dress', 'maxi-dress', 'sundress', 'wrap-dress', 'shift-dress'],
      patterns: ['solid', 'floral', 'striped', 'polka-dot', 'abstract'],
      colors: ['black', 'red', 'blue', 'navy', 'white', 'pink', 'green', 'purple', 'beige'],
      seasons: [['spring', 'summer', 'fall'], ['spring', 'summer'], ['all-season']],
      occasions: [['casual'], ['party', 'date'], ['formal'], ['work']],
      images: [
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8',
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1',
        'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03',
      ],
    },
    accessories: {
      subCategories: ['watch', 'belt', 'hat', 'scarf', 'sunglasses', 'bag', 'jewelry', 'tie'],
      patterns: ['solid', 'patterned', 'leather', 'metal'],
      colors: ['black', 'brown', 'silver', 'gold', 'navy', 'red', 'beige', 'multicolor'],
      seasons: [['all-season'], ['winter'], ['summer']],
      occasions: [['casual'], ['formal'], ['work'], ['party']],
      images: [
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314',
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
        'https://images.unsplash.com/photo-1506152983158-b4a74a01c721',
        'https://images.unsplash.com/photo-1622519407650-3df9883f76e5',
      ],
    },
  }

  const brands = ['Nike', 'Adidas', 'Zara', 'H&M', 'Uniqlo', 'Gap', 'Levi\'s', 'Ralph Lauren', 'Tommy Hilfiger', 'Calvin Klein', null, null]
  const tags = {
    casual: ['casual', 'comfortable', 'everyday', 'relaxed'],
    formal: ['formal', 'elegant', 'professional', 'sophisticated'],
    sport: ['athletic', 'sporty', 'active', 'performance'],
    seasonal: ['lightweight', 'breathable', 'warm', 'cozy', 'insulated'],
  }

  let itemCount = 0
  const targetCount = 450

  console.log(`Generating ${targetCount} wardrobe items...`)

  // Generate items for each category
  for (const [category, config] of Object.entries(categories)) {
    const itemsPerCategory = Math.floor(targetCount / Object.keys(categories).length)

    for (let i = 0; i < itemsPerCategory; i++) {
      const subCategory = config.subCategories[Math.floor(Math.random() * config.subCategories.length)]
      const pattern = config.patterns[Math.floor(Math.random() * config.patterns.length)]
      const color = config.colors[Math.floor(Math.random() * config.colors.length)]
      const secondaryColor = Math.random() > 0.7 ? config.colors[Math.floor(Math.random() * config.colors.length)] : null
      const season = config.seasons[Math.floor(Math.random() * config.seasons.length)]
      const occasion = config.occasions[Math.floor(Math.random() * config.occasions.length)]
      const imageUrl = config.images[Math.floor(Math.random() * config.images.length)]
      const brand = brands[Math.floor(Math.random() * brands.length)]

      // Generate relevant tags
      const itemTags: string[] = []
      if (occasion.includes('casual')) itemTags.push(...tags.casual.slice(0, 2))
      if (occasion.includes('formal')) itemTags.push(...tags.formal.slice(0, 2))
      if (occasion.includes('sport')) itemTags.push(...tags.sport.slice(0, 2))
      itemTags.push(...tags.seasonal.slice(0, 1))
      itemTags.push(pattern)
      if (subCategory) itemTags.push(subCategory)

      // Add brand as tag if exists
      if (brand) itemTags.push(brand)

      const colors = secondaryColor ? [color, secondaryColor] : [color]

      await prisma.wardrobeItem.create({
        data: {
          userId: user.id,
          imageUrl: `${imageUrl}?w=800&q=80`,
          thumbnailUrl: `${imageUrl}?w=400&q=80`,
          category,
          subCategory,
          color: colors,
          pattern,
          brand,
          tags: itemTags,
          season,
          occasion,
          isFavorite: Math.random() > 0.9, // 10% favorites
          timesWorn: Math.floor(Math.random() * 20),
          lastWorn: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) : null,
        },
      })

      itemCount++
      if (itemCount % 50 === 0) {
        console.log(`  Created ${itemCount} items...`)
      }
    }
  }

  console.log(`\n✅ Successfully created ${itemCount} wardrobe items!`)
  console.log(`\nYour wardrobe now has a huge variety of:`)
  console.log(`  - Shirts & Tops`)
  console.log(`  - Pants & Bottoms`)
  console.log(`  - Shoes & Footwear`)
  console.log(`  - Outerwear & Jackets`)
  console.log(`  - Dresses`)
  console.log(`  - Accessories`)
  console.log(`\nLogin with: test@example.com / password123`)
}

main()
  .catch((e) => {
    console.error('Error seeding large wardrobe:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
