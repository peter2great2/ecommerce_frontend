import { CartContext } from "./cartContext";
import type { CartItem } from "./cartContext";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import axios from "axios";

const API_URL = `${
  import.meta.env.VITE_API_URL || "http://localhost:3000"
}/api/cart`;

// getAuthHeaders
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Helper to normalize backend cart items to frontend format
const normalizeCartItems = (backendItems: any[]): CartItem[] => {
  if (!Array.isArray(backendItems)) return [];

  console.log("Normalizing cart items:", backendItems);

  return backendItems.map((item: any) => {
    console.log("Processing item:", item);

    // Handle if product is populated vs just an ID
    const product = item.product || item;

    console.log("Product data:", product);

    const normalized = {
      id: product._id || product.id || item.productId || item._id,
      name: product.name || item.name || "Unknown Product",
      price:
        typeof product.price === "number"
          ? product.price
          : typeof item.price === "number"
          ? item.price
          : 0,
      image: product.image || item.image || "",
      quantity: item.quantity || 1,
      inStock:
        product.inStock !== undefined
          ? product.inStock
          : item.inStock !== undefined
          ? item.inStock
          : true,
      originalPrice: product.originalPrice || item.originalPrice,
    };

    console.log("Normalized item:", normalized);
    return normalized;
  });
};

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch cart from backend on mount
  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");

      // If no token, just load from localStorage and finish
      if (!token) {
        const savedCart = localStorage.getItem("shophub_cart");
        if (savedCart) {
          setItems(JSON.parse(savedCart));
        }
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_URL}/cart`, {
          headers: getAuthHeaders(),
          withCredentials: true,
        });

        console.log("Cart fetched:", response.data);

        let items = [];
        if (response.data && Array.isArray(response.data)) {
          items = response.data;
        } else if (response.data.items && Array.isArray(response.data.items)) {
          items = response.data.items;
        } else if (
          response.data.cart &&
          response.data.cart.items &&
          Array.isArray(response.data.cart.items)
        ) {
          items = response.data.cart.items;
        } else if (response.data.cart && Array.isArray(response.data.cart)) {
          items = response.data.cart;
        }

        setItems(normalizeCartItems(items));
      } catch (error) {
        console.error("Error fetching cart:", error);
        // Fallback to localStorage if API fails
        const savedCart = localStorage.getItem("shophub_cart");
        if (savedCart) {
          setItems(JSON.parse(savedCart));
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("shophub_cart", JSON.stringify(items));
    }
  }, [items, isLoading]);

  const addToCart = async (item: Omit<CartItem, "quantity">) => {
    const token = localStorage.getItem("token");

    // Optimistically update UI first with the full item data we have
    updateLocalCart(item);

    try {
      if (token) {
        // Send to backend if authenticated
        await axios.post(
          `${API_URL}/add`,
          {
            productId: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1,
            inStock: item.inStock,
            originalPrice: item.originalPrice,
          },
          {
            headers: getAuthHeaders(),
            withCredentials: true,
          }
        );

        console.log("Item added to backend cart successfully");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      // Item already added to UI optimistically
    }
  };

  const updateLocalCart = (item: Omit<CartItem, "quantity">) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);

      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }

      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = async (id: string | number) => {
    const token = localStorage.getItem("token");

    // Optimistically update UI first
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));

    try {
      if (token) {
        // Remove from backend if authenticated
        await axios.delete(`${API_URL}/remove`, {
          headers: getAuthHeaders(),
          withCredentials: true,
          data: { productId: id }, // DELETE with body
        });

        console.log("Item removed from backend cart successfully");
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
      // Item already removed from UI, no need to rollback unless you want to
    }
  };

  const updateQuantity = async (id: string | number, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }

    const token = localStorage.getItem("token");

    // Optimistically update UI first
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    );

    try {
      if (token) {
        // Update quantity in backend if authenticated
        await axios.put(
          `${API_URL}/update`,
          { productId: id, quantity },
          {
            headers: getAuthHeaders(),
            withCredentials: true,
          }
        );

        console.log("Quantity updated in backend cart successfully");
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
      // UI already updated optimistically, could rollback here if needed
    }
  };

  const clearCart = async () => {
    const token = localStorage.getItem("token");

    try {
      if (token) {
        // Clear cart in backend if authenticated
        await axios.delete(`${API_URL}/clear`, {
          headers: getAuthHeaders(),
          withCredentials: true,
        });

        console.log("Cart cleared in backend");
      }

      // Always clear local state
      setItems([]);
    } catch (error) {
      console.error("Error clearing cart:", error);
      // Clear local state anyway
      setItems([]);
    }
  };

  const totalItems = Array.isArray(items)
    ? items.reduce((total, item) => total + item.quantity, 0)
    : 0;

  const subtotal = Array.isArray(items)
    ? items.reduce((total, item) => total + item.price * item.quantity, 0)
    : 0;

  const shipping = subtotal > 35 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
