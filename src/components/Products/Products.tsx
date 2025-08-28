import useFavoritesToggle from "../../hooks/useFavoritesToggle";
import { Link } from "react-router-dom";
import useApiFetch from "../../hooks/useApiFetch";
import { ApiResponse } from "../../types/products";
import ProductCard from "../ProductCard/ProductCard";
import "./products.css";
const Products = (props: {type: string}) => {
  const { favorites, toggleIsFavorites, filterFavorites } = useFavoritesToggle();
  const { data, loading, error } = useApiFetch<ApiResponse>('https://dummyjson.com/products/search?q=&limit=20&skip=0');
  const listProducts = data && data.products ? (props.type === 'Favorites' ? filterFavorites(data.products) : data.products) : [];

  if (loading) return <p>Loading {props.type}...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <>
    <div className="header">
      <div className="left"></div>
      <h1 className="title">{props.type} List</h1>
      <Link to={props.type === 'Products' ? '/favorites' : '/'} className="favorites-link">Go to {props.type === 'Products' ? 'Favorites' : 'Products'}</Link>
    </div>
    <div className="product-container">
      {listProducts.length > 0 ? 
        <>
          {listProducts.map((product: any) => (
            <ProductCard key={product.id} isFavorites={favorites.indexOf(product.id) !== -1 ? true : false} product={product} toggleIsFavorites={toggleIsFavorites} />
          ))}
        </> :
        <p>No {props.type} found.</p>
      }
    </div>
    </>
  );
};

export default Products;