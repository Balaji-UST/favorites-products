import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons';
import { faHeart as solidHeart } from '@fortawesome/free-solid-svg-icons';
import { Product } from "../../types/products";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  isFavorites: Boolean;
  toggleIsFavorites: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isFavorites, toggleIsFavorites }) => {
  const toggleFavorite = () => {
    toggleIsFavorites(product.id);
  };
  return (
    <div className="product-card">
      <div
        className={`favorite-icon favorite-icon-${product.id} ${isFavorites ? 'active' : ''}`}
        onClick={toggleFavorite}
        role="button"
        aria-label="Toggle favorite"
      >
        <FontAwesomeIcon icon={isFavorites ? solidHeart : regularHeart} />
      </div>
      <img src={product.thumbnail} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-category">{product.category}</p>
      <div className="product-footer">
        <span className="product-price">₹{product.price.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default ProductCard;