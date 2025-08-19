import { Link } from "react-router-dom";
import Button from "../Button";
import type { Products } from "../type/ProductsTypes";

interface ProductCardProps extends Products {
  onDelete: () => void;
  onEdit: (product: Products) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  category,
  discountPercentage,
  images,
  onDelete,
  onEdit, // ✅ added
}) => {
  return (
    <div className="flex flex-col gap-2 shadow-sm shadow-gray-400/50 rounded p-3">
      {/* Wrap clickable content in Link */}
      <Link to={`/products/${id}`} className="block hover:opacity-90">
        <div className="img w-full">
          <img
            src={images[0]}
            alt={title}
            className="w-full object-cover mb-2"
          />
        </div>
        <div className="productDetails">
          <h3 className="font-bold">{title}</h3>
          <p>Category: {category}</p>
          <p>Price: ${price}</p>
          {discountPercentage && (
            <p className="text-green-600">-{discountPercentage}% off</p>
          )}
        </div>
      </Link>

      {/* Action buttons (not wrapped in Link) */}
      <div className="buttons flex gap-2">
        <Button
          label={"Edit"}
          type={"button"}
          className={"rounded-md bg-green-600 text-white px-3"}
          onClick={() =>
            onEdit({
              id,
              title,
              price,
              category,
              discountPercentage,
              images,
            })
          } // ✅ call onEdit with current product
        />
        <Button
          label={"Remove"}
          type={"button"}
          className={"rounded-md bg-red-600 text-white px-3"}
          onClick={() => onDelete()}
        />
      </div>
    </div>
  );
};

export default ProductCard;
