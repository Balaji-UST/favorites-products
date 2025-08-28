import React from "react";
import { render, screen } from "@testing-library/react";
import FavoritesList from "./FavoritesList";

// Mock the Products component
jest.mock("../Products/Products", () => ({
    __esModule: true,
    default: ({ type }: { type: string }) => <div data-testid="products">{type}</div>,
}));

describe("FavoritesList", () => {
    it("renders Products with type='Favorites'", () => {
        render(<FavoritesList />);
        const products = screen.getByTestId("products");
        expect(products).toBeInTheDocument();
        expect(products).toHaveTextContent("Favorites");
    });
});