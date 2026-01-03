
// import Header from "./components/Pages/Header.jsx";
// import LoginRegister from "./components/Pages/LoginRegister.jsx";
// import Shopping from "./components/Pages/Shopping.jsx";
// import About from "./components/Pages/About.jsx";
// import FruitBanner from "./components/Pages/FruitBanner.jsx";
// import { Routes, Route } from "react-router-dom";
// import Home from "./components/Pages/Home.jsx";
// import "./index.css";

// function App() {
//   return (
//     <>
//       <Header />

//       <Routes>
//         <Route path="/" element={<FruitBanner />} />
//         <Route path="/shop" element={<Shopping />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/login" element={<LoginRegister />} />
//       </Routes>
//       <Home />
//     </>
//   );
// }

// export default App;



import Header from "./components/Pages/Header.jsx";
import LoginRegister from "./components/Pages/LoginRegister.jsx";
import Shopping from "./components/Pages/Shopping.jsx";
import About from "./components/Pages/About.jsx";
import Contact from "./components/Pages/contact.jsx";
import FruitBanner from "./components/Pages/FruitBanner.jsx";
import Home from "./components/Pages/Home.jsx";
import FAQ from "./components/Pages/FAQ.jsx";
import Cart from "./components/Pages/Cart.jsx";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Pages/Footer.jsx";
import "./index.css";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Header />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <FruitBanner />
              <Home />
            </>
          }
        />

        {/* OTHER PAGES */}
        <Route path="/shop" element={<Shopping />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginRegister />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
