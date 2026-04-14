import {create} from "zustand";


export const useCartStore = create((set) => ({
    cartItems: [],

    addToCart: (item) =>
        set((state) => {
            const exists = state.cartItems.find((i) => i.productId === item.productId);
            if (exists) {
                return {
                    cartItems: state.cartItems.map((i) =>
                        i.productId === item.productId
                            ? {...i, quantity: i.quantity + 1}
                            : i
                    ),
                };
            }
            return {cartItems: [...state.cartItems, {...item, quantity: 1}]};
        }),

    increase: (productId) =>
        set((state) => ({
            cartItems: state.cartItems.map((i) =>
                i.productId === productId ? {...i, quantity: i.quantity + 1} : i
            ),
        })),

    decrease: (productId) =>
        set((state) => ({
            cartItems: state.cartItems
                .map((i) =>
                    i.productId === productId ? {...i, quantity: i.quantity - 1} : i
                )
                .filter((i) => i.quantity > 0),
        })),

    remove: (productId) =>
        set((state) => ({
            cartItems: state.cartItems.filter((i) => i.productId !== productId),
        })),

    clear: () => set({cartItems: []}),
}));