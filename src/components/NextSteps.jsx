import React from 'react';

const NextSteps = () => {
    return (
        <section className="page-section text-white mb-0" id="sobre">
            <div className="container">
                <h2 className="page-section-heading text-center text-uppercase text-white">Próximo Passo</h2>
                <div className="divider-custom divider-light">
                    <div className="divider-custom-line"></div>
                    <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
                    <div className="divider-custom-line"></div>
                </div>

                <div className="row">
                    <div className="col-lg-4 ms-auto"><p className="lead">Atualmente, meu foco está em consolidar meus conhecimentos de ADS, buscando criar projetos que demonstrem a aplicação prática da lógica de programação em desafios reais.</p></div>
                    <div className="col-lg-4 me-auto"><p className="lead">Estou aberto a oportunidades de estágio e parceria, onde possa integrar minhas habilidades técnicas de Mecatrônica com a visão analítica de Sistemas.</p></div>
                </div>
            </div>
        </section>
    );
};

export default NextSteps;
