import React, { useMemo, useState } from "react";
import Back from './common/Back'
import { fruits, vegetables } from '../data/Data'
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/CartSlice';
import { toast } from 'react-toastify';
import { Link, useSearchParams } from 'react-router-dom';

const Shop = () => {
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const urlSearch = searchParams.get('search') || '';
    
const allProducts = useMemo(() => [
        ...fruits.map(item => ({ ...item, type: 'fruit' })),
        ...vegetables.map(item => ({ ...item, type: 'vegetable' }))
    ], []);

    const [query, setQuery] = useState(urlSearch);
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('default');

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

    const filtered = useMemo(() => {
        let items = allProducts.slice(); // copy array
        
        // apply search filter
        if (query) {
            items = items.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
        }
        
        // apply category filter
        if (category !== 'all') {
            items = items.filter(p => p.type === category);
        }
        
        // apply sort
        if (sort === 'price-asc') {
            items.sort((a,b) => a.price - b.price);
        } else if (sort === 'price-desc') {
            items.sort((a,b) => b.price - a.price);
        }
        
        return items;
    }, [allProducts, query, category, sort]);

    // pagination - reset to page 1 when filters change
    const [page, setPage] = useState(1);
    React.useEffect(() => {
        setPage(1);
    }, [query, category, sort]);
    
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div>
            <Back title='Shop'/>
            <div className='container mx-auto mt-8 px-6 md:px-12'>
                <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6'>
                    <div className='flex gap-3 items-center w-full md:w-2/3'>
                        <input aria-label="Search products" value={query} onChange={e=>setQuery(e.target.value)} className='w-full md:w-2/3 py-3 px-4 border border-gray-300 rounded-lg' type="text" placeholder='Search products, e.g. mango' />
                        <select aria-label="Filter by category" value={category} onChange={e=>setCategory(e.target.value)} className='py-3 px-4 border border-gray-300 rounded-lg'>
                            <option value='all'>All</option>
                            <option value='fruit'>Fruit</option>
                            <option value='vegetable'>Vegetable</option>
                        </select>
                    </div>
                    <div className='flex gap-3 items-center'>
                        <label className='text-sm text-gray-600'>Sort:</label>
                        <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)} className='py-2 px-3 border border-gray-300 rounded-lg'>
                            <option value='default'>Default</option>
                            <option value='price-asc'>Price: Low to High</option>
                            <option value='price-desc'>Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center'>
                    {paginated.map((val) => {
                        return (
                            <div key={val.id} className='group bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300'>
                                <div className='relative'>
                                    <Link to={`/product/${val.id}`} className='block'>
                                        <img className='w-full h-56 object-cover' src={val.img} alt={val.name} />
                                    </Link>
                                    <div className='absolute top-0 right-0 bg-primary text-white py-1 px-3 rounded-bl-lg'>
                                        {val.type}
                                    </div>
                                </div>
                                <div className='p-4'>
                                    <h3 className='text-xl font-semibold mb-2'><Link to={`/product/${val.id}`} className='hover:underline text-text'>{val.name}</Link></h3>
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
                <div className="flex justify-center mt-10">
                    <nav className="flex items-center" aria-label="Pagination">
                        <button onClick={() => setPage(p => Math.max(1, p-1))} className="px-3 py-1 mx-1 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300" aria-label="Previous page">&laquo;</button>
                        {Array.from({length: totalPages}).map((_, i) => (
                            <button key={i} onClick={() => setPage(i+1)} className={`px-3 py-1 mx-1 rounded-md ${page===i+1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`} aria-current={page===i+1 ? 'page' : undefined}>{i+1}</button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p+1))} className="px-3 py-1 mx-1 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300" aria-label="Next page">&raquo;</button>
                    </nav>
                </div>
            </div>
        </div>
    )
}

export default Shop
