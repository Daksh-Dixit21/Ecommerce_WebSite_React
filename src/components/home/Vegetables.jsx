import React from 'react'
import { vegetables } from '../../data/Data'
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/CartSlice';
import { toast } from 'react-toastify';

const Vegetables = () => {
    const dispatch = useDispatch();

    const handleAddToCart = (item) => {
        dispatch(addToCart(item));
        toast.success(`${item.name} added to cart!`, {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    return (
        <div className='mt-12 container mx-auto px-6 md:px-12'>
            <div className='text-center mb-10'>
                <h1 className='text-4xl font-bold mb-2'>Our Fresh Vegetables</h1>
                <p className='text-gray-500'>A wide variety of fresh and delicious vegetables.</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center'>
                {vegetables.map((val) => {
                    return (
                        <div key={val.id} className='group bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300'>
                            <div className='relative'>
                                <img className='w-full h-56 object-cover' src={val.img} alt={val.name} />
                                <div className='absolute top-0 right-0 bg-primary text-white py-1 px-3 rounded-bl-lg'>
                                    Vegetable
                                </div>
                            </div>
                            <div className='p-4'>
                                <h3 className='text-xl font-semibold mb-2 text-text'>{val.name}</h3>
                                <p className='text-gray-600 mb-4'>{val.desc}</p>
                                <div className='flex justify-between items-center'>
                                    <p className='text-xl font-bold text-primary'>₹{val.price}</p>
                                    <button onClick={() => handleAddToCart(val)} className='bg-primary text-white py-2 px-4 rounded-full hover:bg-green-600 transition-colors duration-300 transform group-hover:scale-110'>
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Vegetables
