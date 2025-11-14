import React from 'react';
import { useParams } from 'react-router-dom';
import { fruits, vegetables } from '../data/Data';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/CartSlice';
import Back from './common/Back';
import { toast } from 'react-toastify';

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const all = [...fruits, ...vegetables];
    const product = all.find(p => String(p.id) === String(id));

    if (!product) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h2 className="text-2xl font-bold">Product not found</h2>
            </div>
        )
    }

    const handleAdd = () => {
        dispatch(addToCart(product));
        toast.success(`${product.name} added to cart!`);
    }

    return (
        <>
            <Back title={product.name} />
            <div className="container mx-auto px-6 md:px-12 py-12">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div>
                        <img src={product.img} alt={product.name} className="w-full rounded-lg object-cover" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                        <p className="text-gray-600 mb-4">{product.desc}</p>
                        <div className="text-2xl font-bold text-green-600 mb-4">₹{product.price}</div>
                        <div className="flex gap-3">
                            <button onClick={handleAdd} className="bg-green-500 text-white py-2 px-6 rounded-full hover:bg-green-600">Add to cart</button>
                        </div>
                        <div className="mt-8">
                            <h3 className="font-semibold mb-2">Details</h3>
                            <p className="text-gray-600">Freshly sourced, stored and packed with care to ensure best taste and nutrition. Perfect for salads, smoothies and daily meals.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductDetail;
