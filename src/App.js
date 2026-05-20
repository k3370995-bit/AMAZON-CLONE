
import React, { useState } from 'react';
import './App.css';
import Header from './Header';
import Product from './Product';
import productsData from './productsData';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((product) => product.id !== productId));
  };

  return (
    <div className="app">
      <Header cartCount={cart.length} />
      <div className="app__home">
        <img
          className="app__banner"
          src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg"
          alt="Amazon Hero Banner"
        />
        <div className="app__row">
          {productsData.map((product) => (
            <Product
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              rating={product.rating}
              image={product.image}
              isInCart={cart.some((cartItem) => cartItem.id === product.id)}
              onAddToCart={() => addToCart(product)}
              onRemoveFromCart={() => removeFromCart(product.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
