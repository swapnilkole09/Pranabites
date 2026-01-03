import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart);
    }, []);

    const handleRemove = (index) => {
        const newCart = cart.filter((_, i) => i !== index);
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    };

    const handleCheckout = () => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
            navigate("/login");
            return;
        }

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        let message = `🛒 *New Order - PRANABITES*\n\n👤 Name: ${user.name}\n📞 Phone: ${user.phone}\n📧 Email: ${user.email}\n\n`;

        cart.forEach((item, index) => {
            message += `📦 Item ${index + 1}: ${item.name}\n💰 Price: ${item.price}\n\n`;
        });

        message += "Please confirm availability.";

        const whatsappURL = `https://wa.me/919993069090?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank");

        // Clear cart after checkout
        setCart([]);
        localStorage.removeItem("cart");
    };

    return (
        <Container className="py-5">
            <h2 className="text-center fw-bold mb-5 text-success">Your Cart</h2>

            {cart.length === 0 ? (
                <p className="text-center text-muted">Your cart is empty.</p>
            ) : (
                <Row className="justify-content-center">
                    <Col md={8}>
                        <ListGroup variant="flush">
                            {cart.map((item, index) => (
                                <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <strong>{item.name}</strong> - <span className="text-muted">{item.price}</span>
                                    </div>
                                    <Button variant="danger" size="sm" onClick={() => handleRemove(index)}>
                                        Remove
                                    </Button>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>

                        <div className="text-center mt-4">
                            <Button variant="warning" size="lg" onClick={handleCheckout}>
                                Checkout ({cart.length} {cart.length === 1 ? "item" : "items"})
                            </Button>
                        </div>
                    </Col>
                </Row>
            )}
        </Container>
    );
};

export default Checkout;
