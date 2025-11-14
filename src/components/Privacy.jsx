import React from 'react'
import Back from './common/Back'

const Privacy = () => {
    return (
        <div>
            <Back title='Privacy Policy' />
            <div className='container mx-auto mt-12'>
                <div className='bg-white rounded-lg shadow-md p-6'>
                    <h2 className='text-2xl font-bold mb-6 text-text'>Privacy Policy</h2>
                    <p className='text-text mb-4'>
                        This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from this website.
                    </p>
                    <h3 className='text-xl font-bold mb-4 text-text'>Personal Information We Collect</h3>
                    <p className='text-text mb-4'>
                        When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device. Additionally, as you browse the Site, we collect information about the individual web pages or products that you view, what websites or search terms referred you to the Site, and information about how you interact with the Site. We refer to this automatically-collected information as “Device Information.”
                    </p>
                    <h3 className='text-xl font-bold mb-4 text-text'>How Do We Use Your Personal Information?</h3>
                    <p className='text-text mb-4'>
                        We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this Order Information to:
                        Communicate with you;
                        Screen our orders for potential risk or fraud; and
                        When in line with the preferences you have shared with us, provide you with information or advertising relating to our products or services.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Privacy