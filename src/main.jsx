import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainRoute from './components/MainRoute/MainRoute.jsx';
import Shop from './components/Shop/Shop.jsx';
import NotFound from './components/NotFound/NotFound.jsx';
import Register from './components/Register/Register.jsx';
import Login from './components/Login/Login.jsx';
import Wishlist from './components/Wishlist/Wishlist.jsx';
import Cart from './components/Cart/Cart.jsx';
import Checkout from './components/Checkout/Checkout.jsx';
import Profile from './components/Profile/Profile.jsx';
import Details from './components/Details/Details.jsx';
import CategoryProduct from './components/CategoryProduct/CategoryProduct.jsx';
import SearchedProduct from './components/SearchedProduct/SearchedProduct.jsx';
import { store } from './redux/store.js'
import { Provider } from 'react-redux'
import firebaseConfig from './firebaseConfig.js'

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainRoute,
    children: [
      { index: true, Component: App },
      { path:'shop', Component: Shop },
      { path:'*', Component: NotFound },
      { path:'register', Component: Register },
      { path:'login', Component: Login },
      { path:'wishlist', Component: Wishlist },
      { path:'cart', Component: Cart },
      { path:'checkout', Component: Checkout },
      { path:'profile', Component: Profile },
      { path:'product/details/:id', Component: Details },
      { path:'products/category/:slug', Component: CategoryProduct },
      { path:'searched/products/:keyword', Component:SearchedProduct },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />,
  </Provider>
)
