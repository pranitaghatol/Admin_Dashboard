import React, { useState, useEffect } from "react";
import { api } from "../services/api";

const Products = () => {
  const [productData, setProductData] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProductData();
  }, []);

  const loadProductData = async () => {
    setLoading(true);

    try {
      const data = await api.getProducts();
      setProductData(data);
    } catch (error) {
      console.error("ProductData loading failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !productData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="p-6 bg-white rounded-xl border border-gray-200">
        <div>
          <p>Products data not available</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto">
        <table className="w-full cursor-pointer">
          <thead>
            <tr className="border-b border-gray-200 text-xs bg-indigo-900 text-white">
              <th className="px-5 py-3.5 text-left font-light uppercase tracking-wider">
                Product
              </th>
              <th className="px-5 py-3.5 text-left font-light uppercase tracking-wider">
                Category
              </th>
              <th className="px-5 py-3.5 text-left font-light uppercase tracking-wider">
                Price
              </th>
              <th className="px-5 py-3.5 text-left font-light uppercase tracking-wider">
                Stock
              </th>
              <th className="px-5 py-3.5 text-left font-light uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {productData.items.map((product) => (
              <tr
                key={product.id}
                className="border-b border-gray-100 hover:bg-indigo-50 transition-colors duration-200"
              >
                <td className="px-5 py-4 font-light text-sm text-left">
                  {product.name}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {product.category}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {product.price}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {product.stock}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {product.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Products;
