import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { adminLocalStorageKey, adminSeedData } from "../data/adminSeedData";

const AdminDataContext = createContext(null);

const readStoredState = () => {
  if (typeof window === "undefined") {
    return adminSeedData;
  }

  try {
    const storedValue = window.localStorage.getItem(adminLocalStorageKey);
    return storedValue ? { ...adminSeedData, ...JSON.parse(storedValue) } : adminSeedData;
  } catch {
    return adminSeedData;
  }
};

const writeStoredState = (state) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(adminLocalStorageKey, JSON.stringify(state));
};

const toId = () => `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const upsertById = (items, item) => {
  const index = items.findIndex((currentItem) => String(currentItem.id) === String(item.id));

  if (index === -1) {
    return [item, ...items];
  }

  const clone = [...items];
  clone[index] = item;
  return clone;
};

export const AdminDataProvider = ({ children }) => {
  const [state, setState] = useState(readStoredState);

  useEffect(() => {
    writeStoredState(state);
  }, [state]);

  const updateCollection = (collectionKey, updater) => {
    setState((current) => ({
      ...current,
      [collectionKey]: typeof updater === "function" ? updater(current[collectionKey]) : updater,
    }));
  };

  const createItem = (collectionKey, item) => {
    const nextItem = { id: item.id ?? toId(), ...item };
    updateCollection(collectionKey, (items) => [nextItem, ...items]);
    return nextItem;
  };

  const updateItem = (collectionKey, item) => {
    updateCollection(collectionKey, (items) => upsertById(items, item));
    return item;
  };

  const deleteItem = (collectionKey, id) => {
    updateCollection(collectionKey, (items) => items.filter((item) => String(item.id) !== String(id)));
  };

  const bulkDelete = (collectionKey, ids) => {
    const idSet = new Set(ids.map((id) => String(id)));
    updateCollection(collectionKey, (items) => items.filter((item) => !idSet.has(String(item.id))));
  };

  const bulkUpdate = (collectionKey, ids, patch) => {
    const idSet = new Set(ids.map((id) => String(id)));
    updateCollection(collectionKey, (items) =>
      items.map((item) => (idSet.has(String(item.id)) ? { ...item, ...patch } : item)),
    );
  };

  const duplicateProduct = (productId) => {
    const sourceProduct = state.products.find((item) => String(item.id) === String(productId));

    if (!sourceProduct) {
      return null;
    }

    const duplicatedProduct = {
      ...sourceProduct,
      id: toId(),
      name: `${sourceProduct.name} Copy`,
      sku: `${sourceProduct.sku}-COPY`,
      slug: `${sourceProduct.slug}-copy`,
      status: "Draft",
    };

    setState((current) => ({
      ...current,
      products: [duplicatedProduct, ...current.products],
    }));

    return duplicatedProduct;
  };

  const setSettings = (section, values) => {
    setState((current) => ({
      ...current,
      settings: {
        ...current.settings,
        [section]: {
          ...current.settings[section],
          ...values,
        },
      },
    }));
  };

  const markNotificationRead = (id) => {
    updateCollection("notifications", (items) =>
      items.map((item) => (String(item.id) === String(id) ? { ...item, read: true } : item)),
    );
  };

  const metrics = useMemo(() => {
    const { dashboard, products, orders, customers, coupons, reviews } = state;
    const lowStockProducts = products.filter((product) => Number(product.stock) <= 30);
    const outOfStock = products.filter((product) => Number(product.stock) <= 0);

    return {
      ...dashboard,
      products: products.length,
      orders: orders.length,
      customers: customers.length,
      coupons: coupons.length,
      reviews: reviews.length,
      lowStockProducts: lowStockProducts.length,
      outOfStock: outOfStock.length,
      recentOrders: [...orders].slice(0, 5),
      recentCustomers: [...customers].slice(0, 5),
      topProducts: [...products].sort((left, right) => Number(right.reviews || 0) - Number(left.reviews || 0)).slice(0, 5),
      bestCategories: [...state.dashboard.salesByCategory].sort((left, right) => right.value - left.value).slice(0, 5),
    };
  }, [state]);

  const value = useMemo(
    () => ({
      ...state,
      metrics,
      createItem,
      updateItem,
      deleteItem,
      bulkDelete,
      bulkUpdate,
      duplicateProduct,
      setSettings,
      markNotificationRead,
    }),
    [bulkDelete, bulkUpdate, createItem, deleteItem, duplicateProduct, markNotificationRead, metrics, state],
  );

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>;
};

export const useAdminData = () => {
  const context = useContext(AdminDataContext);

  if (!context) {
    throw new Error("useAdminData must be used inside AdminDataProvider.");
  }

  return context;
};
