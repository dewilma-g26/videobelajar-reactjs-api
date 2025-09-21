import { useState, useEffect } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../services/productsApi";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const add = async (p) => {
    const newP = await addProduct(p);
    setProducts((prev) => [newP, ...prev]);
  };

  const edit = async (id, data) => {
    const updated = await updateProduct(id, data);
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const remove = async (id) => {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  return { products, loading, add, edit, remove };
}