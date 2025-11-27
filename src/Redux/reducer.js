import { addToCart, increaseInCart, decreaseInCart, removeFromCart } from "./actionTypes.js";

// initial value of state :
const initialState = { addedToCart: 0, addedProducts: [] };

// reducer
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case addToCart: {
            const { id, price } = action.data;
            const newAddedProducts = state.addedProducts.map(product => ({ ...product }))
            // we check the addedProduct was inside of that have any product or not if have not add new one other wise if product exist on that add count plus one and update totalPrice section.
            // if exist : true
            if (newAddedProducts.some((product) => product.id === id)) {
                newAddedProducts.map((product) => {
                    if (product.id == id) {
                        product.count += 1;
                        product.totalPrice = product.count * product.price;
                    }
                });
            } else {
                // exist : false
                // mange products that show in the cart page section.
                newAddedProducts.push({
                    ...action.data,
                    count: 1,
                    totalPrice: price,
                });
                // manage number of cart change that show in navbar.
                state.addedToCart += 1;
            }

            return { ...state, addedProducts: newAddedProducts };
        }
        // why cart component not rendered ? because our state is Reference data type and inside of that addProduct is a same is reference data type because of all this we must use deep copy.

        // for rendering the components and update value of product in cart section for ex : increase , decrease and remove we must use deep copy instead of shallow copy if we use shallow copy values of addedProduct change that ,  this work is mistake because of rules of reducer
        case increaseInCart: {
            // deep copy :
            const newAddedProducts = state.addedProducts.map(product => ({ ...product }))
            newAddedProducts.map((product) => {
                if (product.id === action.id) {
                    product.count += 1;
                    product.totalPrice = product.count * product.price;
                }
            });
            return { ...state, addedProducts: newAddedProducts };
        }
        case decreaseInCart: {
            const newAddedProducts = state.addedProducts.map(product => ({ ...product }))
            newAddedProducts.map((product) => {
                if (product.id === action.id) {
                    product.count -= 1;
                    product.totalPrice = product.count * product.price;
                }
            });
            return { ...state, addedProducts: newAddedProducts };
        }
        case removeFromCart: {
            const newState = { ...state };
            const updateAddedProducts = newState.addedProducts.filter(
                (product) => product.id !== action.id
            );
            newState.addedProducts = updateAddedProducts;
            newState.addedToCart -= 1;

            return newState;
        }
        default: {
            return state
        }
    }
}

export default reducer