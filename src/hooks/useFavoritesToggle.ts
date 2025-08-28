import { useState, useEffect, useCallback } from "react";
import { Product } from "../types/products";

interface FetchState {
  favorites: number[];
  toggleIsFavorites: (id: number) => void;
  filterFavorites: (products: Product[]) => Product[];
}
const useFavoritesToggle = (): FetchState => {
  const [favorites, setFavorites] = useState<number[]>([]);
  useEffect(()=> {
    const favoritesList: number[] = localStorage.getItem('favorites') ? JSON.parse(localStorage.getItem('favorites')!) : [];
    setFavorites(favoritesList);
  }, []);
  const toggleIsFavorites = useCallback((id: number) => {
    setFavorites((prev: number[]) => {
      localStorage.setItem('favorites', JSON.stringify(prev.includes(id) ? prev.filter((favId: number) => favId !== id) : [...prev, id]));
      if (prev.includes(id)) {
        return prev.filter((favId: number) => favId !== id);
      } else {
        return [...prev, id];
      }
    });
  }, []);
  const filterFavorites = useCallback((products: Product[]) => {
    return products.filter((product: Product) => favorites.includes(product.id));
  }, [favorites]);

  return { favorites, toggleIsFavorites, filterFavorites };
};
export default useFavoritesToggle;