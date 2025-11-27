import { addToCart, increaseInCart, decreaseInCart, removeFromCart } from "./actionTypes.js"

export const addToCartActionsCreators = () => {
    return {
        type: addToCart
    }
}

export const increaseInCartActionsCreators = () => {
    return {
        type: increaseInCart
    }
}

export const decreaseInCartActionsCreators = () => {
    return {
        type: decreaseInCart
    }
}

export const removeFromCartActionsCreators = () => {
    return {
        type: removeFromCart
    }
}
