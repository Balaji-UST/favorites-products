import { render, screen } from "@testing-library/react";
import ProductList from "./ProductList";

jest.mock("../Products/Products", () => ({
    __esModule: true,
    default: ({ type }: { type: string }) => <div data-testid="products">{type}</div>,
}));

describe("ProductsList", () => {
    it("renders Products with type='Products'", () => {
        render(<ProductList />);
        const products = screen.getByTestId("products");
        expect(products).toBeInTheDocument();
        expect(products).toHaveTextContent("Products");
    });
});