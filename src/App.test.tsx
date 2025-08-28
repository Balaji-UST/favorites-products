import { render, screen, cleanup  } from '@testing-library/react';
import App from './App';

jest.mock('./components/ProductsList/ProductList', () => () => <div>Product List Page</div>);
beforeEach(() => {
  cleanup();
});
describe('App routing', () => {

  it('renders component on "/*"', () => {
    render(
        <App />
    );
    expect(screen.getByText('Product List Page')).toBeInTheDocument();
  });
});