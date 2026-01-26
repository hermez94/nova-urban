
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    const users = await prisma.user.findMany()
    const products = await prisma.product.findMany()

    console.log(`Users found: ${users.length}`)
    users.forEach(u => console.log(`- ${u.email} (${u.role})`))

    console.log(`Products found: ${products.length}`)
    if (products.length > 0) {
        console.log(`- Sample: ${products[0].name} (₹${products[0].price})`)
    }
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
