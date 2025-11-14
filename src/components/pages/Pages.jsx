import React from 'react'
import {
    BrowserRouter as Router,
    // Switch,
    Route,
    Routes,
    // Link
} from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from '../common/header/Header'
import Home from '../Home';
import Footer from '../common/footer/Footer';
import Shop from '../Shop';
import Contact from '../Contact';
import Cart from '../Cart';
import Checkout from '../Checkout';
import ProductDetail from '../ProductDetail';
import About from '../About';
import Privacy from '../Privacy';
import Terms from '../Terms';
import Login from '../Login';

const Pages = () => {
    return (
        <>
            <ToastContainer />
            <Router>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />}></Route>
                    <Route path="/shop" element={<Shop />}></Route>
                    <Route path="/cart" element={<Cart />}></Route>
                    <Route path="/checkout" element={<Checkout />}></Route>
                    <Route path="/contact" element={<Contact />}></Route>
                    <Route path="/login" element={<Login />}></Route>
                    <Route path="/product/:id" element={<ProductDetail />}></Route>
                    <Route path="/about" element={<About />}></Route>
                    <Route path="/privacy" element={<Privacy />}></Route>
                    <Route path="/terms" element={<Terms />}></Route>
                </Routes>
                <Footer />
            </Router>
        </>
    )
}

export default Pages
