import orderModel from '../models/orderModel.js';
import userModel from '../models/userModel.js';
import razorpay from 'razorpay';

// global variables
const currency = 'INR';
const deliveryCharge = 10;

// gateway initialize
const razaorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

const placeOrder = async (req, res) => {
    try {
        const {userId, items, amount, address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: 'COD',
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        await userModel.findByIdAndUpdate(userId,{cartData: {}});

        res.json({success: true, message: "Order placed"});

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message});
    }
}

const placeOrderRazorpay = async (req, res) => {
    try {
        
        const {userId, items, amount, address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: 'razorpay',
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const options = {
            amount: amount * 100,
            currency: currency,
            receipt: newOrder._id.toString()
        };

        await razaorpayInstance.orders.create(options, (error, order)=>{
            if(error) {
                console.log(error);
                return res.json({success: false, message: error});
            }

            res.json({success: true, order})
        })

    }
    catch(error){
        console.log(error);
        return res.json({success: false, message: error.message});
    }
}

const verifyRazorpay = async (req, res) => {
    try {
        const {userId, razorpay_order_id} = req.body;
        const orderInfo = await razaorpayInstance.orders.fetch(razorpay_order_id)
        if(orderInfo.status === 'paid') {
            await orderModel.findByIdAndUpdate(orderInfo.receipt, {payment: true});
            await userModel.findByIdAndUpdate(userId, {cartDate: {}});

            res.json({success: true, message: 'Payment Successful'});
        }else{
            return res.json({success: false, message: "Payment Failed"});
        }
    }
    catch(error){
        console.log(error);
        return res.json({success: false, message: error.message});
    }
}

// admin
const getOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({success: true, orders});
    }
    catch(error){
        console.log(error);
        res.json({success: false, message: error.message});
    }
}

const getUserOrders = async (req, res) => {
    try {
        const {userId} = req.body;
        const orders = await orderModel.find({userId});
        res.json({success: true, orders});
    }
    catch(error){
        console.log(error);
        res.json({success: false, message: error.message});
    }
}

// admin
const updateOrderStatus = async (req, res) => {
    try {
        const {orderId, status} = req.body;
        await orderModel.findByIdAndUpdate(orderId, {status});
        res.json({success: true, message: "Order status updated"});
    }catch(error) {
        res.json({success: false, message: error.message});
    }
}

export {placeOrder, placeOrderRazorpay, getOrders, getUserOrders, updateOrderStatus, verifyRazorpay};