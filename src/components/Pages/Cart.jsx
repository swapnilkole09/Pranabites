import React, { useState, useEffect } from "react";
import { Container, Table, Button, Form, Row, Col, Card } from "react-bootstrap";

const Cart = () => {
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState({
        fullAddress: "",
        city: "",
        pincode: "",
    });

    useEffect(() => {
        try {
            const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

            const safeCart = savedCart.map((item) => ({
                ...item,
                price: item?.price || "₹0",
                quantity: item?.quantity ? Number(item.quantity) : 1,
            }));

            setCart(safeCart);
            localStorage.setItem("cart", JSON.stringify(safeCart));
        } catch (err) {
            console.error("Cart error:", err);
            setCart([]);
            localStorage.removeItem("cart");
        }
    }, []);

    const saveCart = (newCart) => {
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    };

    const updateQuantity = (index, type) => {
        const newCart = [...cart];
        if (!newCart[index]) return;

        if (type === "inc") newCart[index].quantity += 1;
        if (type === "dec" && newCart[index].quantity > 1)
            newCart[index].quantity -= 1;

        saveCart(newCart);
    };

    const removeItem = (index) => {
        const newCart = cart.filter((_, i) => i !== index);
        saveCart(newCart);
    };

    const getTotalPrice = () =>
        cart.reduce((total, item) => {
            const price = parseInt(
                String(item.price).replace("₹", "") || "0"
            );
            return total + price * item.quantity;
        }, 0);

    const handleCheckout = () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("Please login first");
            return;
        }

        if (!address.fullAddress || !address.city || !address.pincode) {
            alert("Please fill delivery address");
            return;
        }

        let message = `🛒 *New Order - PRANABITES*\n\n`;
        message += `👤 Name: ${user.name || "N/A"}\n`;
        message += `📞 Phone: ${user.phone || "N/A"}\n`;
        message += `📧 Email: ${user.email || "N/A"}\n\n`;
        message += `📍 Address:\n${address.fullAddress}, ${address.city} - ${address.pincode}\n\n`;

        cart.forEach((item, i) => {
            message += `📦 ${i + 1}. ${item.name || "Product"}\n`;
            message += `Qty: ${item.quantity}\n`;
            message += `Price: ${item.price}\n\n`;
        });

        message += `💰 Total: ₹${getTotalPrice()}`;

        window.open(
            `https://wa.me/919993069090?text=${encodeURIComponent(message)}`,
            "_blank"
        );

        saveCart([]);
    };

    return (
        <Container className="py-5">
            <h2 className="text-center fw-bold mb-4 text-success">
                Your Cart
            </h2>

            {cart.length === 0 ? (
                <p className="text-center text-muted">Your cart is empty.</p>
            ) : (
                <>
                    <Table bordered hover responsive>
                        <thead className="table-success">
                            <tr>
                                <th>#</th>
                                <th>Product</th>
                                <th>Price</th>
                                <th>Qty</th>
                                <th>Total</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((item, index) => {
                                const price = parseInt(
                                    String(item.price).replace("₹", "") || "0"
                                );

                                return (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>₹{price}</td>
                                        <td>
                                            <Button
                                                size="sm"
                                                onClick={() =>
                                                    updateQuantity(index, "dec")
                                                }
                                            >
                                                -
                                            </Button>
                                            <span className="mx-2 fw-bold">
                                                {item.quantity}
                                            </span>
                                            <Button
                                                size="sm"
                                                onClick={() =>
                                                    updateQuantity(index, "inc")
                                                }
                                            >
                                                +
                                            </Button>
                                        </td>
                                        <td>₹{price * item.quantity}</td>
                                        <td>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() =>
                                                    removeItem(index)
                                                }
                                            >
                                                Remove
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </Table>

                    <h5 className="text-end">
                        Total:{" "}
                        <span className="fw-bold text-success">
                            ₹{getTotalPrice()}
                        </span>
                    </h5>

                    <Card className="mt-4">
                        <Card.Body>
                            <Form.Control
                                className="mb-2"
                                placeholder="Full Address"
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        fullAddress: e.target.value,
                                    })
                                }
                            />
                            <Form.Control
                                className="mb-2"
                                placeholder="City"
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        city: e.target.value,
                                    })
                                }
                            />
                            <Form.Control
                                placeholder="Pincode"
                                onChange={(e) =>
                                    setAddress({
                                        ...address,
                                        pincode: e.target.value,
                                    })
                                }
                            />
                        </Card.Body>
                    </Card>

                    <div className="text-center mt-4">
                        <Button
                            size="lg"
                            variant="success"
                            onClick={handleCheckout}
                        >
                            Checkout via WhatsApp
                        </Button>
                    </div>
                </>
            )}
        </Container>
    );
};

export default Cart;
