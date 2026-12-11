function CartWidget({ cantidadCarrito }) {
  return (
    <button className="btn btn-outline-light position-relative ms-2">
      <i className="bi bi-cart3 fs-5"></i>

      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        {cantidadCarrito}
      </span>
    </button>
  );
}

export default CartWidget;
