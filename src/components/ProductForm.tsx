import React, { useEffect, useState } from "react";
import Input from "./Input";
import Button from "../Button";
import useProduct from "../Hooks/useProduct";
import { FaXmark } from "react-icons/fa6";

interface FormType {
  className?: string;
  closeForm?: () => void;
  editingProduct?: {
    id: number;
    title: string;
    price: number;
    category: string;
    discountPercentage?: number;
    images: string[];
  }; // optional product to edit
}

const ProductForm: React.FC<FormType> = ({ className, closeForm, editingProduct }) => {
  const { addProduct, editProduct } = useProduct();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState("");
  const [discount, setDiscount] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // ✅ pre-fill form if editingProduct exists
  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title);
      setPrice(editingProduct.price);
      setCategory(editingProduct.category);
      setDiscount(editingProduct.discountPercentage ?? 0);
      setImageUrl(editingProduct.images?.[0] ?? "");
      setEditingId(editingProduct.id);
    }
  }, [editingProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      title,
      price,
      category,
      discountPercentage: discount,
      images: [imageUrl || "https://via.placeholder.com/150"],
    };

    if (editingId) {
      editProduct(editingId, payload); // update existing product
    } else {
      addProduct(payload); // create new product
    }

    // reset form
    setTitle("");
    setPrice(0);
    setDiscount(0);
    setCategory("");
    setImageUrl("");
    setEditingId(null);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className={`border-1 border-gray-400 shadow shadow-gray-400 grid gap-3 px-3 py-3 ${className}`}
      >
        <div className="bg-gray-200 p-2 w-10 h-10 rounded-full flex items-center justify-center">
          <FaXmark className="text-xl" onClick={closeForm} />
        </div>

        <div className="inputsDiv flex flex-col gap-3">
          <label>Product Title</label>
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl outline-0 bg-white border-1 border-gray-400 shadow shadow-gray-400 w-full"
          />

          <label>Price</label>
          <Input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="rounded-xl outline-0 bg-white border-1 border-gray-400 shadow shadow-gray-400 w-full"
          />

          <label>Discount</label>
          <Input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value))}
            className="rounded-xl outline-0 bg-white border-1 border-gray-400 shadow shadow-gray-400 w-full"
          />

          <label>Category</label>
          <Input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl outline-0 bg-white border-1 border-gray-400 shadow shadow-gray-400 w-full"
          />

          <label>Image</label>
          <Input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="rounded-xl outline-0 bg-white border-1 border-gray-400 shadow shadow-gray-400 w-full"
          />
        </div>

        <Button
          label={editingId ? "Update Product" : "Add Product"} // dynamic label
          type="submit"
          className="bg-green-500 px-3 py-2 rounded-xl text-white"
        />
      </form>
    </div>
  );
};

export default ProductForm;
