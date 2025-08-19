import { useState } from "react";
import Button from "../Button";
import useProduct from "../Hooks/useProduct";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import ProductForm from "./ProductForm";

const ProductsPage = () => {
  const { products, newProduct, AddnewProduct, removeProduct, CloseForm } = useProduct();
  const [searchKey, setSearchKey] = useState<string>("");
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Filter products by title (case-insensitive)
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchKey.toLowerCase())
  );

  const handleEdit = (product: any) => {
    setEditingProduct(product); // set the product to edit
    AddnewProduct(); // open the form modal
  };

  return (
    <div className={`py-10`}>
      {/* Form Modal */}
      {newProduct && (
        <div className="fixed inset-0 z-10 w-full min-h-full bg-blue-600/40 backdrop-blur-sm flex items-center justify-center">
          <ProductForm
            className={"bg-white rounded-lg p-6 shadow-lg w-[500px]"}
            closeForm={() => {
              CloseForm();
              setEditingProduct(null); // reset editing product
            }}
            editingProduct={editingProduct} // pass product to form if editing
          />
        </div>
      )}

      {/* Search and Add Button */}
      <div className="flex justify-end gap-2">
        <SearchBar searchKey={searchKey} onSearchChange={setSearchKey} />
        <Button
          label="Add new Product"
          type="submit"
          className="bg-green-600 py-1 px-3 w-fit text-white font-semibold rounded-md"
          onClick={AddnewProduct}
        />
      </div>

      {/* Products Grid */}
      <div className="grid min-sm:grid-cols-4 gap-3 pt-4">
        {filteredProducts.map((item, index) => (
          <ProductCard
            key={index}
            id={item.id}
            title={item.title}
            price={item.price}
            category={item.category}
            discountPercentage={item.discountPercentage}
            images={item.images}
            onDelete={() => removeProduct(item.id)}
            onEdit={handleEdit} // ✅ pass edit handler
          />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
