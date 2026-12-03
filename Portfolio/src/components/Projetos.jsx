import React, { useEffect } from 'react';
import styles from './Projetos.module.css';
import barbearia from '../../imagens/barbearia.jpg';
import offstyle from '../../imagens/offstyle.jpg';
import landingPage from '../../imagens/landingPage.png';
import premiumChoices from '../../imagens/premiumChoices.jpg';
import sistema from '../../imagens/projeto-gestao-estoque.webp';
import sanduicheria from '../../imagens/sanduicheria.jpg';
import imgBotPizza from '../../imagens/imgBotPizza.jpg';
import imgGerenciadorEmails from '../../imagens/imgGerenciaEmail.jpg';
import imgAgenteProspeccao from '../../imagens/projeto-agente-prospeccao.webp';
import imgPlataformaCursos from '../../imagens/projeto-plataforma-cursos.webp';
import imgPlataformaPsicologia from '../../imagens/projeto-plataforma-psicologia.webp';
import imgGerenciadorProjetos from '../../imagens/projeto-gerenciador-projetos.webp';
import imgControleFinanceiro from '../../imagens/projeto-controle-financeiro.webp';
import imgLandingImobiliaria from '../../imagens/projeto-landing-imobiliaria.webp';
import imgAgenteNoticias from '../../imagens/projeto-agente-noticias.webp';
import imgAutomacoesN8n from '../../imagens/projeto-automacoes-n8n.webp';

import ScrollReveal from 'scrollreveal';

function Projetos() {

    const acessarProjeto = (url)=>{
        window.open(url , '_blank');
    }
    
    const alertaFunction = () =>{
        alert('Sinto muito, mas este projeto está indisponível no momento.');
    }

    const alertaPrivado = () =>{
        alert('Este projeto é privado. Posso apresentar uma demonstração: entre em contato.');
    }

    useEffect(() => {
        const sr = ScrollReveal({
          distance: '50px',
          duration: 1000,
          easing: 'ease-out',
        });
    
        sr.reveal('.reveal', { interval: 200 });
    }, []);

    return (
        <div id='Projetos' className={styles.containerProjetos}>
            <div className={styles.headerProjetos}>
                <h2 className={styles.h2Projetos}>Projetos</h2>
            </div>

            <div className={styles.projetosContainer}>
                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgAgenteProspeccao} alt="Agente de prospecção com CRM" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Agente de prospecção com CRM</h3>
                        <p className={styles.projetoDescricao}>Agente de IA que encontra empresas, escreve e envia e-mails personalizados, entende as respostas e entrega as conversas organizadas num CRM.</p>
                        <button onClick={()=> acessarProjeto('https://prospeccao-crm-seven.vercel.app')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgPlataformaCursos} alt="Plataforma de cursos" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Plataforma de cursos</h3>
                        <p className={styles.projetoDescricao}>Plataforma de ensino de tecnologia com trilhas, catálogo de cursos e área do aluno, pensada para aprender construindo projetos reais.</p>
                        <button onClick={()=> acessarProjeto('https://plataforma-cursos-sepia-nu.vercel.app')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgPlataformaPsicologia} alt="Plataforma para psicólogos" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Plataforma para psicólogos</h3>
                        <p className={styles.projetoDescricao}>Sistema para a rotina do consultório: agenda, cadastro de pacientes e registros de sessão, com acesso seguro por profissional.</p>
                        <button onClick={()=> acessarProjeto('https://plataforma-psicologia-olive.vercel.app')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgGerenciadorProjetos} alt="Gerenciador de projetos" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Gerenciador de projetos</h3>
                        <p className={styles.projetoDescricao}>Hub mobile-first para organizar projetos, freelas e estudos, com projeto em foco, atalhos e lembrete do próximo passo. Funciona como app (PWA).</p>
                        <button onClick={()=> acessarProjeto('https://gerenciador-de-projetos-iota.vercel.app')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgControleFinanceiro} alt="Controle financeiro" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Controle financeiro</h3>
                        <p className={styles.projetoDescricao}>Painel de finanças pessoais com lançamentos, investimentos, metas e dívidas, gráficos de evolução e dados protegidos por conta.</p>
                        <button onClick={()=> acessarProjeto('https://controle-financeiro-virid-one.vercel.app')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgLandingImobiliaria} alt="Landing page imobiliária" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Landing page imobiliária</h3>
                        <p className={styles.projetoDescricao}>Landing page para empresa de soluções digitais do mercado imobiliário, com painel de indicadores, cases e chamada direta para orçamento e WhatsApp.</p>
                        <button onClick={()=> acessarProjeto('https://vertice-swart.vercel.app')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgAgenteNoticias} alt="Agente de monitoramento de notícias" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Agente de monitoramento de notícias</h3>
                        <p className={styles.projetoDescricao}>Agente que acompanha perfis no X, analisa as publicações com IA e relaciona os sinais a mercados de previsão, registrando decisões em modo simulação.</p>
                        <button onClick={alertaPrivado} className={styles.buttonProjeto}>Projeto privado</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgAutomacoesN8n} alt="Agentes e automações no n8n" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Agentes e automações no n8n</h3>
                        <p className={styles.projetoDescricao}>Agentes de atendimento, agendamento, qualificação de leads e ligação por voz, integrados a WhatsApp, agenda e CRM.</p>
                        <button onClick={alertaPrivado} className={styles.buttonProjeto}>Projeto privado</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={offstyle} alt="Loja Streetwear" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Site Institucional</h3>
                        <p className={styles.projetoDescricao}>Criação de presença digital para marca streetwear com design moderno e navegação otimizada para conversão.</p>
                        <button onClick={alertaFunction} className={styles.buttonProjeto}>Indisponível</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={premiumChoices} alt="E-Commerce" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>E-Commerce Premium</h3>
                        <p className={styles.projetoDescricao}>Plataforma de vendas robusta com foco em experiência do usuário e checkout fluido para dispositivos móveis.</p>
                        <button onClick={alertaFunction} className={styles.buttonProjeto}>Indisponível</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgGerenciadorEmails} alt="Classificador de Emails" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Classificador de Emails</h3>
                        <p className={styles.projetoDescricao}>Sistema inteligente para o setor financeiro que automatiza a triagem e resposta de comunicações internas.</p>
                        <button onClick={()=> acessarProjeto('https://gerenciador-de-emails.onrender.com/')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={imgBotPizza} alt="Agente de Atendimento" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Agente de Atendimento</h3>
                        <p className={styles.projetoDescricao}>Agente conversacional inteligente que gerencia pedidos e interage com clientes seguindo regras de negócio reais.</p>
                        <button onClick={()=> acessarProjeto('https://pizza-bot-frontend.vercel.app/')} className={styles.buttonProjeto}>Acessar Projeto</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={sistema} alt="Controle de Estoque" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>Gestão de Estoque</h3>
                        <p className={styles.projetoDescricao}>Sistema para monitoramento de insumos e vendas, focado na redução de desperdícios e automação de reposição.</p>
                        <button onClick={alertaFunction} className={styles.buttonProjeto}>Indisponível</button>
                    </div>
                </div>

                <div className={`${styles.projetos} reveal`}>
                    <img className={styles.imgProjetos} src={barbearia} alt="App de Barbearia" />
                    <div className={styles.projetoInfo}>
                        <h3 className={styles.projetoTitulo}>App de Barbearia</h3>
                        <p className={styles.projetoDescricao}>Aplicação mobile desenvolvida para facilitar agendamentos em tempo real e gestão de serviços profissionais.</p>
                        <button onClick={()=> acessarProjeto('https://github.com/JoaoNeto237/Barbearia-App')} className={styles.buttonProjeto}>GitHub</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Projetos;