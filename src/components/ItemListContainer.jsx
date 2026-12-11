import ItemList from "./ItemList";
import { useState, useEffect } from "react";
import { getProducts } from "../mock/AsyncMock";
const ItemListContainer = ({ greeting }) => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const products = await getProducts();
        setItems(products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>{greeting}</h1>
      <ItemList items={items} />
    </div>
  );
};

export default ItemListContainer;
