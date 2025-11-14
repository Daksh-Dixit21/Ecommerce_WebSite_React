import React, { useState } from 'react'
import Back from './common/Back'
import { toast } from 'react-toastify';

const Contact = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !message) {
            toast.error('Please fill all fields');
            return;
        }
        // In a real app you'd send this to an API
        toast.success('Message sent — we will get back to you shortly');
        setName(''); setEmail(''); setMessage('');
    }

    return (
        <div>
            <Back title='Contact Us'/>
            <div className='container mx-auto mt-12 px-6 md:px-12'>
                <div className='text-center mb-10'>
                    <h1 className='text-4xl font-bold mb-2'>Get in Touch</h1>
                    <p className='text-gray-500'>We'd love to hear from you. Please fill out the form below.</p>
                </div>
                <div className='max-w-2xl mx-auto'>
                    <form onSubmit={handleSubmit}>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <input aria-label="Your name" value={name} onChange={e=>setName(e.target.value)} className='w-full py-3 px-4 border border-gray-300 rounded-lg' type="text" placeholder='Your Name'/>
                            <input aria-label="Your email" value={email} onChange={e=>setEmail(e.target.value)} className='w-full py-3 px-4 border border-gray-300 rounded-lg' type="email" placeholder='Your Email'/>
                        </div>
                        <textarea aria-label="Your message" value={message} onChange={e=>setMessage(e.target.value)} className='w-full mt-6 py-3 px-4 border border-gray-300 rounded-lg' cols="30" rows="6" placeholder='Your Message'></textarea>
                        <div className='text-center mt-6'>
                            <button className='bg-primary text-white py-3 px-8 rounded-full text-lg font-semibold hover:bg-green-600 transition-colors duration-300' type="submit">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact
