
// import { Navbar, Nav, Container, Button } from "react-bootstrap";
// import { NavLink, Link } from "react-router-dom";
// import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

// const Header = () => {
//     return (
//         <Navbar bg="white" expand="lg" className="shadow-sm py-3">
//             <Container>
//                 {/* Logo */}
//                 <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-success">
//                     PRANABITES
//                     <div className="fs-6 fw-normal text-muted">Premium Dry Fruits</div>
//                 </Navbar.Brand>

//                 <Navbar.Toggle aria-controls="basic-navbar-nav" />
//                 <Navbar.Collapse id="basic-navbar-nav">
//                     <Nav className="mx-auto gap-4 fw-semibold">
//                         <Nav.Link as={NavLink} to="/" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Home</Nav.Link>
//                         <Nav.Link as={NavLink} to="/shop" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Shop</Nav.Link>
//                         <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>About</Nav.Link>
//                         <Nav.Link as={NavLink} to="/contact" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Contact</Nav.Link>
//                         <Nav.Link as={NavLink} to="/faq" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>FAQ</Nav.Link>
//                     </Nav>

//                     <div className="d-flex align-items-center gap-3">
//                         <FaSearch size={18} />
//                         <FaHeart size={18} />
//                         <FaShoppingCart size={18} />

//                         <Button as={Link} to="/login" variant="outline-success" size="sm">
//                             <FaUser className="me-1" /> Login
//                         </Button>
//                     </div>
//                 </Navbar.Collapse>
//             </Container>
//         </Navbar>
//     );
// };

// export default Header;



// import { useState, useEffect } from "react";
// import { Navbar, Nav, Container, Button } from "react-bootstrap";
// import { NavLink, Link, useNavigate } from "react-router-dom";
// import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

// const Header = () => {
//     const [user, setUser] = useState(null);
//     const navigate = useNavigate();

//     // Check if user is logged in
//     useEffect(() => {
//         const loggedUser = JSON.parse(localStorage.getItem("user"));
//         setUser(loggedUser);
//     }, []);

//     // Logout handler
//     const handleLogout = () => {
//         localStorage.removeItem("user");
//         setUser(null);
//         navigate("/login");
//     };

//     return (
//         <Navbar bg="white" expand="lg" className="shadow-sm py-3">
//             <Container>
//                 {/* Logo */}
//                 <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-success">
//                     PRANABITES
//                     <div className="fs-6 fw-normal text-muted">Premium Dry Fruits</div>
//                 </Navbar.Brand>

//                 {/* Mobile toggle */}
//                 <Navbar.Toggle aria-controls="basic-navbar-nav" />
//                 <Navbar.Collapse id="basic-navbar-nav">
//                     {/* Menu */}
//                     <Nav className="mx-auto gap-4 fw-semibold">
//                         <Nav.Link as={NavLink} to="/" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Home</Nav.Link>
//                         <Nav.Link as={NavLink} to="/shop" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Shop</Nav.Link>
//                         <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>About</Nav.Link>
//                         <Nav.Link as={NavLink} to="/contact" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Contact</Nav.Link>
//                         <Nav.Link as={NavLink} to="/faq" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>FAQ</Nav.Link>
//                     </Nav>

//                     {/* Icons + Login/Logout */}
//                     <div className="d-flex align-items-center gap-3">
//                         <FaSearch size={18} />
//                         <FaHeart size={18} />
//                         <FaShoppingCart size={18} />

//                         {user ? (
//                             <>
//                                 <span className="fw-semibold text-success">Hi, {user.name}</span>
//                                 <Button variant="outline-danger" size="sm" onClick={handleLogout}>
//                                     Logout
//                                 </Button>
//                             </>
//                         ) : (
//                             <Button as={Link} to="/login" variant="outline-success" size="sm">
//                                 <FaUser className="me-1" /> Login
//                             </Button>
//                         )}
//                     </div>
//                 </Navbar.Collapse>
//             </Container>
//         </Navbar>
//     );
// };

// export default Header;


// import { useState, useEffect } from "react";
// import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
// import { NavLink, Link, useNavigate } from "react-router-dom";
// import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

// const Header = () => {
//     const [user, setUser] = useState(null);
//     const [cartCount, setCartCount] = useState(0);
//     const navigate = useNavigate();

//     useEffect(() => {
//         // Check logged-in user
//         const loggedUser = JSON.parse(localStorage.getItem("user"));
//         setUser(loggedUser);

//         // Get cart count
//         const cart = JSON.parse(localStorage.getItem("cart")) || [];
//         setCartCount(cart.length);
//     }, []);

//     // Update cart count whenever storage changes (optional for real-time)
//     window.addEventListener("storage", () => {
//         const cart = JSON.parse(localStorage.getItem("cart")) || [];
//         setCartCount(cart.length);
//     });

//     const handleLogout = () => {
//         localStorage.removeItem("user");
//         setUser(null);
//         navigate("/login");
//     };

//     return (
//         <Navbar bg="white" expand="lg" className="shadow-sm py-3">
//             <Container>
//                 <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-success">
//                     PRANABITES
//                     <div className="fs-6 fw-normal text-muted">Premium Dry Fruits</div>
//                 </Navbar.Brand>

//                 <Navbar.Toggle aria-controls="basic-navbar-nav" />
//                 <Navbar.Collapse id="basic-navbar-nav">
//                     <Nav className="mx-auto gap-4 fw-semibold">
//                         <Nav.Link as={NavLink} to="/" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Home</Nav.Link>
//                         <Nav.Link as={NavLink} to="/shop" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Shop</Nav.Link>
//                         <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>About</Nav.Link>
//                         <Nav.Link as={NavLink} to="/contact" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Contact</Nav.Link>
//                         <Nav.Link as={NavLink} to="/faq" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>FAQ</Nav.Link>
//                     </Nav>

//                     <div className="d-flex align-items-center gap-3">
//                         <FaSearch size={18} />
//                         <FaHeart size={18} />

//                         {/* Shopping Cart Icon with Count */}
//                         <div style={{ position: "relative", cursor: "pointer" }} onClick={() => navigate("/cart")}>
//                             <FaShoppingCart size={18} />
//                             {cartCount > 0 && (
//                                 <Badge bg="danger" pill style={{ position: "absolute", top: -5, right: -10 }}>
//                                     {cartCount}
//                                 </Badge>
//                             )}
//                         </div>

//                         {user ? (
//                             <>
//                                 <span className="fw-semibold text-success">Hi, {user.name}</span>
//                                 <Button variant="outline-danger" size="sm" onClick={handleLogout}>Logout</Button>
//                             </>
//                         ) : (
//                             <Button as={Link} to="/login" variant="outline-success" size="sm">
//                                 <FaUser className="me-1" /> Login
//                             </Button>
//                         )}
//                     </div>
//                 </Navbar.Collapse>
//             </Container>
//         </Navbar>
//     );
// };

// export default Header;

import { useState, useEffect } from "react";
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import logo from "../../../public/Images/logo1.jpg";


const Header = () => {
    const [user, setUser] = useState(null);
    const [cartCount, setCartCount] = useState(0);
    const navigate = useNavigate();

    // Load user and cart count on mount
    useEffect(() => {
        const loggedUser = JSON.parse(localStorage.getItem("user"));
        setUser(loggedUser);

        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartCount(cart.length);

        // Listen for cart updates from other tabs/windows
        const handleStorageChange = () => {
            const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
            setCartCount(updatedCart.length);
        };

        window.addEventListener("storage", handleStorageChange);

        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    return (
        <Navbar bg="white" expand="lg" className="shadow-sm py-3">
            <Container>
                {/* Logo */}
                {/* <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-success">
                    PRANABITES
                    <div className="fs-6 fw-normal text-muted">Premium Dry Fruits</div>
                </Navbar.Brand> */}

                <Navbar.Brand
                    as={Link}
                    to="/"
                    className="d-flex align-items-center gap-2 fw-bold fs-3 text-success"
                >
                    <img
                        src={logo}
                        alt="PRANABITES Logo"
                        style={{ height: "45px", width: "auto" }}
                    />

                    <div className="lh-sm">
                        PRANABITES
                        <div className="fs-6 fw-normal text-muted">
                            Premium Dry Fruits
                        </div>
                    </div>
                </Navbar.Brand>


                {/* Mobile toggle */}
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="mx-auto gap-4 fw-semibold">
                        <Nav.Link as={NavLink} to="/" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Home</Nav.Link>
                        <Nav.Link as={NavLink} to="/shop" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Shop</Nav.Link>
                        <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>About</Nav.Link>
                        <Nav.Link as={NavLink} to="/contact" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>Contact</Nav.Link>
                        <Nav.Link as={NavLink} to="/faq" className={({ isActive }) => isActive ? "text-success fw-bold" : "text-dark"}>FAQ</Nav.Link>
                    </Nav>

                    {/* Icons + Cart + Login/Logout */}
                    <div className="d-flex align-items-center gap-3">


                        {/* Shopping Cart Icon */}
                        <div
                            style={{ position: "relative", cursor: "pointer" }}
                            onClick={() => navigate("/cart")}
                        >
                            <FaShoppingCart size={18} />
                            {cartCount > 0 && (
                                <Badge
                                    bg="danger"
                                    pill
                                    style={{ position: "absolute", top: -5, right: -10 }}
                                >
                                    {cartCount}
                                </Badge>
                            )}
                        </div>

                        {user ? (
                            <>
                                <span className="fw-semibold text-success">Hi, {user.name}</span>
                                <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <Button
                                as={Link}
                                to="/login"
                                variant="outline-success"
                                size="sm"
                            >
                                <FaUser className="me-1" /> Login
                            </Button>
                        )}
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
