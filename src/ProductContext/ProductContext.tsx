import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import type { FullDetails, Products } from "../type/ProductsTypes";

const url = "https://dummyjson.com/products";

interface ContextType {
  products: Products[];
  removeProduct: (id: number) => void;
  addProduct: (product: Partial<Omit<Products, "id">>) => void;
  editProduct: (id: number, updatedProduct: Partial<Omit<Products, "id">>) => void;
  AddnewProduct: () => void;
  newProduct: boolean;
  CloseForm: () => void;
}

export const ProductContext = createContext<ContextType | undefined>(undefined);

interface ProviderProps {
  children: React.ReactNode;
}

const ProductProvider: React.FC<ProviderProps> = ({ children }) => {
  const [products, setProducts] = useState<Products[]>([]);
  const [newProduct, setnewProduct] = useState(false);

  function AddnewProduct() {
    setnewProduct(true);
  }

  function CloseForm() {
    setnewProduct(false);
  }

  useEffect(() => {
    axios
      .get<{ products: Products[] }>(url)
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const addProduct = (newProduct: Partial<Omit<Products, "id">>) => {
    const productWithId: Products = {
      id: Date.now(),
      title: newProduct.title || "",
      price: newProduct.price || 0,
      category: newProduct.category || "",
      discountPercentage: newProduct.discountPercentage,
      images: newProduct.images || ["https://via.placeholder.com/150"],
    };
    setProducts((prev) => [productWithId, ...prev]);
    CloseForm();
  };

  const removeProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const editProduct = (id: number, updatedProduct: Partial<Omit<Products, "id">>) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              title: updatedProduct.title ?? p.title,
              price: updatedProduct.price ?? p.price,
              category: updatedProduct.category ?? p.category,
              discountPercentage: updatedProduct.discountPercentage ?? p.discountPercentage,
              images: updatedProduct.images ?? p.images,
            }
          : p
      )
    );
    CloseForm();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        removeProduct,
        addProduct,
        editProduct,
        newProduct,
        AddnewProduct,
        CloseForm,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
