import { create } from "zustand";
import type { CartItem, Product } from "../Types/Types";

interface CartStore {
    cartItems: CartItem[];
    addToCart: (product: Product, quantity: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
    cartItems: [],

    addToCart: (product, quantity) => {
        if (!Number.isInteger(quantity) || quantity <= 0) return;

        set((state) => {

            const existProduct = state.cartItems.find(
                (item) => item.id === product.id)

            if (existProduct) {
                return {
                    cartItems: state.cartItems.map(
                        (item) =>
                            item.id === product.id
                                ? {
                                    ...item,
                                    quantity: item.quantity + quantity
                                }
                                : item
                    )
                }
            }
            return {
                cartItems: [
                    ...state.cartItems,
                    { ...product, quantity }]
            }
        })
    },


    updateQuantity: (id, quantity) => {
        if (!Number.isInteger(quantity) || quantity <= 0) return;

        set((state) => ({
            cartItems: state.cartItems.map((item) => item.id === id ? { ...item, quantity: quantity } : item)
        }))
    },

    removeFromCart: (id) => {
        set((state) => ({
            cartItems: state.cartItems.filter((item) => item.id !== id)
        }))
    },

    clearCart: () => set({ cartItems: [] })


})
);