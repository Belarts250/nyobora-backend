import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getStores = async (req: Request, res: Response) => {
    try {
        const stores = await prisma.store.findMany();
        res.status(200).json(stores);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stores', error });
    }
};

export const getStoreLayout = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const store = await prisma.store.findUnique({
            where: { id },
            include: { aisles: true },
        });
        if (!store) return res.status(404).json({ message: 'Store not found' });
        res.status(200).json(store);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching store layout', error });
    }
};
