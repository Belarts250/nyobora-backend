import { Router } from 'express';
import { searchProducts, getProductDetails } from '../controllers/product.controller';

const router = Router();

router.get('/search', searchProducts);
router.get('/:id', getProductDetails);

export default router;
