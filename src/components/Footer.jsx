import React from 'react';

const Footer = () => {
    return (
        <>
            <footer className="footer text-center bg-secondary text-white" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 mb-5 mb-lg-0">
                            <h4 className="text-uppercase mb-4">Email e WhatsApp</h4>
                            <p className="lead mb-0">
                                Email: gmluna507@gmail.com
                                <br />
                                WhatsApp: (11) 99555-4412
                            </p>
                        </div>

                        <div className="col-lg-4 mb-5 mb-lg-0">
                            <h4 className="text-uppercase mb-4">Redes Sociais</h4>
                            <a className="btn btn-outline-light btn-social mx-1" href="https://www.linkedin.com/in/gustavo-luna-143811364/" target="_blank" rel="noreferrer" title="LinkedIn"><i className="fab fa-fw fa-linkedin-in"></i></a>
                            <a className="btn btn-outline-light btn-social mx-1" href="https://wa.me/5511995554412" target="_blank" rel="noreferrer" title="WhatsApp"><i className="fab fa-fw fa-whatsapp"></i></a>
                        </div>

                        <div className="col-lg-4">
                            <h4 className="text-uppercase mb-4">Créditos e Base</h4>
                            <p className="lead mb-0">
                                Este portfólio foi adaptado do template
                                <a href="https://startbootstrap.com/theme/freelancer" target="_blank" rel="noreferrer" className="text-light-purple"> Freelancer</a>,
                                originalmente criado por Start Bootstrap.
                                <br />
                                Design adaptado para o tema Lo-fi/Automação por Gustavo Luna.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>

            <div className="copyright py-4 text-center text-white" style={{ backgroundColor: '#111' }}>
                <div className="container"><small>Copyright &copy; Gustavo Martins Luna 2026</small></div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal1" tabIndex="-1" aria-labelledby="portfolioModal1" aria-hidden="true">
            </div>
            <div className="portfolio-modal modal fade" id="portfolioModal2" tabIndex="-1" aria-labelledby="portfolioModal2" aria-hidden="true">
            </div>
        </>
    );
};

export default Footer;
