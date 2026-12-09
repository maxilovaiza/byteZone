import {
  Navbar,
  Nav,
  Container,
  Form,
  Button,
  Badge,
  NavDropdown,
  InputGroup,
} from "react-bootstrap";

import { BsCart3, BsSearch, BsPerson, BsHouse } from "react-icons/bs";

import logo from "../../assets/bytezone-logo-original.png";
import "./Navbar.css";

function NavbarByteZone({ cartCount = 5 }) {
  return (
    <Navbar expand="lg" className="navbar-bytezone" variant="dark">
      <Container className="navbar-container">
        <div className="navbar-top">
          <Navbar.Brand href="/" className="navbar-brand">
            <img src={logo} alt="ByteZone" className="logo" />
          </Navbar.Brand>

          <Form className="search-box">
            <InputGroup>
              <Form.Control
                type="search"
                placeholder="Buscar productos..."
                aria-label="Buscar productos"
              />

              <Button className="search-btn" aria-label="Buscar">
                <BsSearch />
              </Button>
            </InputGroup>
          </Form>

          <div className="navbar-actions">
            <Button
              className="cart-btn"
              aria-label={`Carrito, ${cartCount} productos`}
            >
              <BsCart3 size={23} />

              <Badge className="cart-count-badge">{cartCount}</Badge>
            </Button>
          </div>

          <Navbar.Toggle aria-controls="navbar-categories" />
        </div>

        <Navbar.Collapse id="navbar-categories">
          <Nav className="categories-nav">
            <Nav.Link href="/">Inicio</Nav.Link>

            <NavDropdown title="Teclados" id="dropdown-teclados">
              <NavDropdown.Item href="/teclados/atk">ATK</NavDropdown.Item>

              <NavDropdown.Item href="/teclados/irok">IROK</NavDropdown.Item>

              <NavDropdown.Item href="/teclados/gravastar">
                GRAVASTAR
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item href="/teclados">
                Ver todos los teclados
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Mouse" id="dropdown-mouse">
              <NavDropdown.Item href="/mouse/atk">ATK</NavDropdown.Item>

              <NavDropdown.Item href="/mouse/lamzu">LAMZU</NavDropdown.Item>

              <NavDropdown.Item href="/mouse/wlmouse">WLMOUSE</NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item href="/mouse">
                Ver todos los mouse
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Mousepads" id="dropdown-mousepads">
              <NavDropdown.Item href="/mousepads/atk">ATK</NavDropdown.Item>

              <NavDropdown.Item href="/mousepads/pulsar">
                PULSAR
              </NavDropdown.Item>

              <NavDropdown.Item href="/mousepads/esptiger">
                ESP TIGER
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item href="/mousepads">
                Ver todos los mousepads
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="/auriculares">Auriculares</Nav.Link>

            <Nav.Link href="/ofertas">Ofertas</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarByteZone;
