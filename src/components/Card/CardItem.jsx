import { Card, Button, Badge } from "react-bootstrap";
import { BsCartPlus, BsHeart, BsStarFill } from "react-icons/bs";

import "./CardItem.css";

function CardItem({ product }) {
  return (
    <Card className="product-card h-100">
      <div className="product-image-container">
        <Card.Img
          variant="top"
          src={product.image}
          className="product-image"
          alt={product.name}
          onError={(event) => {
            event.currentTarget.src =
              "/images/teclados/atk-rs7-v2.jpg";
          }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <span className="product-category">{product.category}</span>

        <Card.Title className="product-title">{product.name}</Card.Title>

        <div className="product-rating">
          <BsStarFill />
          <span>{product.rating}</span>
          <small>({product.reviews} opiniones)</small>
        </div>

        <div className="product-prices">
          <span className="current-price">
            ${product.price.toLocaleString("es-AR")}
          </span>
        </div>

        <Button className="add-cart-button mt-auto" onClick={() => {}}>
          <BsCartPlus />
          Agregar al carrito
        </Button>
      </Card.Body>
    </Card>
  );
}

export default CardItem;
