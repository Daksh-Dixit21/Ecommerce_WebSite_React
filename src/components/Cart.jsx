import React from "react";
import Back from "./common/Back";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart,  removeFromCart ,clearItem ,clearCart  } from '../redux/CartSlice';
import { toast } from 'react-toastify';

export default function Cart() {
    const dispatch = useDispatch();
    const items = useSelector(state => state.cart.items);
    const subtotal = useSelector(state => state.cart.subtotal);
    const total = useSelector(state => state.cart.total);

    const handleClearCart = () => {
        dispatch(clearCart());
        toast.error("Cart cleared!", {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    const navigate = useNavigate();

    const emptyCartMsg = (
        <div className="container mx-auto text-center py-20">
            <h2 className="text-4xl font-bold mb-4">Your Cart is Empty</h2>
            <p className="text-gray-500">Looks like you haven't added anything to your cart yet.</p>
        </div>
    );

    return (
        <>
        <Back title='Cart'/>
        {items.length === 0 ? (
            emptyCartMsg
        ) : (
            <div className="container mx-auto mt-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-2xl font-bold mb-6 text-text">Shopping Cart</h2>
                        {items.map(item => (
                            <div key={item.id} className="flex items-center justify-between border-b pb-4 mb-4">
                                <div className="flex items-center">
                                    <img className="w-24 h-24 object-cover rounded-lg" src={item.img} alt={item.name} />
                                    <div className="ml-4">
                                        <h3 className="text-xl font-semibold text-text">{item.name}</h3>
                                        <p className="text-gray-500">Price: ₹{item.price}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <button onClick={() => dispatch(removeFromCart(item))} className="bg-gray-200 text-gray-600 py-1 px-3 rounded-full hover:bg-gray-300">-</button>
                                    <p className="mx-4">{item.quantity}</p>
                                    <button onClick={() => dispatch(addToCart(item))} className="bg-gray-200 text-gray-600 py-1 px-3 rounded-full hover:bg-gray-300">+</button>
                                </div>
                                <p className="text-xl font-semibold text-primary">₹{parseFloat(item.price * item.quantity).toFixed(2)}</p>
                                <button onClick={() => dispatch(clearItem(item))} className="text-red-500 hover:text-red-600">
                                    <i className="fa fa-times"></i>
                                </button>
                            </div>
                        ))}
                        <div className="flex justify-between mt-6">
                            <button onClick={() => navigate('/shop')} className="bg-primary text-white py-2 px-4 rounded-full hover:bg-green-600 transition-colors duration-300">
                                Continue Shopping
                            </button>
                            <button onClick={handleClearCart} className="bg-red-500 text-white py-2 px-4 rounded-full hover:bg-red-600 transition-colors duration-300">
                                Clear Cart
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-2xl font-bold mb-6 text-text">Cart Summary</h2>
                        <div className="flex justify-between mb-4">
                            <p className="text-text">Subtotal</p>
                            <p className="text-text">₹{subtotal.toFixed(2)}</p>
                        </div>
                        <div className="flex justify-between mb-4">
                            <p className="text-text">Shipping</p>
                            <p className="text-text">₹50.00</p>
                        </div>
                        <hr className="my-4"/>
                        <div className="flex justify-between font-bold text-xl text-text">
                            <p>Total</p>
                            <p>₹{(total + 50).toFixed(2)}</p>
                        </div>
                        <button onClick={() => navigate('/checkout')} className="bg-primary text-white w-full py-3 rounded-full mt-6 hover:bg-green-600 transition-colors duration-300">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        )} 
        </>
  );
}