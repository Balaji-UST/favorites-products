import { renderHook, waitFor } from "@testing-library/react";
import useApiFetch from "./useApiFetch";

const mockFetch = (response: any, ok = true) => {
    global.fetch = jest.fn(() =>
        Promise.resolve({
            ok,
            statusText: ok ? "OK" : "Not Found",
            json: () => Promise.resolve(response),
        } as Response)
    ) as jest.Mock;
};

describe("useApiFetch", () => {
    afterEach(() => {
        jest.resetAllMocks();
    });

    it("should set loading true initially", () => {
        mockFetch({});
        const { result } = renderHook(() => useApiFetch<any>("https://dummyjson.com/products/search?q=&limit=20&skip=0"));
        expect(result.current.loading).toBe(true);
    });

    it("should fetch and set data on success", async () => {
        const mockData = { name: "Test" };
        mockFetch(mockData);

        const { result } = renderHook(() => useApiFetch<typeof mockData>("https://dummyjson.com/products/search?q=&limit=20&skip=0"));

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.data).toEqual(mockData);
        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBeNull();
    });

    it("should set error on fetch failure", async () => {
        global.fetch = jest.fn(() =>
            Promise.resolve({
                ok: false,
                statusText: "Not Found",
                json: () => Promise.resolve({}),
            } as Response)
        ) as jest.Mock;

        const { result } = renderHook(() => useApiFetch<any>("https://dummyjson.com/products/search?q=&limit=20&skip=0"));

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.data).toBeNull();
        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBe("Error: Not Found");
    });

    it("should set error on network error", async () => {
        global.fetch = jest.fn(() => Promise.reject(new Error("Network Error"))) as jest.Mock;

        const { result } = renderHook(() => useApiFetch<any>("https://dummyjson.com/products/search?q=&limit=20&skip=0"));

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.data).toBeNull();
        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBe("Network Error");
    });
});