import './Footer.css';

function Footer() {
    return (
        <footer>
            <div className="container_ger container_footer">
                <p className="frase_footer">Histórias que aproximam.</p>
                <nav className="nav_footer">
                    <a href="#">Ajuda</a>
                    <a href="#">Termos de uso</a>
                    <a href="#">Privacidade</a>
                </nav>
                <p className="copy_footer">© 2026 Estante Independente</p>
            </div>
        </footer>
    );
}

export default Footer
