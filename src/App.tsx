import { Route, Routes, useLocation } from "react-router-dom";
import RolagemSuave from "./components/rolagemSuave/RolagemSuave";
import RotaPerfil from "./components/rotaPerfil/RotaPerfil";
import MolaScroll from "./components/molaScroll/MolaScroll";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import Catalogo from "./pages/catalogo/Catalogo";
import DetProdutos from "./pages/detProdutos/DetProdutos";
import Login from "./pages/Login/Login";
import Formulario from "./pages/formulario/Formulario";
import Ajuda from "./pages/ajuda/Ajuda";
import TermosDeUso from "./pages/termosDeUso/TermosDeUso";
import Privacidade from "./pages/privacidade/Privacidade";
import Biblioteca from "./pages/biblioteca/Biblioteca";
import SobreNos from "./pages/sobreNos/SobreNos";
import { AnimatePresence, motion } from "framer-motion";

export default function App() {
    const location = useLocation()
  return (
    <>
      <RolagemSuave />
      <MolaScroll>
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
            <Route
              path="/formulario"
              element={
                <RotaPerfil perfil="autor">
                  <Formulario />
                </RotaPerfil>
              }
            />
            <Route
              path="/formulario/:id"
              element={
                <RotaPerfil perfil="autor">
                  <Formulario />
                </RotaPerfil>
              }
            />
            <Route
              path="/biblioteca"
              element={
                <RotaPerfil perfil="leitor">
                  <Biblioteca />
                </RotaPerfil>
              }
            />
            <Route path="/sobre-nos" element={<SobreNos />} />
            <Route path="/ajuda" element={<Ajuda />} />
            <Route path="/termos-de-uso" element={<TermosDeUso />} />
            <Route path="/privacidade" element={<Privacidade />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
      </MolaScroll>
    </>
  );
}
