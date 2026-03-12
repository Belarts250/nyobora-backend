import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { findShortestPath, Node } from '../utils/pathfinding';

const prisma = new PrismaClient();

export const calculateRoute = async (req: Request, res: Response) => {
    try {
        const { storeId, productIds } = req.body;

        // 1. Get products and their aisle locations
        const products = await prisma.product.findMany({
            where: { id: { in: productIds } },
            include: { aisle: true },
        });

        if (products.length === 0) return res.status(400).json({ message: 'No items in shopping list' });

        // 2. Get all aisles for the store to build the graph
        const aisles = await prisma.aisle.findMany({ where: { storeId } });

        // Mock neighbors for now - in a real app, this would be in the DB
        // We'll treat aisles as nodes in a graph. For simplicity, we connect them if they are close.
        const nodes: Node[] = aisles.map(aisle => ({
            id: aisle.id,
            x: aisle.x,
            y: aisle.y,
            neighbors: aisles.filter(a => a.id !== aisle.id && Math.abs(a.x - aisle.x) + Math.abs(a.y - aisle.y) < 100).map(a => a.id)
        }));

        // Start from store entrance (we'll assume a node named 'entrance' exists or use the first aisle)
        let currentPosId = aisles[0].id; // Replace with actual entrance node
        let fullPath: string[] = [];

        // Simple greedy approach to visit all items (Travelling Salesman Problem is overkill for small lists)
        let itemsToVisit = [...products];
        while (itemsToVisit.length > 0) {
            // Find closest item
            let closestItemIndex = 0;
            let minDistance = Infinity;

            itemsToVisit.forEach((item, index) => {
                const d = Math.abs(item.aisle.x - nodes.find(n => n.id === currentPosId)!.x) +
                    Math.abs(item.aisle.y - nodes.find(n => n.id === currentPosId)!.y);
                if (d < minDistance) {
                    minDistance = d;
                    closestItemIndex = index;
                }
            });

            const nextItem = itemsToVisit[closestItemIndex];
            const pathSegment = findShortestPath(currentPosId, nextItem.aisleId, nodes);

            if (pathSegment) {
                fullPath = [...fullPath, ...pathSegment.slice(fullPath.length > 0 ? 1 : 0)];
                currentPosId = nextItem.aisleId;
            }

            itemsToVisit.splice(closestItemIndex, 1);
        }

        res.status(200).json({ path: fullPath, products });
    } catch (error) {
        res.status(500).json({ message: 'Error calculating route', error });
    }
};
