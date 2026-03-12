import { Router } from 'express';
import { getStores, getStoreLayout } from '../controllers/store.controller';

const router = Router();

router.get('/', getStores);
router.get('/:id/layout', getStoreLayout);

export default router;
