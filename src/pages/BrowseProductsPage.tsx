import axios from "axios";
import { useState } from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { useQuery } from "react-query";
import CategorySelect from "../components/CategorySelect";
import ProductTable from "../components/ProductTable";
import { Category, Product } from "../entities";

function BrowseProducts() {
  const categoriesQuery  = useQuery<Category[], Error>({
    queryKey: ['categories'],
    queryFn: async () => axios.get<Category[]>("/categories").then(res => res.data),
  });

  const productsQuery  = useQuery<Product[], Error>({
    queryKey: ['products'],
    queryFn: async () => axios.get<Product[]>("/products").then(res => res.data),
  });

  const [selectedCategoryId, setSelectedCategoryId] = useState<
    number | undefined
  >();

  return (
    <div>
      <h1>Products</h1>
      <div className="max-w-xs">
        <CategorySelect 
          isLoading={categoriesQuery.isLoading} 
          error={categoriesQuery.error} 
          data={categoriesQuery.data}
          onValueChange={(categoryId) =>
          setSelectedCategoryId(parseInt(categoryId))}
        />
      </div>
      <ProductTable 
        data={productsQuery.data} 
        error={productsQuery.error} 
        isLoading={productsQuery.isLoading}
        selectedCategoryId={selectedCategoryId}
      />
    </div>
  );
}

export default BrowseProducts;
