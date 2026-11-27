import "./App.css";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
function App() {
  return (
    <>
      <Navbar />
      <ItemListContainer
        titulo="¡Bienvenido a nuestra tienda!"
        mensaje="Descubrí todos nuestros productos y encontrá lo que estás buscando. Disfrutá de una experiencia de compra fácil, rápida y segura."
      />
    </>
  );
}

export default App;
