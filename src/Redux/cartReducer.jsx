import { add_to_cart,clear_cart } from "./cartAction";
const initialState = {
    cart: []
};
export const cartReducer = (state = initialState, action)=>{
    switch (action.type) {
        case add_to_cart:
            return {
                ...state,
                cart:[...state.cart,action.payload]
            }
        case clear_cart:
            return {
                ...state,
                cart: []
            };
        default:
            return state
            }
    }