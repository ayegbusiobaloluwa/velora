import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAuth } from "./useAuth";
import { OrdersContext } from "./OrdersContextValue";

const requestOrders = async (path, options = {}) => {
  let response;
  try {
    response = await fetch(path, {
      credentials: "same-origin",
      ...options,
    });
  } catch {
    throw new Error("Unable to reach the order service. Try again shortly.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || "Unable to complete this order request.");
  }
  return result;
};

export const OrdersProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id;
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");
  const requestId = useRef(0);

  const loadOrders = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    if (!userId) {
      setOrders([]);
      setOrdersLoading(false);
      setOrdersError("");
      return;
    }

    setOrdersLoading(true);
    setOrdersError("");
    try {
      const result = await requestOrders("/api/orders");
      if (currentRequestId === requestId.current) setOrders(result.orders);
    } catch (error) {
      if (currentRequestId === requestId.current) {
        setOrdersError(error.message);
      }
    } finally {
      if (currentRequestId === requestId.current) setOrdersLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    localStorage.removeItem("veloraOrders");
    if (!authLoading) loadOrders();
  }, [authLoading, loadOrders]);

  const createOrder = async (orderDetails) => {
    const result = await requestOrders("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderDetails),
    });
    setOrders((previousOrders) => [result.order, ...previousOrders]);
    setOrdersError("");
    return result.order;
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await requestOrders(`/api/orders/${encodeURIComponent(orderId)}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      );
      setOrdersError("");
    } catch (error) {
      setOrdersError(error.message);
    }
  };

  const getOrderById = (orderId) =>
    orders.find((order) => order.id === orderId);

  return (
    <OrdersContext.Provider
      value={{
        orders,
        ordersLoading,
        ordersError,
        loadOrders,
        createOrder,
        updateOrderStatus,
        getOrderById,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
};
