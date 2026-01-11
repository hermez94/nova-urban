
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

console.log('DATABASE_URL connection string loaded from env');

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database with local assets...');

    // 1. Create Main Vendor
    const vendor = await prisma.vendor.upsert({
        where: { storeName: 'Nova Urban' },
        update: {},
        create: {
            storeName: 'Nova Urban',
            description: 'Bengaluru\'s Freshest Bazaar',
            user: {
                create: {
                    email: 'admin@novaurban.com',
                    name: 'Nova Admin',
                    password: 'password123', // In a real app, hash this!
                    role: 'ADMIN',
                },
            },
        },
    });

    console.log('Created/Found vendor:', vendor.storeName);

    // 2. Create Categories
    const categories = [
        {
            name: 'Premium Nuts',
            image: '/images/premium_dried_almond_44dc30c8.jpg',
        },
        {
            name: 'Exotic Dates',
            image: '/images/organic_dates,_medjo_14b6cbba.jpg',
        },
        {
            name: 'Gourmet Seeds',
            image: '/images/organic_seeds,_pumpk_3580461e.jpg',
        },
        {
            name: 'Organic Spices',
            image: '/images/premium_spices,_kash_27396d62.jpg',
        },
    ];

    const dbCategories = {};
    for (const cat of categories) {
        const created = await prisma.category.upsert({
            where: { name: cat.name },
            update: { image: cat.image },
            create: cat,
        });
        dbCategories[cat.name] = created;
        console.log('Created category:', cat.name);
    }

    // 3. Create Products
    const products = [
        {
            name: 'Premium Dried Almonds (500g)',
            description: 'Handpicked premium almonds, rich in Vitamin E and antioxidants.',
            price: 599,
            images: '/images/premium_dried_almond_44dc30c8.jpg',
            categoryId: dbCategories['Premium Nuts'].id,
            vendorId: vendor.id,
            featured: true,
            stock: 100,
        },
        {
            name: 'Organic Medjool Dates (500g)',
            description: 'Sweet, succulent, and 100% organic Medjool dates.',
            price: 850,
            images: '/images/organic_dates,_medjo_14b6cbba.jpg',
            categoryId: dbCategories['Exotic Dates'].id,
            vendorId: vendor.id,
            featured: true,
            stock: 50,
        },
        {
            name: 'Pumpkin Seeds (200g)',
            description: 'Roasted pumpkin seeds, perfect for healthy snacking.',
            price: 320,
            images: '/images/organic_seeds,_pumpk_3580461e.jpg',
            categoryId: dbCategories['Gourmet Seeds'].id,
            vendorId: vendor.id,
            featured: true,
            stock: 150,
        },
        {
            name: 'Kashmiri Saffron (1g)',
            description: 'Authentic high-grade Kashmiri saffron strands.',
            price: 450,
            images: '/images/premium_spices,_kash_27396d62.jpg',
            categoryId: dbCategories['Organic Spices'].id,
            vendorId: vendor.id,
            featured: true,
            stock: 50,
        },
        {
            name: 'Dried Cranberries (250g)',
            description: 'Tangy and sweet dried cranberries, great for baking.',
            price: 390,
            images: '/images/dried_cranberries,_b_d48e6d1a.jpg',
            categoryId: dbCategories['Premium Nuts'].id,
            vendorId: vendor.id,
            featured: false,
            stock: 80,
        },
    ];

    for (const prod of products) {
        const exists = await prisma.product.findFirst({ where: { name: prod.name } });
        if (!exists) {
            await prisma.product.create({
                data: prod,
            });
            console.log('Created product:', prod.name);
        } else {
            // Update images to match local if exists
            await prisma.product.update({
                where: { id: exists.id },
                data: { images: prod.images }
            });
            console.log('Updated product images:', prod.name);
        }
    }

    console.log('Seeding completed.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
