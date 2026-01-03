import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Carousel } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import "../../index.css";

// const products = [
//     {
//         category: "Dry Fruits",
//         items: [
//             {
//                 name: "Almond coco Dust(Badam)",
//                 price: "₹305",
//                 images: ["/Images/simpl alm.jpg", "/Images/Almond Front.jpeg"],
//             },
//             {
//                 name: "Konkani Cashews (Kaju)",
//                 price: "₹750/kg",
//                 images: ["/Images/simpl cash.jpg", "/Images/Cashew Front.jpeg"],
//             },
//             {
//                 name: "Cashew cheese & Herbs (Kaju)",
//                 price: "₹750/kg",
//                 images: [
//                     "/Images/cheese cash.jpg",
//                     "/Images/Cashew Chesse & Herbs Front.jpeg",
//                 ],
//             },
//             {
//                 name: "Raisin Milk (Kishmish)",
//                 price: "₹350/kg",
//                 images: [
//                     "/Images/Milk Rais.jpg",
//                     "/Images/Choculate Raisin Milk Front.jpeg",
//                 ],
//             },
//             {
//                 name: "Pistachios (Pista)",
//                 price: "₹350/kg",
//                 images: ["/Images/s.jpg", "/Images/Pista Front.jpeg"],
//             },
//             {
//                 name: "Almond Barbque (Badam)",
//                 price: "₹350/kg",
//                 images: ["/Images/BBQ.jpg", "/Images/Almond BBQ Front.jpeg"],
//             },
//         ],
//     },
//     {
//         category: "Nuts",
//         items: [
//             {
//                 name: "Almond Hing Jeera (Badam)",
//                 price: "₹180/kg",
//                 images: [
//                     "/Images/Almond Hing.jpg",
//                     "/Images/Almond Hing Jeera Front.jpeg",
//                 ],
//             },
//             {
//                 name: "Snack Mix Peri peri",
//                 price: "₹350/kg",
//                 images: ["/Images/mix peri.jpg", "/Images/Mix Periperi Front.jpeg"],
//             },
//         ],
//     },
// ];

const products = [
    {
        category: "Dry Fruits",
        items: [
            {
                name: "Almond coco Dust (Badam)",
                prices: {
                    "200g": 305,
                    "250g": 345,
                },
                images: ["/Images/simpl alm.jpg", "/Images/Almond Front.jpeg"],
            },
            {
                name: "Whole Cashew (Kaju)",
                prices: {
                    "200g": 306,
                    "250g": 365,
                },
                images: ["/Images/simpl cash.jpg", "/Images/Cashew Front.jpeg"],
            },
            {
                name: "Cashew Cheese & Herbs (Kaju)",
                prices: {
                    "200g": 347,
                    "250g": 414,
                },
                images: [
                    "/Images/cheese cash.jpg",
                    "/Images/Cashew Chesse & Herbs Front.jpeg",
                ],
            },
            {
                name: "Raisin Milk (Kishmish)",
                prices: {
                    "200g": 252,
                    "250g": 295,
                },
                images: [
                    "/Images/Milk Rais.jpg",
                    "/Images/Choculate Raisin Milk Front.jpeg",
                ],
            },
            {
                name: "Pistachios (Pista)",
                prices: {
                    "200g": 365,
                    "250g": 432,
                },
                images: ["/Images/s.jpg", "/Images/Pista Front.jpeg"],
            },
            {
                name: "Almond Barbeque (Badam)",
                prices: {
                    "200g": 325,
                    "250g": 387,
                },
                images: ["/Images/BBQ.jpg", "/Images/Almond BBQ Front.jpeg"],
            },
        ],
    },
    {
        category: "Nuts",
        items: [
            {
                name: "Snack Mix Peri Peri",
                prices: {
                    "200g": 288,
                    "250g": 345,
                },
                images: ["/Images/mix peri.jpg", "/Images/Mix Periperi Front.jpeg"],
            },
        ],
    },
];

// const Shopping = () => {
//     const navigate = useNavigate();
//     const [cart, setCart] = useState([]);

//     useEffect(() => {
//         const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//         setCart(savedCart);
//     }, []);

//     const handleAddToCart = (item) => {
//         const user = JSON.parse(localStorage.getItem("user"));

//         if (!user) {
//             alert("Please login or register first");
//             navigate("/login");
//             return;
//         }

//         const newCart = [...cart, { ...item, quantity: 1 }];
//         setCart(newCart);
//         localStorage.setItem("cart", JSON.stringify(newCart));

//         alert(`${item.name} added to cart`);
//     };

//     const handleCheckout = () => {
//         const user = JSON.parse(localStorage.getItem("user"));

//         if (!user) {
//             navigate("/login");
//             return;
//         }

//         if (cart.length === 0) {
//             alert("Cart is empty");
//             return;
//         }

//         let message = `🛒 *PRANABITES Order*\n\n`;
//         message += `👤 Name: ${user.name}\n`;
//         message += `📞 Phone: ${user.phone}\n`;
//         message += `📧 Email: ${user.email}\n\n`;

//         cart.forEach((item, index) => {
//             message += `📦 Item ${index + 1}: ${item.name}\n`;
//             message += `💰 Price: ${item.price}\n\n`;
//         });

//         message += "Please confirm availability.";

//         window.open(
//             `https://wa.me/919993069090?text=${encodeURIComponent(message)}`,
//             "_blank"
//         );

//         setCart([]);
//         localStorage.removeItem("cart");
//     };

//     return (
//         <Container className="py-5">
//             <h2 className="text-center fw-bold mb-5 text-success">
//                 Our Dry Fruits Collection
//             </h2>

//             {products.map((section, index) => (
//                 <div key={index} className="mb-5">
//                     <h3 className="fw-semibold mb-4 border-bottom pb-2">
//                         🌰 {section.category}
//                     </h3>

//                     <Row>
//                         {section.items.map((item, i) => (
//                             <Col md={4} sm={6} key={i} className="mb-4">
//                                 <Card className="border-0 shadow-sm h-100">
//                                     <Carousel controls={false} indicators={false} interval={2500}>
//                                         {item.images.map((img, idx) => (
//                                             <Carousel.Item key={idx}>
//                                                 <img
//                                                     src={img}
//                                                     alt={item.name}
//                                                     className="w-100"
//                                                 />
//                                             </Carousel.Item>
//                                         ))}
//                                     </Carousel>

//                                     <Card.Body className="text-center">
//                                         <Card.Title>{item.name}</Card.Title>
//                                         <Card.Text className="text-muted">{item.price}</Card.Text>
//                                         <Button
//                                             variant="success"
//                                             onClick={() => handleAddToCart(item)}
//                                         >
//                                             Add to Cart
//                                         </Button>
//                                     </Card.Body>
//                                 </Card>
//                             </Col>
//                         ))}
//                     </Row>
//                 </div>
//             ))}

//             {cart.length > 0 && (
//                 <div className="text-center mt-4">
//                     <Button variant="warning" size="lg" onClick={handleCheckout}>
//                         Checkout ({cart.length} items)
//                     </Button>
//                 </div>
//             )}
//         </Container>
//     );
// };

// export default Shopping;


const Shopping = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart);
    }, []);

    const handleAddToCart = (item, selectedWeight) => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("Please login or register first");
            navigate("/login");
            return;
        }

        const cartItem = {
            name: item.name,
            weight: selectedWeight,
            price: item.prices[selectedWeight],
            image: item.images[0],
            quantity: 1,
        };

        const newCart = [...cart, cartItem];
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));

        // alert(`${item.name} (${selectedWeight}) added to cart`);
        toast.success(`${item.name} (${selectedWeight}) added to cart 🛒`);

    };

    const handleCheckout = () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/login");
            return;
        }

        if (cart.length === 0) {
            // alert("Cart is empty");
            toast.error("Cart is empty");

            return;
        }

        let message = `🛒 *PRANABITES Order*\n\n`;
        message += `👤 Name: ${user.name}\n`;
        message += `📞 Phone: ${user.phone}\n`;
        message += `📧 Email: ${user.email}\n\n`;

        cart.forEach((item, index) => {
            message += `📦 Item ${index + 1}: ${item.name}\n`;
            message += `⚖️ Weight: ${item.weight}\n`;
            message += `💰 Price: ₹${item.price}\n\n`;
        });

        message += "Please confirm availability.";

        window.open(
            `https://wa.me/919993069090?text=${encodeURIComponent(message)}`,
            "_blank"
        );

        setCart([]);
        localStorage.removeItem("cart");
    };

    return (
        <Container className="py-5">
            <h2 className="text-center fw-bold mb-5 text-success">
                Our Dry Fruits Collection
            </h2>

            {products.map((section, index) => (
                <div key={index} className="mb-5">
                    <h3 className="fw-semibold mb-4 border-bottom pb-2">
                        🌰 {section.category}
                    </h3>

                    <Row>
                        {section.items.map((item, i) => (
                            <Col md={4} sm={6} key={i} className="mb-4">
                                <Card className="border-0 shadow-sm h-100">
                                    <Carousel controls={false} indicators={false} interval={2500}>
                                        {item.images.map((img, idx) => (
                                            <Carousel.Item key={idx}>
                                                <img src={img} alt={item.name} className="w-100" />
                                            </Carousel.Item>
                                        ))}
                                    </Carousel>

                                    <Card.Body className="text-center">
                                        <Card.Title>{item.name}</Card.Title>

                                        {Object.entries(item.prices).map(([weight, price]) => (
                                            <div key={weight} className="d-flex justify-content-between align-items-center mb-2">
                                                <span>{weight}</span>
                                                <span className="fw-semibold">₹{price}</span>
                                                <Button
                                                    size="sm"
                                                    variant="success"
                                                    onClick={() => handleAddToCart(item, weight)}
                                                >
                                                    Add
                                                </Button>
                                            </div>
                                        ))}
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            ))}

            {cart.length > 0 && (
                <div className="text-center mt-4">
                    <Button variant="warning" size="lg" onClick={handleCheckout}>
                        Checkout ({cart.length} items)
                    </Button>
                </div>
            )}
        </Container>
    );
};

export default Shopping;
