import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting wardrobe seed...')

  // Create or get test user
  let user = await prisma.user.findFirst({
    where: { email: 'test@example.com' },
  })

  if (!user) {
    console.log('Creating test user...')
    const hashedPassword = await bcrypt.hash('password123', 10)
    user = await prisma.user.create({
      data: {
        email: 'test@example.com',
        name: 'Test User',
        password: hashedPassword,
      },
    })
    console.log('Test user created:', user.email)
  } else {
    console.log('Using existing user:', user.email)
  }

  // Sample wardrobe items with placeholder images
  const sampleItems = [
    {
      category: 'shirt',
      subCategory: 't-shirt',
      color: ['white'],
      pattern: 'solid',
      tags: ['casual', 'comfortable', 'cotton'],
      season: ['spring', 'summer', 'fall', 'all-season'],
      occasion: ['casual', 'work'],
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      description: 'White T-Shirt',
    },
    {
      category: 'shirt',
      subCategory: 'button-up',
      color: ['blue'],
      pattern: 'solid',
      tags: ['formal', 'elegant', 'cotton'],
      season: ['all-season'],
      occasion: ['work', 'formal'],
      imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
      description: 'Blue Button-Up Shirt',
    },
    {
      category: 'pants',
      subCategory: 'jeans',
      color: ['blue', 'denim'],
      pattern: 'solid',
      tags: ['casual', 'durable', 'denim'],
      season: ['all-season'],
      occasion: ['casual', 'work'],
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
      description: 'Blue Jeans',
    },
    {
      category: 'pants',
      subCategory: 'chinos',
      color: ['beige', 'khaki'],
      pattern: 'solid',
      tags: ['casual', 'comfortable', 'cotton'],
      season: ['spring', 'summer', 'fall'],
      occasion: ['casual', 'work'],
      imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
      description: 'Beige Chinos',
    },
    {
      category: 'shoes',
      subCategory: 'sneakers',
      color: ['white'],
      pattern: 'solid',
      tags: ['casual', 'comfortable', 'sporty'],
      season: ['all-season'],
      occasion: ['casual', 'sport'],
      imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
      description: 'White Sneakers',
    },
    {
      category: 'shoes',
      subCategory: 'dress-shoes',
      color: ['black'],
      pattern: 'solid',
      tags: ['formal', 'elegant', 'leather'],
      season: ['all-season'],
      occasion: ['formal', 'work'],
      imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80',
      description: 'Black Dress Shoes',
    },
    {
      category: 'outerwear',
      subCategory: 'jacket',
      color: ['black'],
      pattern: 'solid',
      tags: ['casual', 'warm', 'leather'],
      season: ['fall', 'winter', 'spring'],
      occasion: ['casual', 'party'],
      imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
      description: 'Black Leather Jacket',
    },
    {
      category: 'outerwear',
      subCategory: 'blazer',
      color: ['navy', 'blue'],
      pattern: 'solid',
      tags: ['formal', 'elegant', 'professional'],
      season: ['all-season'],
      occasion: ['work', 'formal'],
      imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
      description: 'Navy Blazer',
    },
    {
      category: 'dress',
      subCategory: 'casual-dress',
      color: ['black'],
      pattern: 'solid',
      tags: ['elegant', 'comfortable', 'versatile'],
      season: ['spring', 'summer', 'fall'],
      occasion: ['casual', 'party', 'date'],
      imageUrl: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
      description: 'Black Casual Dress',
    },
    {
      category: 'accessories',
      subCategory: 'watch',
      color: ['silver', 'black'],
      pattern: 'solid',
      tags: ['elegant', 'formal', 'timeless'],
      season: ['all-season'],
      occasion: ['formal', 'work', 'casual'],
      imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',
      description: 'Silver Watch',
    },
  ]

  console.log(`Creating ${sampleItems.length} wardrobe items...`)

  for (const item of sampleItems) {
    const wardrobeItem = await prisma.wardrobeItem.create({
      data: {
        userId: user.id,
        imageUrl: item.imageUrl,
        thumbnailUrl: item.imageUrl, // Using same URL for simplicity
        category: item.category,
        subCategory: item.subCategory,
        color: item.color,
        pattern: item.pattern,
        tags: item.tags,
        season: item.season,
        occasion: item.occasion,
      },
    })
    console.log(`✓ Created: ${item.description}`)
  }

  console.log('\n✅ Wardrobe seeding completed!')
  console.log(`\nTest user credentials:`)
  console.log(`  Email: test@example.com`)
  console.log(`  Password: password123`)
  console.log(`\nYou can now login and see ${sampleItems.length} items in your wardrobe!`)
}

main()
  .catch((e) => {
    console.error('Error seeding wardrobe:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
