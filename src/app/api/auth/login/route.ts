
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        // Find user by email
        // Note: In a real app, use bcrypt to compare hashes. 
        // For this phase, we compare with the seeded password directly.
        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                addresses: true,
                orders: true,
            }
        });

        if (!user || user.password !== password) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // Strip password
        const { password: _, ...userWithoutPassword } = user;

        // Return valid user for Context
        return NextResponse.json(userWithoutPassword);
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
