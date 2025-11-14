import React from 'react'
import Back from './common/Back'

const Terms = () => {
    return (
        <div>
            <Back title='Terms & Conditions' />
            <div className='container mx-auto mt-12'>
                <div className='bg-white rounded-lg shadow-md p-6'>
                    <h2 className='text-2xl font-bold mb-6 text-text'>Terms & Conditions</h2>
                    <p className='text-text mb-4'>
                        Please read these terms and conditions carefully before using Our Service.
                    </p>
                    <h3 className='text-xl font-bold mb-4 text-text'>Interpretation and Definitions</h3>
                    <p className='text-text mb-4'>
                        The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
                    </p>
                    <h3 className='text-xl font-bold mb-4 text-text'>Acknowledgment</h3>
                    <p className='text-text mb-4'>
                        These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
                    </p>
                    <p className='text-text mb-4'>
                        Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Terms