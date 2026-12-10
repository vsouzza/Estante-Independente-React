import { Route, Routes } from 'react-router-dom';
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Home from './pages/home/Home';
import Catalogo from './pages/catalogo/Catalogo';
import DetProdutos from './pages/detProdutos/DetProdutos';
import Login from './pages/Login/Login';
import Formulario from './pages/formulario/Formulario';

export default function App() {
    return (
        <>
        <Header/>
            <Routes>
                <Route path='/' element={<Home/>} />
                <Route path='/Catalogo' element={<Catalogo/>} />
                <Route path='/DetProdutos' element={<DetProdutos/>} />
                <Route path='/Login' element={<Login/>} />
                <Route path='/formulario' element={<Formulario/>} />
            </Routes>
        <Footer/>
        </>
    );
}
