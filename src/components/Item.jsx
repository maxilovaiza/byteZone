import { Card, Button } from "react-bootstrap";
import { BsCartPlus } from "react-icons/bs";
import "./Item.css";

const Item = ({ item }) => {
  return (
    <Card className="product-card">
      <div className="product-image-container">
        <Card.Img
          variant="top"
          src={item.img}
          className="product-image"
          alt={item.name}
          onError={(event) => {
            event.currentTarget.src = "/images/teclados/atk-rs7-v2.jpg";
          }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <span className="product-category">{item.category}</span>

        <Card.Title className="product-title">{item.name}</Card.Title>
        <Card.Body className="product-description">
          {item.description}
        </Card.Body>
        <div className="product-prices">
          <span className="current-price">
            ${item.price.toLocaleString("es-AR")}
          </span>
        </div>

        <Button className="add-cart-button mt-auto" onClick={() => {}}>
          <BsCartPlus />
          Agregar al carrito
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Item;
