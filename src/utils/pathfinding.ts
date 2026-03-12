export interface Node {
    id: string;
    x: number;
    y: number;
    neighbors: string[]; // List of neighbor node IDs
}

export const findShortestPath = (startNodeId: string, endNodeId: string, nodes: Node[]): string[] | null => {
    const nodeMap = new Map(nodes.map(n => [n.id, n]));
    const startNode = nodeMap.get(startNodeId);
    const endNode = nodeMap.get(endNodeId);

    if (!startNode || !endNode) return null;

    const openSet: string[] = [startNodeId];
    const cameFrom: Record<string, string> = {};

    const gScore: Record<string, number> = {};
    const fScore: Record<string, number> = {};

    nodes.forEach(n => {
        gScore[n.id] = Infinity;
        fScore[n.id] = Infinity;
    });

    gScore[startNodeId] = 0;
    fScore[startNodeId] = heuristic(startNode, endNode);

    while (openSet.length > 0) {
        // Get node in openSet with lowest fScore
        let currentId = openSet[0];
        let lowestF = fScore[currentId];
        openSet.forEach(id => {
            if (fScore[id] < lowestF) {
                lowestF = fScore[id];
                currentId = id;
            }
        });

        if (currentId === endNodeId) {
            return reconstructPath(cameFrom, currentId);
        }

        // Remove current from openSet
        openSet.splice(openSet.indexOf(currentId), 1);

        const current = nodeMap.get(currentId)!;
        current.neighbors.forEach(neighborId => {
            const neighbor = nodeMap.get(neighborId);
            if (!neighbor) return;

            const tentativeGScore = gScore[currentId] + distance(current, neighbor);
            if (tentativeGScore < gScore[neighborId]) {
                cameFrom[neighborId] = currentId;
                gScore[neighborId] = tentativeGScore;
                fScore[neighborId] = gScore[neighborId] + heuristic(neighbor, endNode);
                if (!openSet.includes(neighborId)) {
                    openSet.push(neighborId);
                }
            }
        });
    }

    return null;
};

const heuristic = (a: Node, b: Node) => {
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
};

const distance = (a: Node, b: Node) => {
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
};

const reconstructPath = (cameFrom: Record<string, string>, current: string): string[] => {
    const totalPath = [current];
    while (current in cameFrom) {
        current = cameFrom[current];
        totalPath.unshift(current);
    }
    return totalPath;
};
