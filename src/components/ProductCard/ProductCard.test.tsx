import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "./ProductCard";
import { Product } from "../../types/products";

jest.mock('@fortawesome/react-fontawesome', () => ({
    FontAwesomeIcon: ({ icon }: { icon: any }) => <span data-testid="fa-icon">{icon.iconName}</span>,
}));

const mockProduct: Product = {
    id: 1,
    title: "Test Product",
    category: "Test Category",
    price: 99.99,
    thumbnail: "test-thumbnail.jpg",
};

describe("ProductCard", () => {
    it("renders product details correctly", () => {
        render(
            <ProductCard
                product={mockProduct}
                isFavorites={false}
                toggleIsFavorites={jest.fn()}
            />
        );
        expect(screen.getByText("Test Product")).toBeInTheDocument();
        expect(screen.getByText("Test Category")).toBeInTheDocument();
        expect(screen.getByText("₹99.99")).toBeInTheDocument();
        expect(screen.getByAltText("Test Product")).toHaveAttribute("src", "test-thumbnail.jpg");
    });

    it("shows regular heart icon when not favorite", () => {
        render(
            <ProductCard
                product={mockProduct}
                isFavorites={false}
                toggleIsFavorites={jest.fn()}
            />
        );
        const icon = screen.getByTestId("fa-icon");
        expect(icon.textContent).toBe("heart");
        const favIconDiv = screen.getByRole("button", { name: /toggle favorite/i });
        expect(favIconDiv).not.toHaveClass("active");
    });

    it("shows solid heart icon when favorite", () => {
        render(
            <ProductCard
                product={mockProduct}
                isFavorites={true}
                toggleIsFavorites={jest.fn()}
            />
        );
        const icon = screen.getByTestId("fa-icon");
        expect(icon.textContent).toBe("heart");
        const favIconDiv = screen.getByRole("button", { name: /toggle favorite/i });
        expect(favIconDiv).toHaveClass("active");
    });

    it("calls toggleIsFavorites when favorite icon is clicked", () => {
        const toggleIsFavorites = jest.fn();
        render(
            <ProductCard
                product={mockProduct}
                isFavorites={false}
                toggleIsFavorites={toggleIsFavorites}
            />
        );
        const favIconDiv = screen.getByRole("button", { name: /toggle favorite/i });
        fireEvent.click(favIconDiv);
        expect(toggleIsFavorites).toHaveBeenCalledWith(1);
    });

    it("updates favorite state when favorites prop changes", () => {
        const { rerender } = render(
            <ProductCard
                product={mockProduct}
                isFavorites={false}
                toggleIsFavorites={jest.fn()}
            />
        );
        const favIconDiv = screen.getByRole("button", { name: /toggle favorite/i });
        expect(favIconDiv).not.toHaveClass("active");

        rerender(
            <ProductCard
                product={mockProduct}
                isFavorites={true}
                toggleIsFavorites={jest.fn()}
            />
        );
        expect(favIconDiv).toHaveClass("active");
    });
});