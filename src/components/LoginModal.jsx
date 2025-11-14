import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout, login } from '../redux/AuthSlice';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const LoginModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    const user = useSelector(state => state.auth.user);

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
        if (!/\S+@\S+\.\S+/.test(email)) {
            toast.error('Please enter a valid email');
            return;
        }

        dispatch(login({ name: name || email.split('@')[0], email }));
        toast.success(`Welcome ${name || email.split('@')[0]}! Logged in successfully.`);
        onClose();
        setEmail('');
        setPassword('');
        setName('');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">{isLoggedIn ? 'Account' : (isLogin ? 'Login' : 'Register')}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                </div>

                {isLoggedIn ? (
                    <div className="text-center">
                        <p className="text-gray-600 mb-4">Welcome, <span className="font-bold">{user}</span>!</p>
                        <button
                            onClick={() => {
                                dispatch(logout());
                                onClose();
                                toast.success('Logged out successfully');
                            }}
                            className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors font-semibold"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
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
                )}

                {!isLoggedIn && (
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
                )}
            </div>
        </div>
    );
};

export default LoginModal;
