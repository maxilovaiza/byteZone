function ItemListContainer({ titulo, mensaje }) {
  return (
    <section className="container my-5">
      <h1 className="text-center mb-4">{titulo}</h1>
      <p className="text-center">{mensaje}</p>
    </section>
  );
}

export default ItemListContainer;
