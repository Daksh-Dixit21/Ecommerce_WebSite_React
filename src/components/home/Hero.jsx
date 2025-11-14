import React from 'react'

const Hero = () => {
    return (
        <header className="relative min-h-[70vh] flex items-center" style={{ backgroundImage: "linear-gradient(135deg, #4CAF50 0%, #8BC34A 60%, #FFEB3B 100%)" }}>
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="container mx-auto relative z-10 px-6 md:px-12 py-20">
                <div className="max-w-3xl text-white">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 slide-in-up" style={{ animationDelay: '0.2s' }}>Your Daily Dose of Freshness.</h1>
                    <p className="text-sm md:text-lg text-white/90 mb-6 slide-in-up" style={{ animationDelay: '0.4s' }}>Sourced directly from local farms, our organic fruits and vegetables bring health and flavor to your table. Experience the difference of true freshness.</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 slide-in-up" style={{ animationDelay: '0.6s' }}>
                        <li className="flex items-center text-sm md:text-base"><span className="inline-block w-2 h-2 bg-secondary rounded-full mr-3"/>Organic Certified</li>
                        <li className="flex items-center text-sm md:text-base"><span className="inline-block w-2 h-2 bg-secondary rounded-full mr-3"/>Farm to Table</li>
                        <li className="flex items-center text-sm md:text-base"><span className="inline-block w-2 h-2 bg-secondary rounded-full mr-3"/>Eco-Friendly</li>
                    </ul>

                    <div className="flex gap-3 flex-wrap slide-in-up" style={{ animationDelay: '0.8s' }}>
                        <a href="#products" className="hero-cta inline-block bg-secondary hover:bg-yellow-400 text-text font-semibold py-3 px-6 rounded-full transition">Explore Products</a>
                        <a href="/contact" className="hero-cta-outline inline-block border border-white/60 text-white/90 py-3 px-6 rounded-full hover:bg-white/10 transition">Contact Us</a>
                    </div>

                    <div className="mt-8 hero-badges flex gap-4 items-center text-sm text-white/80 slide-in-up" style={{ animationDelay: '1s' }}>
                        <div className="px-3 py-2 bg-white/10 rounded">Free delivery over ₹500</div>
                        <div className="px-3 py-2 bg-white/10 rounded">Easy returns</div>
                        <div className="px-3 py-2 bg-white/10 rounded">Support local farms</div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Hero
