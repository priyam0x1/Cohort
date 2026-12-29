import React from "react";

const ProductCard = ({ product, del }) => {
  return (
    <div className="p-2 border-2 rounded flex flex-col gap-4">
      <div className="w-40">
        <img src={product.image} alt="Product Image"></img>
      </div>
      <div>
        <h2 className="font-semibold">
          Name : {product.title.substring(0, 20)}
        </h2>
        <p className="text-xs">Category : {product.category}</p>
        <p className="text-green-600 font-bold">Price : {product.price}</p>
      </div>
      <button
        onClick={() => del(product.id)}
        className="p-2 bg-red-500 rounded"
      >
        Delete
      </button>
    </div>
  );
};

export default ProductCard;
