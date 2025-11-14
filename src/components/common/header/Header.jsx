import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useSelector } from 'react-redux';
import LoginModal from '../../LoginModal';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const [bar, setBar] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const totalItems = useSelector(state => state.cart.totalItems);
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    const user = useSelector(state => state.auth.user);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    return (
        <>
            <header className='bg-white shadow-md sticky top-0 z-40'>
                <div className='container mx-auto flex justify-between items-center p-4'>
                    <div className='text-primary text-3xl sm:text-4xl font-extrabold'><Link to='/'>Fruitables</Link></div>
                    <nav className={`xl:flex xl:justify-center xl:items-center relative ${bar ? 'bar-menu flex flex-col bg-white right-0 relative' : 'hidden xl:flex xl:flex-row'}`}>
                        <Link to='/' className='px-4 text-text hover:text-primary'>Home</Link>
                        <Link to='/shop' className='px-4 text-text hover:text-primary'>Shop</Link>
                        <Link to='/contact' className='px-4 text-text hover:text-primary'>Contact</Link>
                    </nav>
                    <div className='flex items-center gap-2'>
                        <form onSubmit={handleSearch} className='relative hidden sm:block'>
                            <input
                                type='text'
                                placeholder='Search'
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className='border rounded-full py-2 px-4 w-48 sm:w-64 focus:outline-none focus:border-primary'
                            />
                            <button type='submit' className='fa fa-search absolute right-4 top-3 text-gray-400 hover:text-primary cursor-pointer'></button>
                        </form>
                        <Link to='/cart' className='relative ml-2 sm:ml-4'>
                            <i className='fa fa-shopping-bag fa-2x text-primary'></i>
                            <span className='absolute -top-2 -right-2 bg-secondary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs'>{totalItems}</span>
                        </Link>
                        <button
                            onClick={() => setShowLoginModal(true)}
                            className='ml-2 sm:ml-4 text-primary hover:text-secondary transition'
                            aria-label={isLoggedIn ? `Logged in as ${user}` : 'Login'}
                        >
                            <i className='fas fa-user fa-2x'></i>
                        </button>
                        <button className='xl:hidden ml-4' onClick={()=> setBar(!bar)}>
                            <i className='fa fa-bars text-primary text-xl'></i>
                        </button>
                    </div>
                </div>
            </header>
            <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
        </>
    )
}

export default Header
