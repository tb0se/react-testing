import axios from "axios";
import { useQuery } from "react-query";
import { Category } from "../entities";

function CategoryList() {

  const {isLoading, error, data: categories} = useQuery<Category[], Error>({
    queryKey: ['categories'],
    queryFn: () => axios.get<Category[]>("/categories").then((res) => res.data)
  })

  // const dispatch = useAppDispatch();
  // const categories = useAppSelector((state) => state.category.list);
  // const loading = useAppSelector((state) => state.category.loading);
  // const error = useAppSelector((state) => state.category.error);

  // useEffect(() => {
  //   dispatch(fetchCategories());
  // }, [dispatch]);

  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h2>Category List</h2>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <ul>
          {categories!.map((category) => (
            <li key={category.id}>{category.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CategoryList;
