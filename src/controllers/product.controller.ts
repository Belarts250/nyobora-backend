import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const searchProducts = async (req: Request, res: Response) => {
    try {
        const { q, storeId } = req.query as { q: string, storeId: string };
        const products = await prisma.product.findMany({
            where: {
                storeId,
                name: { contains: q, mode: 'insensitive' },
            },
            include: { aisle: true },
        });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error searching products', error });
    }
};

export const getProductDetails = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.findUnique({
            where: { id },
            include: { aisle: true },
        });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product details', error });
    }
};
