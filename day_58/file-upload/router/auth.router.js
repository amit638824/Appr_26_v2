import express from 'express';
import { register, login, addProduct, getProduct, editProduct, deleteProduct,getPaginationProduct } from '../controller/auth.controller.js';
import authSignIn from '../middleware/auth.middleware.js';

const router = express.Router();
router.post('/register', register)
router.post('/login', login)
router.post('/products', authSignIn, addProduct)
router.get('/get-product', authSignIn, getProduct)
router.put('/edit/:_id', authSignIn, editProduct)
router.delete('/delete/:_id', authSignIn, deleteProduct) 
router.get('/pagination', authSignIn,getPaginationProduct)
export default router;