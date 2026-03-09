import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Создаём магазины
  const kormoran = await prisma.store.upsert({
    where: { id: 'store-kormoran' },
    update: {},
    create: {
      id: 'store-kormoran',
      name: 'Kormoran',
      url: 'https://kormoran.ru',
      isActive: true
    }
  })

  const feederLove = await prisma.store.upsert({
    where: { id: 'store-feederlove' },
    update: {},
    create: {
      id: 'store-feederlove',
      name: 'FeederLove',
      url: 'https://feederlove.ru',
      isActive: true
    }
  })

  const carpShop = await prisma.store.upsert({
    where: { id: 'store-carpshop' },
    update: {},
    create: {
      id: 'store-carpshop',
      name: 'CarpShop',
      url: 'https://carpshop.ru',
      isActive: true
    }
  })

  // Создаём категории
  const udochki = await prisma.category.upsert({
    where: { slug: 'udochki' },
    update: {},
    create: {
      id: 'cat-udochki',
      name: 'Удочки',
      slug: 'udochki'
    }
  })

  const katuschki = await prisma.category.upsert({
    where: { slug: 'katuschki' },
    update: {},
    create: {
      id: 'cat-katuschki',
      name: 'Катушки',
      slug: 'katuschki'
    }
  })

  const ekipirovka = await prisma.category.upsert({
    where: { slug: 'ekipirovka' },
    update: {},
    create: {
      id: 'cat-ekipirovka',
      name: 'Экипировка',
      slug: 'ekipirovka'
    }
  })

  // Создаём товары
  const products = [
    {
      id: 'prod-1',
      name: 'Удилище Fox Warrior Gen 2 12ft 3lb',
      description: 'Удилище Fox Warrior Gen 2 — обновленная версия популярной линейки. Отлично подходит для ловли карпа. Бланк изготовлен из высокомодульного графита.',
      categoryId: udochki.id,
      offers: [
        { storeId: kormoran.id, price: 15990, inStock: true, url: 'https://kormoran.ru/product/1' },
        { storeId: feederLove.id, price: 16490, oldPrice: 17990, inStock: true, url: 'https://feederlove.ru/product/1' },
        { storeId: carpShop.id, price: 17200, inStock: false, url: 'https://carpshop.ru/product/1' }
      ]
    },
    {
      id: 'prod-2',
      name: 'Катушка Shimano Stradic FL 4000',
      description: 'Катушка Shimano Stradic FL — надежная и плавная катушка для карповой ловли. 6+1 подшипников, корпус из алюминия.',
      categoryId: katuschki.id,
      offers: [
        { storeId: kormoran.id, price: 18900, inStock: true, url: 'https://kormoran.ru/product/2' },
        { storeId: feederLove.id, price: 19490, inStock: true, url: 'https://feederlove.ru/product/2' }
      ]
    },
    {
      id: 'prod-3',
      name: 'Кресло Prologic C4 Camo',
      description: 'Удобное карповое кресло с системой Flat-Lay. В комплекте мягкий мат.',
      categoryId: ekipirovka.id,
      offers: [
        { storeId: carpShop.id, price: 12500, inStock: true, url: 'https://carpshop.ru/product/3' },
        { storeId: feederLove.id, price: 11990, inStock: false, url: 'https://feederlove.ru/product/3' }
      ]
    },
    {
      id: 'prod-4',
      name: 'Прикормка Sensas 9000 Club',
      description: 'Классическая прикормка для карповой ловли. Аромат клубники.',
      categoryId: ekipirovka.id,
      offers: [
        { storeId: feederLove.id, price: 890, inStock: true, url: 'https://feederlove.ru/product/4' },
        { storeId: kormoran.id, price: 950, inStock: true, url: 'https://kormoran.ru/product/4' }
      ]
    },
    {
      id: 'prod-5',
      name: 'Удилище Daiwa Tournament Black 12ft',
      description: 'Профессиональное карповое удилище. Тест 3.5 lb.',
      categoryId: udochki.id,
      offers: [
        { storeId: kormoran.id, price: 24500, inStock: true, url: 'https://kormoran.ru/product/5' },
        { storeId: carpShop.id, price: 25900, inStock: true, url: 'https://carpshop.ru/product/5' }
      ]
    }
  ]

  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {},
      create: {
        id: p.id,
        name: p.name,
        description: p.description,
        categoryId: p.categoryId,
        offers: {
          create: p.offers
        }
      }
    })
  }

  console.log('✅ Database seeded!')
  console.log(`   Магазинов: 3`)
  console.log(`   Категорий: 3`)
  console.log(`   Товаров: ${products.length}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())