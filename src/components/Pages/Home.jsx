// import React from "react";
// import { Container, Row, Col, Card, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import {
//     FaArrowRight,
//     FaStar,
//     FaLeaf,
//     FaBox,
//     FaShieldAlt,
//     FaInstagram,
// } from "react-icons/fa";

// /* Dummy Data */
// const featuredProducts = [
//     {
//         id: 1,
//         name: "Masala Almonds",
//         price: "₹299",
//         image:
//             "https://i.pinimg.com/1200x/51/33/59/513359e7242bfd9db1d7485d01e6de88.jpg",
//     },
//     {
//         id: 2,
//         name: "Honey Cashews",
//         price: "₹349",
//         image:
//             "https://i.pinimg.com/1200x/2c/96/3d/2c963dcd129b55343e3ca835b8968450.jpg",
//     },
//     {
//         id: 3,
//         name: "Peri Peri Peanuts",
//         price: "₹199",
//         image:
//             "https://i.pinimg.com/1200x/94/80/69/94806908658347a6095251d36cdec964.jpg",
//     },
// ];

// const categories = [
//     {
//         name: "Almonds",
//         video: "https://www.pexels.com/download/video/20584219/",
//     },
//     {
//         name: "Cashews",
//         video: "https://www.pexels.com/download/video/8731105/",
//     },
//     {
//         name: "Raisins",
//         video: "https://www.pexels.com/download/video/8581284/",
//     },
//     {
//         name: "Pistachios",
//         video: "https://www.pexels.com/download/video/35114260/",
//     },
// ];

// export default function Home() {
//     return (
//         <>
//             {/* FEATURED PRODUCTS */}
//             <section className="py-5 bg-light">
//                 <Container>
//                     <div className="text-center mb-0">
//                         <h2 className="fw-bold">Featured Products</h2>
//                         <p className="text-muted">
//                             Discover our handpicked selection of premium flavored dry fruits
//                         </p>
//                     </div>

//                     <Row>
//                         {featuredProducts.map((product) => (
//                             <Col md={4} className="mb-2" key={product.id}>
//                                 <Card className="w-100 h-100">
//                                     <Card.Img variant="top" src={product.image} />
//                                     <Card.Body className="text-center">
//                                         <Card.Title>{product.name}</Card.Title>
//                                         <Card.Text className="fw-semibold">
//                                             {product.price}
//                                         </Card.Text>
//                                         <Link to="/shop">
//                                             <Button variant="warning">Add to Cart</Button>
//                                         </Link>
//                                     </Card.Body>
//                                 </Card>
//                             </Col>
//                         ))}
//                     </Row>

//                     <div className="text-center mt-4">
//                         <Link
//                             to="/shop"
//                             className="text-warning fw-semibold text-decoration-none"
//                         >
//                             View All Products <FaArrowRight />
//                         </Link>
//                     </div>
//                 </Container>
//             </section>

//             {/* SHOP BY CATEGORY */}
//             <section className="py-5" style={{ backgroundColor: "#FFF7ED" }}>
//                 <Container>
//                     <div className="text-center mb-5">
//                         <h2 className="fw-bold">Shop by Category</h2>
//                         <p className="text-muted">
//                             Explore our wide range of flavored nuts and dry fruits
//                         </p>
//                     </div>

//                     <Row>
//                         {categories.map((category, index) => (
//                             <Col md={3} lg={3} className="mb-4" key={index}>
//                                 <Link
//                                     to={`/shop?category=${category.name}`}
//                                     className="text-decoration-none"
//                                 >
//                                     <Card className="category-video-card bg-transparent border-0">
//                                         <div className="ratio ratio-1x1">
//                                             <video
//                                                 src={category.video}
//                                                 autoPlay
//                                                 muted
//                                                 loop
//                                                 playsInline
//                                                 className="category-video"
//                                             />
//                                         </div>

//                                         {/* <Card.ImgOverlay className="d-flex align-items-end">
//                                             <Card.Title className="text-dark mx-auto fs-4">
//                                                 {category.name}
//                                             </Card.Title>
//                                         </Card.ImgOverlay> */}
//                                     </Card>
//                                 </Link>
//                             </Col>
//                         ))}
//                     </Row>
//                 </Container>
//             </section>

//             {/* WHY CHOOSE US */}
//             <section className="py-5 bg-light">
//                 <Container>
//                     <Row>
//                         <Col md={3}>
//                             <Card className="text-center shadow-sm h-100 p-3">
//                                 <FaStar size={40} className="text-warning mb-3" />
//                                 <h5>Premium Quality</h5>
//                                 <p className="text-muted">Only the finest ingredients</p>
//                             </Card>
//                         </Col>

//                         <Col md={3}>
//                             <Card className="text-center shadow-sm h-100 p-3">
//                                 <FaLeaf size={40} className="text-success mb-3" />
//                                 <h5>Unique Flavors</h5>
//                                 <p className="text-muted">Innovative taste</p>
//                             </Card>
//                         </Col>

//                         <Col md={3}>
//                             <Card className="text-center shadow-sm h-100 p-3">
//                                 <FaBox size={40} className="text-primary mb-3" />
//                                 <h5>Fresh Packing</h5>
//                                 <p className="text-muted">Sealed freshness</p>
//                             </Card>
//                         </Col>

//                         <Col md={3}>
//                             <Card className="text-center shadow-sm h-100 p-3">
//                                 <FaShieldAlt size={40} className="text-secondary mb-3" />
//                                 <h5>100% Vegetarian</h5>
//                                 <p className="text-muted">Pure products</p>
//                             </Card>
//                         </Col>
//                     </Row>
//                 </Container>
//             </section>

//             {/* INSTAGRAM */}
//             <section className="py-5 text-center">
//                 <Container>
//                     <FaInstagram size={40} className="text-danger mb-2" />
//                     <h2 className="fw-bold">Follow Us on Instagram</h2>
//                     <a
//                         href="https://instagram.com/pranabites_"
//                         target="_blank"
//                         rel="noreferrer"
//                         className="btn btn-danger mt-2"
//                     >
//                         @pranabites_
//                     </a>
//                 </Container>
//             </section>
//         </>
//     );
// }


import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaStar,
    FaLeaf,
    FaBox,
    FaShieldAlt,
    FaInstagram,
} from "react-icons/fa";

/* Dummy Data */
const featuredProducts = [
    {
        id: 1,
        name: "Masala Almonds",
        price: "₹305",
        image:
            "https://i.pinimg.com/1200x/51/33/59/513359e7242bfd9db1d7485d01e6de88.jpg",
    },
    {
        id: 2,
        name: "Honey Cashews",
        price: "₹305",
        image:
            "https://i.pinimg.com/1200x/2c/96/3d/2c963dcd129b55343e3ca835b8968450.jpg",
    },
    {
        id: 3,
        name: "Peri Peri Peanuts",
        price: "₹288",
        image:
            "https://i.pinimg.com/1200x/94/80/69/94806908658347a6095251d36cdec964.jpg",
    },
];

const categories = [
    {
        name: "Almonds",
        video: "https://www.pexels.com/download/video/20584219/",
    },
    {
        name: "Cashews",
        video: "https://www.pexels.com/download/video/8731105/",
    },
    {
        name: "Raisins",
        video: "https://www.pexels.com/download/video/8581284/",
    },
    {
        name: "Pistachios",
        video: "https://www.pexels.com/download/video/35114260/",
    },
];

export default function Home() {
    return (
        <>
            {/* FEATURED PRODUCTS */}
            <section className="py-5 bg-light">
                <Container>
                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Featured Products</h2>
                        <p className="text-muted">
                            Discover our handpicked selection of premium flavored dry fruits
                        </p>
                    </div>

                    <Row>
                        {featuredProducts.map((product) => (
                            <Col md={4} className="mb-4" key={product.id}>
                                <Card className="w-100 h-100 position-relative product-card">

                                    {/* BADGE */}
                                    <span className="badge bg-danger position-absolute top-0 start-0 m-2">
                                        Bestseller
                                    </span>

                                    <Card.Img variant="top" src={product.image} />

                                    <Card.Body className="text-center">
                                        {/* RATING */}
                                        <div className="text-warning mb-1">
                                            <FaStar /> <FaStar /> <FaStar /> <FaStar />{" "}
                                            <FaStar className="text-muted" />
                                            <span className="text-muted ms-1">(120+)</span>
                                        </div>

                                        <Card.Title>{product.name}</Card.Title>

                                        <Card.Text className="fw-semibold">
                                            {product.price}
                                        </Card.Text>

                                        {/* OFFER */}
                                        <p className="text-success fw-semibold mb-1">
                                            🎉 Save ₹40 Today
                                        </p>

                                        {/* DELIVERY */}
                                        <p className="text-muted small mb-2">
                                            🚚 Delivery in 2–3 days
                                        </p>

                                        {/* HEALTH TAGS */}
                                        <div className="d-flex justify-content-center gap-3 small text-success mb-3">
                                            <span><FaLeaf /> Natural</span>
                                            <span><FaShieldAlt /> Pure</span>
                                        </div>

                                        <Link to="/shop">
                                            <Button variant="warning">
                                                Add to Cart
                                            </Button>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    <div className="text-center mt-4">
                        <Link
                            to="/shop"
                            className="text-warning fw-semibold text-decoration-none"
                        >
                            View All Products <FaArrowRight />
                        </Link>
                    </div>
                </Container>
            </section>

            {/* SHOP BY CATEGORY */}
            <section className="py-5" style={{ backgroundColor: "#FFF7ED" }}>
                <Container>
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Shop by Category</h2>
                        <p className="text-muted">
                            Explore our wide range of flavored nuts and dry fruits
                        </p>
                    </div>

                    <Row>
                        {categories.map((category, index) => (
                            <Col md={3} lg={3} className="mb-4" key={index}>
                                <Link
                                    to={`/shop?category=${category.name}`}
                                    className="text-decoration-none"
                                >
                                    <Card className="category-video-card border-0 position-relative overflow-hidden">
                                        <div className="ratio ratio-1x1">
                                            <video
                                                src={category.video}
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                className="category-video"
                                            />
                                        </div>

                                        {/* CATEGORY NAME */}
                                        <Card.ImgOverlay className="d-flex align-items-end justify-content-center">
                                            <h5 className="bg-white px-3 py-1 rounded fw-semibold">
                                                {category.name}
                                            </h5>
                                        </Card.ImgOverlay>
                                    </Card>
                                </Link>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* WHY CHOOSE US */}
            <section className="py-5 bg-light">
                <Container>
                    <Row>
                        <Col md={3}>
                            <Card className="text-center shadow-sm h-100 p-3">
                                <FaStar size={40} className="text-warning mb-3" />
                                <h5>Premium Quality</h5>
                                <p className="text-muted">Only the finest ingredients</p>
                            </Card>
                        </Col>

                        <Col md={3}>
                            <Card className="text-center shadow-sm h-100 p-3">
                                <FaLeaf size={40} className="text-success mb-3" />
                                <h5>Unique Flavors</h5>
                                <p className="text-muted">Innovative taste</p>
                            </Card>
                        </Col>

                        <Col md={3}>
                            <Card className="text-center shadow-sm h-100 p-3">
                                <FaBox size={40} className="text-primary mb-3" />
                                <h5>Fresh Packing</h5>
                                <p className="text-muted">Sealed freshness</p>
                            </Card>
                        </Col>

                        <Col md={3}>
                            <Card className="text-center shadow-sm h-100 p-3">
                                <FaShieldAlt size={40} className="text-secondary mb-3" />
                                <h5>100% Vegetarian</h5>
                                <p className="text-muted">Pure products</p>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* INSTAGRAM */}
            <section className="py-5 text-center">
                <Container>
                    <FaInstagram size={40} className="text-danger mb-2" />
                    <h2 className="fw-bold">Follow Us on Instagram</h2>
                    <a
                        href="https://instagram.com/pranabites_"
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-danger mt-2"
                    >
                        @pranabites_
                    </a>
                </Container>
            </section>
        </>
    );
}
