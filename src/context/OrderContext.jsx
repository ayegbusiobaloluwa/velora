import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const OrdersContext = createContext();

export const useOrders = () => useContext(OrdersContext);

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("veloraOrders");

    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "veloraOrders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const createOrder = ({
    items,
    customer,
    subtotal,
    shipping,
    total,
  }) => {
    const newOrder = {
      id: `VEL-${Date.now()}`,
      date: new Date().toISOString(),

      status: "Ordered",

      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        quantity: item.quantity,
        size: item.size || "",
        color: item.color || "",
        category: item.category || "",
      })),

      customer: {
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        state: customer.state,
        country: customer.country,
      },

      subtotal: Number(subtotal),
      shipping: Number(shipping),
      total: Number(total),
    };

    setOrders((prevOrders) => [
      newOrder,
      ...prevOrders,
    ]);

    return newOrder;
  };

  // Update order status
  const updateOrderStatus = (orderId, status) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
            }
          : order
      )
    );
  };

  // Get one order
  const getOrderById = (orderId) => {
    return orders.find(
      (order) => order.id === orderId
    );
  };

  // Clear all orders
  const clearOrders = () => {
    setOrders([]);
  };

  return (
    <OrdersContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus,
        getOrderById,
        clearOrders,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
};

export default OrdersContext;