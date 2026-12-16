import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // Load cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("veloraCart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "veloraCart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add product with size, color and quantity
  const addToCart = (product, options = {}) => {
    const {
      size = "",
      color = "",
      quantity = 1,
    } = options;

    const requestedQuantity = Math.max(
      1,
      Number(quantity) || 1
    );

    const stock = Number(product.stock) || 0;

    // Don't add products with no stock
    if (stock <= 0) {
      return {
        success: false,
        message: `${product.name} is out of stock.`,
      };
    }

    setCartItems((items) => {
      const existingItem = items.find(
        (item) =>
          item.id === product.id &&
          item.size === size &&
          item.color === color
      );

      if (existingItem) {
        const newQuantity = Math.min(
          existingItem.quantity + requestedQuantity,
          stock
        );

        return items.map((item) =>
          item.id === product.id &&
          item.size === size &&
          item.color === color
            ? {
                ...item,
                quantity: newQuantity,
              }
            : item
        );
      }

      return [
        ...items,
        {
          ...product,
          size,
          color,
          quantity: Math.min(requestedQuantity, stock),
        },
      ];
    });

    return {
      success: true,
      message: `${product.name} added to your cart.`,
    };
  };

  // Remove specific product variant
  const removeFromCart = (id, size, color) => {
    setCartItems((items) =>
      items.filter(
        (item) =>
          !(
            item.id === id &&
            item.size === size &&
            item.color === color
          )
      )
    );
  };

  // Increase quantity without exceeding stock
  const increaseQty = (id, size, color) => {
    setCartItems((items) =>
      items.map((item) => {
        if (
          item.id !== id ||
          item.size !== size ||
          item.color !== color
        ) {
          return item;
        }

        const stock = Number(item.stock) || 0;

        if (item.quantity >= stock) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      })
    );
  };

  // Decrease quantity
  const decreaseQty = (id, size, color) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id &&
          item.size === size &&
          item.color === color
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Total number of individual items
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;