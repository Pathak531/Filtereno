import express from 'express';
import { getProducts, getProductsByCategory, addProduct } from '../controllers/productController.js';

const router = express.Router();

router.route('/').get(getProducts).post(addProduct);
router.route('/category/:category').get(getProductsByCategory);

export default router;
