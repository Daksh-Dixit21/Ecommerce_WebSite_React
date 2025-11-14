import React from 'react'
import Hero from './home/Hero'
import Banner from './home/Banner'
import Featured from './home/Featured'
import Fruits from './home/Fruits'
import Vegetables from './home/Vegetables'
import Bestseller from './home/Bestseller'


const Home = () => {
    return (
        <main>
            <Hero />

            {/* Intro / About section with more descriptive text */}
            <section className="container mx-auto px-6 md:px-12 py-12 home-intro">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Fresh produce delivered with care</h2>
                    <p className="text-base md:text-lg text-gray-700 mb-6">We source seasonal fruits and vegetables from trusted local farms to bring nutritious, flavorful produce straight to your table. Our team checks every order for quality and freshness so you get the best picks every time.</p>
                    <p className="text-sm md:text-base text-gray-600">Browse weekly specials, explore curated bundles, and discover easy recipe ideas to make the most of your groceries. We believe eating well should be simple, affordable and delightful.</p>
                </div>
            </section>

            <Featured />

            <Banner />

            <section className="container mx-auto px-6 md:px-12 py-12">
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <h3 className="font-semibold text-xl mb-2">Quality Guarantee</h3>
                        <p className="text-gray-600">Every item is inspected before shipping. If anything isn't up to your standard, we make it right.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <h3 className="font-semibold text-xl mb-2">Farm-to-door</h3>
                        <p className="text-gray-600">Short supply chains mean fresher produce and better support for local farmers.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <h3 className="font-semibold text-xl mb-2">Sustainable Choices</h3>
                        <p className="text-gray-600">We prioritize seasonal items and eco-friendly packaging to reduce waste.</p>
                    </div>
                </div>
            </section>

            <Fruits />
            <Vegetables />
            <Bestseller />
        </main>
    )
}

export default Home
