import { useParams } from "react-router-dom";
import useProduct from "../Hooks/useProduct";
import Button from "../Button";
import { BsFillChatQuoteFill } from "react-icons/bs";
import { FaQuoteLeft } from "react-icons/fa";
import { useState } from "react";

const ProductDetail = () => {
  const [qty, setQty] = useState(1);
  const { id } = useParams<{ id: string }>();
  const { products } = useProduct();

  const product = products.find((item) => item.id === Number(id));
  function addQty(){
    setQty(qty + 1)
  }

  if (!product) {
    return <p className="p-5">Product not found</p>;
  }

  return (
    <div className="flex flex-col gap-3 justify-center py-5">
      <div className="flex max-sm:flex-col gap-5">
        <div className="images flex-1 flex gap-2 items-center max-sm:flex-col-reverse">
          <div className="listImgs flex-1/6 flex flex-col max-sm:flex-row gap-2 w-full">
            {product.images.length > 1 &&
              product.images
                .map((item, index) => (
                  <div className="w-30 h-30 bg-black/5" key={index}>
                    <img src={item} alt="" />
                  </div>
                ))
                .slice(0, 3)}
          </div>
          <div className="img w-full flex-5/6 flex justify-center items-center bg-black/5 h-full">
            <img src={product.images[0]} alt="" className="w-80 h-80" />
          </div>
        </div>
        <div className="product-info flex-1 flex flex-col gap-3">
          <h1 className="title font-bold text-xl">{product.title}</h1>
          <h1 className="title text-blue-900">{product.tags}</h1>
          <p>{product.description}</p>
          <p className="font-semibold">Ratings: {product.rating}</p>
          <p className="font-semibold">
            price: {product.price} Discount:{" "}
            <span className="text-gray-500">{product.discountPercentage}%</span>
          </p>
          <p className="font-semibold">weight: {product.weight}</p>
          <p>
            <span className="font-semibold">size:</span>
            <span>Width: {product.dimensions.width}</span>
            <span>height: {product.dimensions.height}</span>
            <span>depth: {product.dimensions.depth}</span>
          </p>

          <div className="addBtns">
            <Button
              label="-"
              className="border-gray-400 rounded px-3 text-xl"
              onClick={() => setQty((prev) => prev - 1)}
            />
            <span className="text-xl font-bold">{qty}</span>
            <Button
              label="+"
              className="border-gray-400 rounded px-3 text-xl"
            //   onClick={addQty}
            />
          </div>
          <Button
            label="Add to Cart"
            className="bg-blue-700 rounded-md px-3 py-1 text-white font-semibold"
          />
        </div>
      </div>
      <div className="grid gap-4">
        <h1 className="font-bold text-2xl text-center">Reviews</h1>
        <div className="reviews flex max-sm:flex-col gap-2">
          {product.reviews.map((item, index) => (
            <div
              className="card flex-1 border border-gray-400/50 rounded shadow-sm shadow-gray-400 px-3 py-2"
              key={index}
            >
              <div className="starsRev"></div>
              <p className="comment flex gap-1">
                <FaQuoteLeft />
                {item.comment}
              </p>
              <p className="date">{item.date}</p>
              <p className="reviewerName">{item.reviewerName}</p>
              <a href="" className="reviewerEmail">
                {item.reviewerEmail}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
