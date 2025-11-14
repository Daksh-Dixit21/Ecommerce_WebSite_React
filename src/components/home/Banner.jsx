import React from 'react'
import { Link } from 'react-router-dom'

const Banner = () => {
    return (
        <div className='mt-12 py-16 md:py-20' style={{backgroundColor: '#ffb524'}}>
            <div className='mx-6 md:mx-12 lg:flex lg:justify-between lg:items-center xl:mx-24'>
                <div className='mb-8 lg:mb-0 lg:w-1/2'>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-2'>Fresh Exotic Fruits</h1>
                    <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold mb-4' style={{color: '#45595b'}}>in Our Store</h2>
                    <p className='text-base md:text-lg mb-6' style={{color: '#45595b'}}>Discover our handpicked selection of the finest exotic fruits sourced directly from trusted farms. From tropical mangoes to sweet dragon fruit, every item is carefully selected for peak freshness and flavor. Shop now and experience the taste of authentic, farm-fresh goodness delivered straight to your door.</p>
                    <Link to='/shop' className='buy inline-block py-3 px-8 border-2 rounded-full w-fit font-semibold duration-300 hover:bg-white transition-all' style={{color: '#45595b', borderColor: '#45595b'}}>
                        SHOP NOW
                    </Link>
                </div>
                <div className='relative md:mx-8 lg:mx-0 lg:w-1/2 flex justify-center'>
                    <div className='w-fit lg:w-96'>
                        <img className='w-full' src="../img/baner-1.png" alt="Fresh exotic fruits" />
                    </div>
                    <div className='absolute top-0 left-1/2 transform -translate-x-1/2 bg-white rounded-full w-28 h-28 md:w-32 md:h-32 flex flex-col justify-center items-center shadow-lg'>
                        <span className='text-6xl md:text-7xl font-bold' style={{color: '#ffb524'}}>60</span>
                        <div className='text-center'>
                            <span className='text-sm md:text-base font-semibold block' style={{color: '#45595b'}}>₹/Kg</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner
