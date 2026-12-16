import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlistItems");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "wishlistItems",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  const toggleWishlist = (product) => {
  const exists = wishlistItems.find(
    (item) => item.id === product.id
  );

  if (exists) {
    setWishlistItems(
      wishlistItems.filter(
        (item) => item.id !== product.id
      )
    );

    toast("Removed from wishlist");
  } else {
    setWishlistItems([
      ...wishlistItems,
      product,
    ]);

    toast.success(`${product.name} added to wishlist`);
  }
};

  const isWishlisted = (id) => {
    return wishlistItems.some(
      (item) => item.id === id
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistContext;