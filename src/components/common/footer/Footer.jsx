import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Footer = () => {
    const [newsletter, setNewsletter] = useState('');

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        if (!newsletter || !/\S+@\S+\.\S+/.test(newsletter)) {
            toast.error('Please enter a valid email');
            return;
        }
        toast.success('Thank you for subscribing!');
        setNewsletter('');
    };

    return (
        <footer className='mt-40 bg-gray-900 text-white'>
            <div className='container mx-auto px-6 md:px-12 py-16'>
                {/* Newsletter Section */}
                <div className='mb-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-8 text-center'>
                    <h3 className='text-2xl md:text-3xl font-bold mb-2'>Subscribe to Our Newsletter</h3>
                    <p className='text-white mb-6'>Get the latest updates on fresh produce, exclusive deals, and gardening tips.</p>
                    <form onSubmit={handleNewsletterSubmit} className='flex flex-col sm:flex-row gap-3 max-w-md mx-auto'>
                        <input
                            type='email'
                            placeholder='Enter your email'
                            value={newsletter}
                            onChange={e => setNewsletter(e.target.value)}
                            className='flex-1 py-3 px-4 rounded-lg text-gray-900 focus:outline-none'
                        />
                        <button type='submit' className='bg-gray-900 hover:bg-gray-800 text-white py-3 px-6 rounded-lg font-semibold transition'>
                            Subscribe
                        </button>
                    </form>
                </div>

                {/* Main Footer Grid */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-12'>
                    {/* About */}
                    <div>
                        <h3 className='text-2xl font-bold mb-4 text-green-500'>Fruitables</h3>
                        <p className='text-gray-400 mb-4'>Fresh, organic produce delivered straight from trusted farms to your doorstep. Quality you can taste, service you can trust.</p>
                        <div className='flex gap-4'>
                            <a href='https://facebook.com/fruitables' target='_blank' rel='noreferrer' className='text-gray-400 hover:text-green-500 transition'><i className='fab fa-facebook text-xl'></i></a>
                            <a href='https://twitter.com/fruitables' target='_blank' rel='noreferrer' className='text-gray-400 hover:text-green-500 transition'><i className='fab fa-twitter text-xl'></i></a>
                            <a href='https://instagram.com/fruitables' target='_blank' rel='noreferrer' className='text-gray-400 hover:text-green-500 transition'><i className='fab fa-instagram text-xl'></i></a>
                            <a href='https://linkedin.com/company/fruitables' target='_blank' rel='noreferrer' className='text-gray-400 hover:text-green-500 transition'><i className='fab fa-linkedin text-xl'></i></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className='text-xl font-bold mb-4 text-white'>Quick Links</h4>
                        <ul className='space-y-2 text-gray-400'>
                            <li><Link to='/' className='hover:text-green-500 transition'>Home</Link></li>
                            <li><Link to='/shop' className='hover:text-green-500 transition'>Shop</Link></li>
                            <li><Link to='/about' className='hover:text-green-500 transition'>About Us</Link></li>
                            <li><Link to='/contact' className='hover:text-green-500 transition'>Contact</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className='text-xl font-bold mb-4 text-white'>Support & Legal</h4>
                        <ul className='space-y-2 text-gray-400'>
                            <li><Link to='/privacy' className='hover:text-green-500 transition'>Privacy Policy</Link></li>
                            <li><Link to='/terms' className='hover:text-green-500 transition'>Terms & Conditions</Link></li>
                       <li><button className='text-left hover:text-green-500 transition cursor-pointer'>FAQ</button></li>
                       <li><button className='text-left hover:text-green-500 transition cursor-pointer'>Shipping Info</button></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className='text-xl font-bold mb-4 text-white'>Get in Touch</h4>
                        <div className='space-y-3 text-gray-400'>
                            <p><i className='fas fa-map-marker-alt text-green-500 mr-2'></i>123 Fresh Street, Green Valley, CA 90210</p>
                            <p><i className='fas fa-phone text-green-500 mr-2'></i>+1 (555) 123-4567</p>
                            <p><i className='fas fa-envelope text-green-500 mr-2'></i><a href='mailto:support@fruitables.com' className='hover:text-green-500 transition'>support@fruitables.com</a></p>
                            <p><i className='fas fa-clock text-green-500 mr-2'></i>Mon-Fri: 9AM-6PM PST</p>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <hr className='border-gray-700 mb-8'/>

                {/* Bottom Footer */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
                    <div className='text-gray-400 text-sm'>
                        <p>&copy; 2025 <span className='text-green-500 font-bold'>Fruitables</span>. All rights reserved.</p>
                    </div>
                    <div className='flex justify-center md:justify-end gap-4 text-sm'>
                        <span className='text-gray-400'><i className='fas fa-lock text-green-500 mr-1'></i>Secure Payments</span>
                        <span className='text-gray-400'><i className='fas fa-truck text-green-500 mr-1'></i>Free Shipping</span>
                        <span className='text-gray-400'><i className='fas fa-undo text-green-500 mr-1'></i>Easy Returns</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
