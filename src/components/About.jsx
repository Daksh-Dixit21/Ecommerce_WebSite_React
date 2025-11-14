import React from 'react'
import Back from './common/Back'

const About = () => {
    return (
        <div>
            <Back title='About Us' />
            <div className='container mx-auto mt-12'>
                <div className='bg-white rounded-lg shadow-md p-6'>
                    <h2 className='text-2xl font-bold mb-6 text-text'>About Fruitables</h2>
                    <p className='text-text mb-4'>
                        Welcome to Fruitables, your number one source for all things fresh and organic. We're dedicated to giving you the very best of fruits and vegetables, with a focus on quality, customer service and uniqueness.
                    </p>
                    <p className='text-text mb-4'>
                        Founded in 2025, Fruitables has come a long way from its beginnings. When we first started out, our passion for providing the best quality produce drove us to do intense research, and gave us the impetus to turn hard work and inspiration into to a booming online store. We now serve customers all over the country, and are thrilled to be a part of the fair trade wing of the food industry.
                    </p>
                    <p className='text-text'>
                        We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default About