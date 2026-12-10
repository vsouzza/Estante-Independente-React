import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import Catalogo from "./pages/catalogo/Catalogo";
import DetProdutos from "./pages/detProdutos/DetProdutos";
import Login from "./pages/Login/Login";
import Formulario from "./pages/formulario/Formulario";
import { AnimatePresence, motion } from "framer-motion";

export default function App() {
    const location = useLocation()
  return (
    <>
      <Header />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ flex: 1, display: "flex", flexDirection: "column" }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/Catalogo" element={<Catalogo />} />
            <Route path="/DetProdutos/:id" element={<DetProdutos />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/formulario" element={<Formulario />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  );
}
