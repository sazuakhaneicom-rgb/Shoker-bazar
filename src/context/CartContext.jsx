import { createContext, useContext, useReducer, useState } from 'react';

const CartContext = createContext();

const STORAGE_KEY = 'shokher-bazar-cart';

const loadCart = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
};

function cartReducer(state, action) {
  let newState;
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity = 1, selectedVariants = {} } = action.payload;
      const itemKey = `${product.id}-${JSON.stringify(selectedVariants)}`;
      const existing = state.find(item => item.itemKey === itemKey);

      if (existing) {
        newState = state.map(item =>
          item.itemKey === itemKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        let price = product.price;
        const labelParts = [];
        if (selectedVariants && product.variants) {
          for (const variant of product.variants) {
            const selected = selectedVariants[variant.type];
            if (selected) {
              const option = variant.options.find(o => o.value === selected);
              if (option?.price) price = option.price;
              labelParts.push(`${variant.label}: ${option?.label || selected}`);
            }
          }
        }

        newState = [...state, {
          itemKey,
          productId: product.id,
          name: product.name,
          nameEn: product.nameEn,
          image: product.images?.[0] || '',
          price,
          originalPrice: product.originalPrice,
          quantity,
          selectedVariants,
          variantText: labelParts.join(', '),
          slug: product.slug,
        }];
      }
      break;
    }
    case 'REMOVE_ITEM':
      newState = state.filter(item => item.itemKey !== action.payload);
      break;
    case 'UPDATE_QUANTITY':
      newState = state.map(item =>
        item.itemKey === action.payload.itemKey
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item
      );
      break;
    case 'CLEAR_CART':
      newState = [];
      break;
    default:
      return state;
  }
  saveCart(newState);
  return newState;
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen(prev => !prev);

  const addItem = (product, quantity = 1, selectedVariants = {}, openCartDrawer = false) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity, selectedVariants } });
    if (openCartDrawer) {
      setIsDrawerOpen(true);
    }
  };

  const removeItem = (itemKey) => {
    dispatch({ type: 'REMOVE_ITEM', payload: itemKey });
  };

  const updateQuantity = (itemKey, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemKey, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
