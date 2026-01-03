// import { useState } from "react";
// import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

// const AuthForm = () => {
//     const [isLogin, setIsLogin] = useState(true);

//     return (
//         <Container className="d-flex justify-content-center align-items-center min-vh-100">
//             <Card className="shadow-lg p-4" style={{ maxWidth: "900px", width: "100%" }}>
//                 <Row>
//                     {/* LEFT IMAGE SECTION */}
//                     <Col md={5} className="d-none d-md-flex flex-column justify-content-center text-white auth-bg">
//                         <h3>{isLogin ? "New here?" : "One of us?"}</h3>
//                         <p className="mt-2">
//                             {isLogin
//                                 ? "Sign up and explore premium dry fruits."
//                                 : "Login and continue shopping healthy foods."}
//                         </p>
//                         <Button
//                             variant="outline-light"
//                             className="mt-3"
//                             onClick={() => setIsLogin(!isLogin)}
//                         >
//                             {isLogin ? "Sign Up" : "Sign In"}
//                         </Button>
//                     </Col>

//                     {/* FORM SECTION */}
//                     <Col md={7}>
//                         <h3 className="text-center mb-4">
//                             {isLogin ? "Welcome Back 🍂" : "Create Account 🌰"}
//                         </h3>

//                         <Form>
//                             {!isLogin && (
//                                 <Form.Group className="mb-3">
//                                     <Form.Label>Name</Form.Label>
//                                     <Form.Control type="text" placeholder="Enter name" />
//                                 </Form.Group>
//                             )}

//                             <Form.Group className="mb-3">
//                                 <Form.Label>Email</Form.Label>
//                                 <Form.Control type="email" placeholder="Enter email" />
//                             </Form.Group>

//                             <Form.Group className="mb-3">
//                                 <Form.Label>Password</Form.Label>
//                                 <Form.Control type="password" placeholder="Enter password" />
//                             </Form.Group>

//                             {isLogin && (
//                                 <div className="text-end mb-3">
//                                     <small className="text-muted">Forgot password?</small>
//                                 </div>
//                             )}

//                             <Button variant="success" className="w-100">
//                                 {isLogin ? "Login" : "Register"}
//                             </Button>

//                             <div className="text-center mt-3">
//                                 <small>
//                                     {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
//                                     <span
//                                         className="text-success fw-semibold"
//                                         style={{ cursor: "pointer" }}
//                                         onClick={() => setIsLogin(!isLogin)}
//                                     >
//                                         {isLogin ? "Sign Up" : "Sign In"}
//                                     </span>
//                                 </small>
//                             </div>
//                         </Form>
//                     </Col>
//                 </Row>
//             </Card>
//         </Container>
//     );
// };

// export default AuthForm;



import { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [userData, setUserData] = useState({ name: "", email: "", phone: "", password: "" });
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isLogin) {
            // Login
            const storedUser = JSON.parse(localStorage.getItem("user"));
            if (storedUser && storedUser.email === userData.email && storedUser.password === userData.password) {
                navigate("/shop");
            } else {
                alert("User not found! Please register.");
                setIsLogin(false);
            }
        } else {
            // Register
            localStorage.setItem("user", JSON.stringify(userData));
            alert("Registered successfully! Please login.");
            setIsLogin(true);
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
            <Card className="shadow-lg p-4" style={{ maxWidth: "900px", width: "100%" }}>
                <Row>
                    {/* LEFT IMAGE SECTION */}
                    <Col md={5} className="d-none d-md-flex flex-column justify-content-center text-white auth-bg p-4">
                        <h3>{isLogin ? "New here?" : "One of us?"}</h3>
                        <p className="mt-2">
                            {isLogin
                                ? "Sign up and explore premium dry fruits."
                                : "Login and continue shopping healthy foods."}
                        </p>
                        <Button
                            variant="outline-light"
                            className="mt-3"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? "Sign Up" : "Sign In"}
                        </Button>
                    </Col>

                    {/* FORM SECTION */}
                    <Col md={7} className="p-4">
                        <h3 className="text-center mb-4">{isLogin ? "Welcome Back 🍂" : "Create Account 🌰"}</h3>

                        <Form onSubmit={handleSubmit}>
                            {!isLogin && (
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter name"
                                        required
                                        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                                    />
                                </Form.Group>
                            )}

                            {!isLogin && (
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter phone number"
                                        required
                                        onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                                    />
                                </Form.Group>
                            )}

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter email"
                                    required
                                    onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Enter password"
                                    required
                                    onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                                />
                            </Form.Group>

                            {isLogin && (
                                <div className="text-end mb-3">
                                    <small className="text-muted">Forgot password?</small>
                                </div>
                            )}

                            <Button variant="success" className="w-100 mb-2" type="submit">
                                {isLogin ? "Login" : "Register"}
                            </Button>

                            <div className="text-center mt-2">
                                <small>
                                    {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
                                    <span
                                        className="text-success fw-semibold"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => setIsLogin(!isLogin)}
                                    >
                                        {isLogin ? "Sign Up" : "Sign In"}
                                    </span>
                                </small>
                            </div>
                        </Form>
                    </Col>
                </Row>
            </Card>
        </Container>
    );
};

export default AuthForm;
