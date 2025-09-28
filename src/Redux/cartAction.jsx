export const add_to_cart = "add_to_cart"
export const clear_cart = "clear_cart"

export const cardAction = (data) => {
    return {
        type: add_to_cart,
        payload: data
    }
}
export const clearCart=()=>{
    return {
        type:clear_cart
    }
}