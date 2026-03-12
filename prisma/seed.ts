import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const store = await prisma.store.create({
        data: {
            name: 'Simba Supermarket Downtown',
            location: '123 Main St, Kigali',
            layout: JSON.stringify({ walls: [], entry: { x: 50, y: 500 } }),
        },
    });

    const aisles = [
        { name: 'Entrance', x: 50, y: 500 },
        { name: 'Aisle 1 - Dairy', x: 150, y: 100 },
        { name: 'Aisle 2 - Bakery', x: 150, y: 300 },
        { name: 'Aisle 3 - Produce', x: 350, y: 100 },
        { name: 'Aisle 4 - Meat', x: 350, y: 300 },
        { name: 'Checkout 1', x: 550, y: 500 },
    ];

    const createdAisles = await Promise.all(
        aisles.map((a) =>
            prisma.aisle.create({
                data: { ...a, storeId: store.id },
            })
        )
    );

    const products = [
        { name: 'Milk', category: 'Dairy', aisleId: createdAisles[1].id, storeId: store.id, price: 1.5 },
        { name: 'Cheese', category: 'Dairy', aisleId: createdAisles[1].id, storeId: store.id, price: 5.0 },
        { name: 'Bread', category: 'Bakery', aisleId: createdAisles[2].id, storeId: store.id, price: 1.0 },
        { name: 'Apples', category: 'Produce', aisleId: createdAisles[3].id, storeId: store.id, price: 0.8 },
        { name: 'Steak', category: 'Meat', aisleId: createdAisles[4].id, storeId: store.id, price: 15.0 },
    ];

    await Promise.all(
        products.map((p) =>
            prisma.product.create({
                data: p,
            })
        )
    );

    console.log('Seed completed successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
