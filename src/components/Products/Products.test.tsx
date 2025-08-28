import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Products from "./Products";
import * as useApiFetchModule from "../../hooks/useApiFetch";

jest.mock("../ProductCard/ProductCard", () => ({
    __esModule: true,
    default: ({ product }: any) => <div data-testid="product-card">{product.title}</div>,
}));

const mockProducts = [
    { id: 1, title: "Product 1" },
    { id: 2, title: "Product 2" },
];

const mockApiResponse = {
    products: mockProducts,
};

describe("Products", () => {
    beforeEach(() => {
        jest.spyOn(useApiFetchModule, "default").mockReturnValue({
            data: mockApiResponse,
            loading: false,
            error: null,
        });
        localStorage.clear();
    });

    it("renders loading state", () => {
        jest.spyOn(useApiFetchModule, "default").mockReturnValue({
            data: null,
            loading: true,
            error: null
        });
        render(
            <BrowserRouter>
                <Products type="Products" />
            </BrowserRouter>
        );
        expect(screen.getByText(/Loading products/i)).toBeInTheDocument();
    });

    it("renders error state", () => {
        jest.spyOn(useApiFetchModule, "default").mockReturnValue({
            data: null,
            loading: false,
            error: "Failed to fetch",
        });
        render(
            <BrowserRouter>
                <Products type="Products" />
            </BrowserRouter>
        );
        expect(screen.getByText(/Error: Failed to fetch/i)).toBeInTheDocument();
    });

    it("renders products list", async () => {
        render(
            <BrowserRouter>
                <Products type="Products" />
            </BrowserRouter>
        );
        expect(screen.getByText("Products List")).toBeInTheDocument();
        await waitFor(() => {
            expect(screen.getAllByTestId("product-card")).toHaveLength(mockProducts.length);
        });
        await waitFor(() => {
            expect(screen.getByText("Product 1")).toBeInTheDocument();
        });
        await waitFor(() => {
            expect(screen.getByText("Product 2")).toBeInTheDocument();
        });
    });

    it("loads favorites from localStorage", async () => {
        localStorage.setItem("favorites", JSON.stringify([1]));
        render(
            <BrowserRouter>
                <Products type="Products" />
            </BrowserRouter>
        );
        await waitFor(() => {
            expect(screen.getAllByTestId("product-card")).toHaveLength(mockProducts.length);
        });
    });
});