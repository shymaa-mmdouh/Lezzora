
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import "../styles/NavbarApp.css"
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";


export default function NavbarApp() {
    const location = useLocation();
      const isHome = location.pathname === "/";

  const {isLoggedIn} = useSelector((store)=>store.authSlice)
  const dispatch = useDispatch()
  return (
    <Navbar expand="lg"  className={`lazzora-navbar ${isHome ? "home-navbar" : "default-navbar"}`} >
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-logo">
          <img src={logo} alt="Lazzora" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="lazzora-navbar" />

        <Navbar.Collapse id="lazzora-navbar">
          
          <Nav className="navbar-links">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/recipes">Recipes</Nav.Link>
            <Nav.Link as={Link} to="/favorite">Favorite</Nav.Link>
          </Nav>
          
            {isLoggedIn ? 
             (
               <div className="navbar-buttons">
            <Button className="logout-btn"
            onClick={()=>dispatch(logout())}>
              Logout
            </Button>

          
          </div>
            )
          
          :(
           <div className="navbar-buttons">
            <Button as={Link} to="/login" className="login-btn">
              Login
            </Button>

            <Button as={Link} to="/register" className="register-btn">
              Register
            </Button>
          </div>
            ) 
           }
      
          

        
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
