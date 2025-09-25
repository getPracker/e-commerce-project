import express from 'express';
import adminAuth from '../middleware/adminAuth.js';
import authUser from '../middleware/auth.js';
import {placeOrder, placeOrderRazorpay, getOrders, getUserOrders, updateOrderStatus, verifyRazorpay} from '../controllers/orderController.js'

const orderRouter = express.Router();

// admin
orderRouter.post('/list', adminAuth, getOrders);
orderRouter.post('/status', adminAuth, updateOrderStatus);

// user : payment
orderRouter.post('/place', authUser, placeOrder);
orderRouter.post('/razorpay', authUser, placeOrderRazorpay);
// user : feature
orderRouter.post('/userorders', authUser, getUserOrders);

// verify payment
orderRouter.post('/verifyRazorpay', authUser, verifyRazorpay);

export default orderRouter;