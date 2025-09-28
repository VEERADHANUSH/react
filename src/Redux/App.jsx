import { useSelector, useDispatch } from "react-redux";
import { cardAction, clearCart } from "./cartAction";

export function App() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const laptop = {
    name: "Asus",
    price:60000
  };

  return (
    <>
      <h2>Laptop</h2>
      <button onClick={() => dispatch(cardAction(laptop))}>
        Add to Cart
      </button>
      <button onClick={() => dispatch(clearCart())}>
        Clear Cart
      </button>

      <h2>Cart Items:</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ol>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - ₹{item.price}
            </li>
          ))}
        </ol>
      )}
    </>
  );
}