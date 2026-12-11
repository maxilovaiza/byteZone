const productos = [
  {
    id: "01",
    name: "ATK Blazing Sky X1 Pro",
    description:
      "Mouse gamer inalámbrico ultraliviano con sensor de alto rendimiento y polling rate de hasta 8000Hz.",
    price: 85000,
    stock: 12,
    img: "https://i.postimg.cc/526KQ722/6976742071735.webp",
    category: "nuevos",
  },
  {
    id: "02",
    name: "Lamzu Atlantis Mini Pro",
    description:
      "Mouse inalámbrico competitivo con diseño ergonómico, sensor de alta precisión y excelente rendimiento.",
    price: 125000,
    stock: 8,
    img: "https://i.postimg.cc/kXXqzmfj/product-Color-mini-white-png.avif",
    category: "ofertas",
  },
  {
    id: "03",
    name: "WLMouse Beast X",
    description:
      "Mouse gaming ultraliviano con estructura de magnesio, conectividad inalámbrica y sensor flagship.",
    price: 185000,
    stock: 5,
    img: "https://i.postimg.cc/YCT7vmMp/D-NQ-NP-2X-675166-MLA109993938266-042026-F.webp",
    category: "mas vendidos",
  },
  {
    id: "04",
    name: "Pulsar X2V2",
    description:
      "Mouse simétrico inalámbrico diseñado para gaming competitivo, con sensor de alta precisión.",
    price: 145000,
    stock: 10,
    img: "https://i.postimg.cc/BQ6fNCvv/X2-v2-Wireless-Mouse-Medium-Black-001-large-png.webp",
    category: "nuevos",
  },
  {
    id: "05",
    name: "Esptiger Tang Dao",
    description:
      "Mousepad premium de superficie equilibrada, ideal para movimientos precisos y controlados.",
    price: 65000,
    stock: 15,
    img: "https://i.postimg.cc/43pDnLWm/esp-tangdao-00-11116b93dc6de090ce17560425308441-1024-1024.webp",
    category: "mas vendidos",
  },
  {
    id: "06",
    name: "ATK F1 Ultimate",
    description:
      "Mouse inalámbrico ultraliviano para esports, con sensor de alto rendimiento y diseño compacto.",
    price: 110000,
    stock: 7,
    img: "https://i.postimg.cc/Kc0dKgDD/images.jpg",
    category: "ofertas",
  },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos);
    }, 2000);
  });
};
