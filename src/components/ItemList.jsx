import Item from "./Item";

const ItemList = ({ items }) => {
  return (
    <div className="d-flex justify-content-around align-items-center flex-wrap">
      {items.map((item) => (
        <Item key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ItemList;
