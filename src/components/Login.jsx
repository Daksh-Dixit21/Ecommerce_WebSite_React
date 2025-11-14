import React, { useState } from 'react';
import Back from './common/Back';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/AuthSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please fill all fields');
            return;
        }
        if (!isLogin && !name) {
            toast.error('Please enter your name');
            return;
        }

        // Simple validation
        if (!/\S+@\S+\.\S+/.test(email)) {
            toast.error('Please enter a valid email');
            return;
        }

        // "Login" or "Register" 
        dispatch(login({ name: name || email.split('@')[0], email }));
        toast.success(`Welcome ${name || email.split('@')[0]}! Logged in successfully.`);
        navigate('/');
    };

    return (
        <>
            <Back title={isLogin ? 'Login' : 'Register'} />
            <div className="container mx-auto px-6 md:px-12 py-12">
                <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-2xl font-bold mb-6 text-center">{isLogin ? 'Login' : 'Register'}</h2>
                    <form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                                    placeholder="Enter your name"
                                />
                            </div>
                        )}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                                placeholder="Enter your email"
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
                                placeholder="Enter your password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors font-semibold"
                        >
                            {isLogin ? 'Login' : 'Register'}
                        </button>
                    </form>
                    <p className="text-center mt-4 text-gray-600">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setName('');
                                setEmail('');
                                setPassword('');
                            }}
                            className="text-green-500 hover:underline font-bold"
                        >
                            {isLogin ? 'Register' : 'Login'}
                        </button>
                    </p>
                </div>
            </div>
        </>
    );
};

export default Login;
