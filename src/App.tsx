import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductList from './components/ProductsList/ProductList';
import NotFound from './components/NotFound/NotFound';
import FavoritesList from './components/FavoritesList/FavoritesList';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/favorites" element={<FavoritesList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
