import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Product from './pages/Product';
import Chatbot from './pages/Chatbot';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Checkout2 from './pages/Checkout2';
import Waitlist from './pages/Waitlist';
import Tracking from './pages/Tracking';
import OrderConfirmation from './pages/OrderConfirmation';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/product" element={<Product />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/checkout2" element={<Checkout2 />} />
        <Route path="/waitlist" element={<Waitlist />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
      </Routes>
    </Router>
  );
}
