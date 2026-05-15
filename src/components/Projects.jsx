import React from 'react';

const Projects = () => {
    return (
        <section className="page-section portfolio" id="portfolio">
            <div className="container">
                <h2 className="page-section-heading text-center text-uppercase text-light-purple mb-0">Próximos Projetos e Foco</h2>
                <div className="divider-custom">
                    <div className="divider-custom-line"></div>
                    <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
                    <div className="divider-custom-line"></div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-10 text-center">
                        <p className="lead mb-4"><strong>(Em Construção)</strong></p>
                        <p className="lead mb-4">Estou ativamente estudando e aplicando meus conhecimentos para iniciar projetos nas seguintes áreas:</p>
                    </div>
                </div>

                <div className="row justify-content-between">
                    <div className="col-md-6 col-lg-4 mb-5">
                        <div className="card h-100 shadow bg-dark text-white border-secondary">
                            <div className="card-body text-center">
                                <h4 className="card-title text-light-purple mb-3">💻 Web Development</h4>
                                <p className="card-text">Criação de um site pessoal usando HTML, CSS e JavaScript para consolidar aprendizados e expor meu portfólio.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-4 mb-5">
                        <div className="card h-100 shadow bg-dark text-white border-secondary">
                            <div className="card-body text-center">
                                <h4 className="card-title text-light-purple mb-3">📈 Administrativo/Sistemas</h4>
                                <p className="card-text">Criação de um script ou sistema simples (mini-software) para otimizar uma tarefa de controle ou gestão administrativa.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 col-lg-4 mb-5">
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-10 text-center mt-3">
                        <p className="lead mt-4">➡️ O portfólio de projetos está sendo desenvolvido!</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
