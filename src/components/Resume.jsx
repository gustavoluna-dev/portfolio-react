import React from 'react';

const Resume = () => {
    return (
        <section className="page-section portfolio" id="objetivo">
            <div className="container">
                <h2 className="page-section-heading text-center text-uppercase text-light-purple mb-0">Resumo Profissional</h2>
                <div className="divider-custom">
                    <div className="divider-custom-line"></div>
                    <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
                    <div className="divider-custom-line"></div>
                </div>

                <div className="row justify-content-center resume-section">
                    <div className="col-lg-10">
                        <h3 id="objetivo-h3"><i className="fas fa-bullseye"></i> Objetivo</h3>
                        <p className="lead">Busco integrar as competências de <strong>Mecatrônica</strong> e <strong>Análise e Desenvolvimento de Sistemas</strong> para atuar em funções <strong>Técnicas</strong> ou <strong>Administrativas</strong>, com foco em <strong>otimização de processos, automação de tarefas e melhoria contínua da produtividade</strong>.</p>
                        
                        <h3 id="formacao"><i className="fas fa-graduation-cap"></i> Formação Acadêmica</h3>
                        <ul>
                            <li><strong>Tecnólogo em Análise e Desenvolvimento de Sistemas</strong> – IFSP Bragança Paulista (Cursando – Previsão 2028)</li>
                            <li><strong>Técnico em Mecatrônica</strong> – IFSP Bragança Paulista (Completo – 2022 – 2024)</li>
                            <li><strong>Ensino Médio Completo</strong> – Colégio Adventista de Bragança Paulista (2023)</li>
                        </ul>

                        <h3 id="experiencia"><i className="fas fa-briefcase"></i> Experiência Profissional</h3>
                        <ul>
                            <li><strong>Operador de Logística</strong> – Mercado Livre (Atual)
                                <ul>
                                    <li>Experiência em liderança de pessoas na operação logística.</li>
                                </ul>
                            </li>
                            <li><strong>Operador de Máquina 1</strong> – Neve Ind. e Comércio de Produtos Cirúrgicos Ltda (2024 – 2025)
                                <ul>
                                    <li>Responsável pela operação, monitoramento e ajustes de máquinas de alta precisão (área de produção do alvejamento).</li>
                                    <li>Experiência como operador líder em treinamento e conhecimento básico na lavagem e inspeção de compressas visando a qualidade.</li>
                                    <li>Contribuição na identificação de falhas e apoio na manutenção de rotina, aplicando conhecimentos de Mecatrônica.</li>
                                </ul>
                            </li>
                        </ul>

                        <h3 id="skills"><i className="fas fa-code"></i> Hard Skills (Habilidades Técnicas)</h3>
                        <div className="row">
                            <div className="col-md-6">
                                <h4>⚙️ Mecatrônica & Operações</h4>
                                <ul>
                                    <li>Conceitos Técnicos: Eletrônica básica, pneumática e fundamentos de automação.</li>
                                    <li>Operações: Ajustes de máquinas, controle de qualidade e inspeção visual.</li>
                                </ul>
                            </div>

                            <div className="col-md-6">
                                <h4>💻 Desenvolvimento de Sistemas & TI</h4>
                                <ul>
                                    <li>Linguagens em Estudo: HTML, CSS, JavaScript, C++ (Arduino), React, Python.</li>
                                    <li>Informática: Boa vivência na área, com facilidade para trabalhar com aplicativos e sites.</li>
                                </ul>
                            </div>
                        </div>

                        <h3 id="softskills"><i className="fas fa-comments"></i> Soft Skills</h3>
                        <p>Comunicação e Interação | Busca por Aprendizado | Trabalho em Equipe | Solução de Problemas.</p>

                        <h3 id="extras"><i className="fas fa-globe"></i> Cursos, Idiomas & Interesses</h3>
                        <ul>
                            <li>Cursos: Tecnologia da Informação e Comunicação – SENAI (Concluído – 2022)</li>
                            <li>Idiomas: Inglês Intermediário</li>
                            <li>Hobbies: Reading, Gaming on Steam, Watching Movies and Series, Música. </li>
                        </ul>
                    </div>
                </div>

                <div className="text-center mt-5">
                    <a className="btn btn-xl btn-outline-primary" href="/assets/Curriculum Gustavo.pdf">
                        <i className="fas fa-download me-2"></i>
                        Baixar Currículo (PDF)
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Resume;
