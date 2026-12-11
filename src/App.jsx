import "./App.css";
import NavbarByteZone from "./components/Navbar";
import ItemListContainer from "./components/ItemListContainer";
function App() {
  return (
    <>
      <NavbarByteZone />
      <ItemListContainer greeting="¡Bienvenido a nuestra tienda!" />
    </>
  );
}

export default App;
