
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting seed...')

    // 1. Create Categories
    const categories = [
        { name: 'Dates', image: '/images/organic_dates,_medjo_14b6cbba.jpg' },
        { name: 'Nuts', image: '/images/premium_dried_almond_44dc30c8.jpg' },
        { name: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_d48e6d1a.jpg' },
        { name: 'Seeds', image: '/images/organic_seeds,_pumpk_3580461e.jpg' },
        { name: 'Spices', image: '/images/premium_spices,_kash_27396d62.jpg' },
        { name: 'Chocolates', image: '/images/premium_organic_choc_edb980de.jpg' },
    ]

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { name: cat.name },
            update: {},
            create: cat,
        })
    }
    console.log('✅ Categories seeded')

    // 2. Create Vendor (Nova Urban Default)
    const vendorUser = await prisma.user.upsert({
        where: { email: 'vendor@novaurban.com' },
        update: {},
        create: {
            email: 'vendor@novaurban.com',
            name: 'Nova Urban Store',
            password: 'password123', // In real app, hash this
            role: 'VENDOR',
        },
    })

    const vendor = await prisma.vendor.upsert({
        where: { userId: vendorUser.id },
        update: {},
        create: {
            storeName: 'Nova Urban Originals',
            description: 'Premium dry fruits and spices directly from the source.',
            userId: vendorUser.id,
        },
    })
    console.log('✅ Vendor seeded')

    // 3. Create Admin User
    await prisma.user.upsert({
        where: { email: 'admin@novaurban.com' },
        update: {},
        create: {
            email: 'admin@novaurban.com',
            name: 'Super Admin',
            // In a real app we would hash this password
            password: 'password123',
            role: 'ADMIN',
            phone: '9999999999'
        },
    })
    console.log('✅ Admin user seeded (admin@novaurban.com / password123)')

    // 4. Create Products
    const products = [
        { name: 'Ajwa Al Saudi', price: 1200, category: 'Dates', image: '/images/organic_dates,_medjo_14b6cbba.jpg', description: 'Premium Ajwa dates from Medina.' },
        { name: 'Medjool Jordan', price: 850, category: 'Dates', image: '/images/organic_dates,_medjo_b01596bb.jpg', description: 'Large, sweet Medjool dates.' },
        { name: 'Kimia Dates', price: 450, category: 'Dates', image: '/images/organic_dates,_medjo_14b6cbba.jpg', description: 'Soft and melt-in-mouth Kimia dates.' },
        { name: 'Safawi Dates', price: 380, category: 'Dates', image: '/images/organic_dates,_medjo_b01596bb.jpg', description: 'Chewy and sweet Safawi dates.' },
        { name: 'Premium California Almonds', price: 599, category: 'Nuts', image: '/images/premium_dried_almond_44dc30c8.jpg', description: 'Crunchy California almonds.' },
        { name: 'Roasted Pistachios', price: 650, category: 'Nuts', image: '/images/premium_dried_almond_72b4e032.jpg', description: 'Salted and roasted pistachios.' },
        { name: 'Cashew Nuts W320', price: 720, category: 'Nuts', image: '/images/premium_dried_almond_ddd55255.jpg', description: 'Whole premium W320 cashews.' },
        { name: 'Walnuts Premium', price: 480, category: 'Nuts', image: '/images/premium_dried_almond_44dc30c8.jpg', description: 'Rich and buttery walnut kernels.' },
        { name: 'Dried Cranberries', price: 320, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_d48e6d1a.jpg', description: 'Sweet and tangy dried cranberries.' },
        { name: 'Golden Raisins', price: 280, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_fcaf27b3.jpg', description: 'Sweet golden raisins.' },
        { name: 'Pumpkin Seeds', price: 280, category: 'Seeds', image: '/images/organic_seeds,_pumpk_3580461e.jpg', description: 'Raw and organic pumpkin seeds.' },
        { name: 'Chia Seeds Organic', price: 320, category: 'Seeds', image: '/images/organic_seeds,_pumpk_cb1d2ccb.jpg', description: 'Nutrient-rich chia seeds.' },
        { name: 'Kashmiri Saffron', price: 450, category: 'Spices', image: '/images/premium_spices,_kash_27396d62.jpg', description: 'Authentic saffron strands from Kashmir.' },
        { name: 'Cardamom Premium', price: 380, category: 'Spices', image: '/images/premium_spices,_kash_f082a85a.jpg', description: 'Aromatic green cardamom pods.' },
        { name: 'Dark Chocolate Almonds', price: 420, category: 'Chocolates', image: '/images/premium_organic_choc_edb980de.jpg', description: 'Roasted almonds coated in dark chocolate.' },
    ]

    for (const p of products) {
        const category = await prisma.category.findUnique({ where: { name: p.category } })
        if (!category) continue

        await prisma.product.create({
            data: {
                name: p.name,
                description: p.description,
                price: p.price,
                stock: 100,
                images: JSON.stringify([p.image]),
                categoryId: category.id,
                vendorId: vendor.id,
                featured: true, // Mark all as featured for now
            }
        })
    }

    console.log(`✅ Seeded ${products.length} products`)
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
