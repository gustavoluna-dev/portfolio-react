import React from 'react';

const Header = () => {
    return (
        <header className="masthead bg-primary text-white text-center">
            <div className="container d-flex align-items-center flex-column">
                <img className="masthead-avatar mb-5 rounded-circle border border-5 border-white" src="/assets/file.jpg" alt="Imagem de Gustavo Martins Luna" />
                <h1 className="masthead-heading text-uppercase mb-0">Gustavo Martins Luna</h1>

                <div className="divider-custom divider-light">
                    <div className="divider-custom-line"></div>
                    <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
                    <div className="divider-custom-line"></div>
                </div>

                <p className="masthead-subheading font-weight-light mb-0">Técnico em Mecatrônica e Analista de Sistemas em Formação | Foco em Otimização e TI</p>

                <p className="masthead-subheading font-weight-light mb-0 pt-3">Ávido solucionador de problemas, transformando curiosidade em ferramentas digitais úteis.</p>
            </div>
        </header>
    );
};

export default Header;
