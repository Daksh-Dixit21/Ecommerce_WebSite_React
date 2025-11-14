import React from 'react'
import { useLocation } from 'react-router-dom';

const Back = ({title}) => {
    const location = useLocation();
    return (
        <div className="relative bg-cover bg-center py-24" style={{ backgroundImage: "url('../img/cart-page-header-img.jpg')" }}>
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative z-10 text-center text-white">
                <h1 className="text-4xl font-bold">{title}</h1>
                <p className="mt-2">
                    <span className="text-gray-300">Home / </span>
                    <span>{location.pathname.split('/')[1]}</span>
                </p>
            </div>
        </div>
    )
}

export default Back
