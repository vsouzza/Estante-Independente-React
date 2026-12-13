import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer>
            <div className="container_ger container_footer">
                <p className="frase_footer">Histórias que aproximam.</p>
                <nav className="nav_footer">
                    <Link to="/ajuda">Ajuda</Link>
                    <Link to="/termos-de-uso">Termos de uso</Link>
                    <Link to="/privacidade">Privacidade</Link>
                </nav>
                <p className="copy_footer">© 2026 Estante Independente</p>
            </div>
        </footer>
    );
}

export default Footer
