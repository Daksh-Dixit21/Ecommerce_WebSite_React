import React, { useState, useEffect } from 'react'
import Back from './common/Back'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../redux/CartSlice'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Checkout = () => {
    const items = useSelector(state => state.cart.items);
    const total = useSelector(state => state.cart.total);
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    const user = useSelector(state => state.auth.user);
    const email = useSelector(state => state.auth.email);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: ''
    });

    useEffect(() => {
        if (isLoggedIn) {
            const nameParts = user ? user.split(' ') : [''];
            setFormData(prev => ({
                ...prev,
                firstName: nameParts[0] || '',
                lastName: nameParts[1] || '',
                email: email || ''
            }));
        }
    }, [isLoggedIn, user, email]);

    const handlePlaceOrder = () => {
        dispatch(clearCart());
        toast.success('Thank you for shopping with us!');
        navigate('/');
    }

    return (
        <div>
            <Back title='Checkout' />
            <div className='container mx-auto mt-12'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                    <div className='md:col-span-2 bg-white rounded-lg shadow-md p-6'>
                        <h2 className='text-2xl font-bold mb-6 text-text'>Billing Details</h2>
                        <form>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <input 
                                    className='w-full py-3 px-4 border border-gray-300 rounded-lg' 
                                    type="text" 
                                    placeholder='First Name'
                                    value={formData.firstName}
                                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                                />
                                <input 
                                    className='w-full py-3 px-4 border border-gray-300 rounded-lg' 
                                    type="text" 
                                    placeholder='Last Name'
                                    value={formData.lastName}
                                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                                />
                                <input 
                                    className='w-full py-3 px-4 border border-gray-300 rounded-lg' 
                                    type="email" 
                                    placeholder='Email'
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                />
                                <input 
                                    className='w-full py-3 px-4 border border-gray-300 rounded-lg' 
                                    type="text" 
                                    placeholder='Phone'
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                />
                                <textarea 
                                    className='w-full md:col-span-2 py-3 px-4 border border-gray-300 rounded-lg' 
                                    cols="30" 
                                    rows="5" 
                                    placeholder='Address'
                                    value={formData.address}
                                    onChange={e => setFormData({...formData, address: e.target.value})}
                                ></textarea>
                            </div>
                        </form>
                    </div>
                    <div className='bg-white rounded-lg shadow-md p-6'>
                        <h2 className='text-2xl font-bold mb-6 text-text'>Your Order</h2>
                        {items.map(item => (
                            <div key={item.id} className='flex justify-between mb-4'>
                                <p className='text-text'>{item.name} x {item.quantity}</p>
                                <p className='text-text'>₹{(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                        <hr className='my-4'/>
                        <div className='flex justify-between font-bold text-xl text-text'>
                            <p>Total</p>
                            <p>₹{(total + 50).toFixed(2)}</p>
                        </div>
                        <div className='mt-6'>
                            <h3 className='text-xl font-bold mb-4 text-text'>Payment Method</h3>
                            <div className='flex items-center mb-4'>
                                <input type="radio" name="payment" id="credit-card" className='mr-2'/>
                                <label htmlFor="credit-card">Credit Card</label>
                            </div>
                            <div className='flex items-center mb-4'>
                                <input type="radio" name="payment" id="paypal" className='mr-2'/>
                                <label htmlFor="paypal">PayPal</label>
                            </div>
                            <div className='flex items-center'>
                                <input type="radio" name="payment" id="cod" className='mr-2'/>
                                <label htmlFor="cod">Cash on Delivery</label>
                            </div>
                        </div>
                        <button onClick={handlePlaceOrder} className='bg-primary text-white w-full py-3 rounded-full mt-6 hover:bg-green-600 transition-colors duration-300'>
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout