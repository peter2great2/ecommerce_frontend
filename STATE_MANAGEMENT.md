# State Management Documentation

## Overview

This application uses React Context API for global state management across three main domains:

### 1. **User/Authentication State** (`userContext`)

- **Purpose**: Manage user authentication and profile data
- **Location**: `src/context/userContext.ts`, `userProvider.tsx`, `useUser.ts`
- **Features**:
  - User profile data (name, email, phone, etc.)
  - Authentication status
  - Login/logout functionality
  - Token-based auth with localStorage
  - Automatic profile fetching on mount (if token exists)
  - Loading and error states

**Usage Example**:

```tsx
import { useUser } from "../context/useUser";

function MyComponent() {
  const { user, loading, login, logout, isAuthenticated } = useUser();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user?.firstName}!</p>
      ) : (
        <button onClick={() => login(email, password)}>Login</button>
      )}
    </div>
  );
}
```

### 2. **Shopping Cart State** (`cartContext`)

- **Purpose**: Manage shopping cart items and calculations
- **Location**: `src/context/cartContext.ts`, `cartProvider.tsx`, `useCart.ts`
- **Features**:
  - Add/remove/update cart items
  - Automatic localStorage persistence
  - Real-time calculations (subtotal, tax, shipping, total)
  - Quantity management
  - Cart item count

**Usage Example**:

```tsx
import { useCart } from "../context/useCart";

function ProductCard({ product }) {
  const { addToCart, totalItems } = useCart();

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      inStock: true,
    });
  };

  return <button onClick={handleAdd}>Add to Cart ({totalItems})</button>;
}
```

### 3. **Wishlist State** (`wishlistContext`)

- **Purpose**: Manage user's wishlist/favorites
- **Location**: `src/context/wishlistContext.ts`, `wishlistProvider.tsx`, `useWishlist.ts`
- **Features**:
  - Add/remove wishlist items
  - Check if item is in wishlist
  - Automatic localStorage persistence
  - Duplicate prevention

**Usage Example**:

```tsx
import { useWishlist } from "../context/useWishlist";

function ProductCard({ product }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <button onClick={toggleWishlist}>
      {inWishlist ? "❤️ In Wishlist" : "🤍 Add to Wishlist"}
    </button>
  );
}
```

## Provider Setup

All providers are wrapped in `main.tsx` in the correct order:

```tsx
<UserProvider>
  <CartProvider>
    <WishlistProvider>
      <App />
    </WishlistProvider>
  </CartProvider>
</UserProvider>
```

## Data Persistence

- **Cart**: Persisted to `localStorage` as `shophub_cart`
- **Wishlist**: Persisted to `localStorage` as `shophub_wishlist`
- **User Token**: Persisted to `localStorage` as `token`

## Type Safety

All contexts are fully typed with TypeScript interfaces:

- `User` - User profile data structure
- `CartItem` - Shopping cart item structure
- `WishlistItem` - Wishlist item structure

## Best Practices

1. **Always use hooks**: Use `useUser()`, `useCart()`, `useWishlist()` instead of raw `useContext()`
2. **Error handling**: All hooks throw errors if used outside their providers
3. **Loading states**: Check loading states before rendering user-dependent content
4. **Toast notifications**: Use react-toastify for user feedback on state changes

## Files Structure

```
src/context/
├── index.ts                 # Barrel export for all hooks
├── userContext.ts           # User context definition
├── userProvider.tsx         # User provider implementation
├── useUser.ts              # User hook
├── cartContext.ts          # Cart context definition
├── cartProvider.tsx        # Cart provider implementation
├── useCart.ts              # Cart hook
├── wishlistContext.ts      # Wishlist context definition
├── wishlistProvider.tsx    # Wishlist provider implementation
└── useWishlist.ts          # Wishlist hook
```

## Integration Points

### Components Using State:

- **Header**: Cart count, user greeting
- **ProductCard**: Add to cart, wishlist toggle
- **CartPage**: Full cart management
- **Login/Register**: Authentication
- **UserProfile**: Display user data

## Future Improvements

- [ ] Add order history state
- [ ] Implement product search/filter state
- [ ] Add notification/alerts state
- [ ] Implement theme/preferences state
- [ ] Add recently viewed products state
