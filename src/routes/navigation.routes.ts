import { Router } from 'express';
import { calculateRoute } from '../controllers/navigation.controller';

const router = Router();

router.post('/route', calculateRoute);

export default router;
