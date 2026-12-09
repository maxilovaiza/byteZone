import "./App.css";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer.jsx";
import NavbarMain from "./components/Navbar/Navbar.jsx";
function App() {
  return (
    <>
      <NavbarMain />
      <ItemListContainer
        titulo="¡Bienvenido a nuestra tienda!"
        greeting="Descubrí todos nuestros productos y encontrá lo que estás buscando. Disfrutá de una experiencia de compra fácil, rápida y segura."
      />
    </>
  );
}

export default App;
