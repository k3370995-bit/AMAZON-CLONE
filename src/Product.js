import React from 'react';
import './Product.css';

const fallbackImage =
  'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=600&q=80';

function Product({
  title,
  image,
  price,
  rating,
  isInCart,
  onAddToCart,
  onRemoveFromCart,
}) {
  const handleCartClick = () => {
    if (isInCart) {
      onRemoveFromCart();
      return;
    }

    onAddToCart();
  };

  return (
    <div className="product">
      <div className="product__info">
        <p className="product__title">{title}</p>
        <p className="product__price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <div className="product__rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p key={i}>&#9733;</p>
            ))}
        </div>
      </div>

      <img
        src={image}
        alt={title}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = fallbackImage;
        }}
      />

      <button
        className={isInCart ? 'product__removeButton' : ''}
        onClick={handleCartClick}
      >
        {isInCart ? 'Remove from Basket' : 'Add to Basket'}
      </button>
    </div>
  );
}

export default Product;
