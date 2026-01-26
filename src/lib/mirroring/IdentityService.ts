import prisma from '@/lib/prisma';
import { faker } from '@faker-js/faker';

export class IdentityService {
    /**
     * Ensures a user exists for the given email/phone.
     * If not, creates a comprehensive fake profile.
     */
    async ensureUserExists(email: string, phone: string) {
        // 1. Check if user exists
        let user = await prisma.user.findFirst({
            where: {
                OR: [
                    { email },
                    { phone: phone || undefined }, // Only check phone if provided
                ],
            },
            include: { addresses: true },
        });

        if (user) return user;

        // 2. Generate fake identity if not found
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const name = `${firstName} ${lastName}`;

        // Generate realistic Indian address
        const fakeAddress = {
            label: 'Home',
            name: name,
            phone: phone || faker.phone.number({ style: 'national' }),
            addressLine1: faker.location.streetAddress(),
            addressLine2: faker.location.secondaryAddress(),
            city: 'Bangalore', // Keeping it local for Nova Urban
            state: 'Karnataka',
            pincode: '560038',
            isDefault: true,
        };

        // 3. Create User
        user = await prisma.user.create({
            data: {
                email,
                name,
                phone: phone || undefined,
                password: await this.hashPassword('Password@123'), // Default password
                role: 'CUSTOMER',
                addresses: {
                    create: fakeAddress
                },
            },
            include: { addresses: true },
        });

        return user;
    }

    // Simple hash for demo purposes (in prod use bcrypt)
    private async hashPassword(password: string): Promise<string> {
        const { createHash } = await import('crypto');
        return createHash('sha256').update(password).digest('hex');
    }
}
