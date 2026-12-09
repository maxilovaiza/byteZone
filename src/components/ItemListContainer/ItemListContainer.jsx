import { useState, useEffect } from "react";
import CardItem from "../Card/CardItem";

export const fetchProductData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.2;

      if (success) {
        resolve([
          {
            id: 1,
            name: "ATK RS7 V2",
            brand: "ATK",
            category: "Teclados Gaming",
            description: "Teclado magnético Hall Effect 75%",
            price: 189999,
            oldPrice: 219999,
            discount: 14,
            image: "/images/teclados/atk-rs7-v2.jpg",
            stock: 10,
          },
          {
            id: 2,
            name: "ATK RS8 Air",
            brand: "ATK",
            category: "Teclados Gaming",
            description: "Teclado Hall Effect con conexión USB",
            price: 149999,
            oldPrice: null,
            discount: null,
            image: "/images/teclados/atk-rs8-air.png",
            stock: 8,
          },
          {
            id: 3,
            name: "WLmouse Beast X Pro",
            brand: "WLmouse",
            category: "Mouse Gaming",
            description: "Mouse inalámbrico ultraligero de magnesio",
            price: 299999,
            oldPrice: 329999,
            discount: 9,
            image: "/images/wlmouse-beast-x-pro.png",
            stock: 5,
          },
          {
            id: 4,
            name: "WLmouse Beast X Mini Pro",
            brand: "WLmouse",
            category: "Mouse Gaming",
            description: "Mouse gaming inalámbrico formato mini",
            price: 259999,
            oldPrice: null,
            discount: null,
            image: "/images/wlmouse-beast-x-mini-pro.png",
            stock: 7,
          },
          {
            id: 5,
            name: "WLmouse Beast X Max",
            brand: "WLmouse",
            category: "Mouse Gaming",
            description: "Mouse inalámbrico gaming de magnesio",
            price: 289999,
            oldPrice: null,
            discount: null,
            image: "/images/wlmouse-beast-x-max.png",
            stock: 4,
          },
          {
            id: 6,
            name: "VXE Dragonfly R1",
            brand: "VXE",
            category: "Mouse Gaming",
            description: "Mouse inalámbrico para gaming",
            price: 69999,
            oldPrice: 84999,
            discount: 18,
            image: "/images/vxe-dragonfly-r1.png",
            stock: 12,
          },
        ]);
      } else {
        reject(new Error("Error al conectar con el servidor de productos"));
      }
    }, 1500);
  });
};

function ItemListContainer({ titulo, greeting }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        setProduct(await fetchProductData());
      } catch (err) {
        setError("No pudimos obtener la información");
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  if (loading) {
    return <p className="text-center">Cargando productos...</p>;
  }

  if (error) {
    return <p className="text-center text-danger">Error: {error}</p>;
  }
  return (
    <section className="container my-5">
      <div className="row">
        {product.map((product) => (
          <div key={product.id} className="col-md-4 mb-4">
            <CardItem product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ItemListContainer;
