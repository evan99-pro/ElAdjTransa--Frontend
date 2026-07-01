import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import Banner from './components/Home/Banner'
import Home from './components/Home/Home'
import HomePage from './Pages/HomePage'
import SearchPage from './Pages/SearchPage'
import { Routes, Route } from "react-router-dom";
import CartProvider from './context/CartContext'
import CartPage from './Pages/CartPage'
import LoginPage from './Pages/LoginPage'
import AuthProvider from './context/AuthContext'
import Register from './Pages/RegisterPage'
import VerifyOTP from './Pages/verifyOTP'
import ForgotPasswordPage from './Pages/ForgotPasswordPage'
import ResetPasswordPage from './Pages/ResetPasswordPage'
import Checkout from './Pages/CheckoutPage'
import PrivateRoute from './routes/PrivateRoute'
import MyOrders from './Pages/MyOrders'
import ProductDetail from './Pages/ProductDetail'
import CategoryPage from './Pages/CategoryPage'
import ProfilePage from './Pages/profile/ProfilePage'
import ProductsPage from './Pages/ProductsPage'
import NotFoundPage from './Pages/NotFoundPage'
import PromotionsPage from './Pages/PromotionsPage'
function App() {
  
  
  return (
  
<AuthProvider>  
   <CartProvider>
    <Routes>

      {/* PAGE ACCUEIL */}
      <Route path="/" element={<HomePage />} />

      {/* PAGE RECHERCHE */}
      <Route path="/search" element={<SearchPage />} />

      <Route path="/cart" element={<CartPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<Register />} />

      <Route path="/verify-otp" element={<VerifyOTP />} />

      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/*<Route path="checkout" element={<PrivateRoute><CartPage /></PrivateRoute>} />*/}
      <Route path='/checkout' element={<Checkout/>}  />

      <Route path="/my-orders" element={<MyOrders />} />

      <Route path="/product/:id" element={<ProductDetail />} />

      <Route path="/category/:id" element={<CategoryPage />} />

      <Route path="/profil" element={<ProfilePage />} />

      <Route path='/products' element={<ProductsPage />} />

      <Route path="*" element={<NotFoundPage />} />

      <Route path="/promotions" element={<PromotionsPage />} />
    </Routes>

   </CartProvider>


</AuthProvider>
  )
   
}

export default App
