import { useEffect } from 'react';
import styles from './Projetos.module.css';
import barbearia from '../../imagens/barbearia.jpg';
import offstyle from '../../imagens/offstyle.jpg';
import landingPage from '../../imagens/landingPage.png';
import premiumChoices from '../../imagens/premiumChoices.jpg';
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
import imgBotsTrading from '../../imagens/projeto-bots-trading.webp';
import imgAppFilmes from '../../imagens/projeto-app-filmes.webp';
import imgMedidorAgua from '../../imagens/projeto-medidor-agua.webp';

import ScrollReveal from 'scrollreveal';

const GITHUB = 'https://github.com/JoaoNeto237/';

// Frases para projetos sem página pública: o projeto existe e está em uso, só não é aberto ao público.
const EM_PRODUCAO = 'Em produção · acesso restrito ao cliente';
const PRIVADO = 'Projeto privado · demonstração sob solicitação';

// Ordem: os de maior destaque primeiro; os mais simples e de estudo por último.
const PROJETOS = [
    {
        titulo: 'Agente de prospecção com CRM',
        descricao: 'Agente de IA que encontra empresas, escreve e envia e-mails personalizados, entende as respostas e entrega as conversas organizadas num CRM.',
        imagem: imgAgenteProspeccao,
        site: 'https://prospeccao-crm-seven.vercel.app',
    },
    {
        titulo: 'Agentes e automações no n8n',
        descricao: 'Agentes de atendimento, agendamento, qualificação de leads e ligação por voz, integrados a WhatsApp, agenda e CRM.',
        imagem: imgAutomacoesN8n,
        aviso: PRIVADO,
    },
    {
        titulo: 'Plataforma de cursos',
        descricao: 'Plataforma de ensino de tecnologia com trilhas, catálogo de cursos e área do aluno, pensada para aprender construindo projetos reais.',
        imagem: imgPlataformaCursos,
        site: 'https://plataforma-cursos-sepia-nu.vercel.app',
    },
    {
        titulo: 'Controle financeiro',
        descricao: 'Painel de finanças pessoais com lançamentos, investimentos, metas e dívidas, gráficos de evolução e dados protegidos por conta.',
        imagem: imgControleFinanceiro,
        site: 'https://controle-financeiro-virid-one.vercel.app',
    },
    {
        titulo: 'Plataforma para psicólogos',
        descricao: 'Sistema para a rotina do consultório: agenda, cadastro de pacientes e registros de sessão, com acesso seguro por profissional.',
        imagem: imgPlataformaPsicologia,
        site: 'https://plataforma-psicologia-olive.vercel.app',
    },
    {
        titulo: 'Agente de monitoramento de notícias',
        descricao: 'Agente que acompanha perfis no X, analisa as publicações com IA e relaciona os sinais a mercados de previsão, registrando decisões em modo simulação.',
        imagem: imgAgenteNoticias,
        aviso: PRIVADO,
    },
    {
        titulo: 'Gerenciador de projetos',
        descricao: 'Hub mobile-first para organizar projetos, freelas e estudos, com projeto em foco, atalhos e lembrete do próximo passo. Funciona como app (PWA).',
        imagem: imgGerenciadorProjetos,
        site: 'https://gerenciador-de-projetos-iota.vercel.app',
    },
    {
        titulo: 'Landing page imobiliária',
        descricao: 'Landing page para empresa de soluções digitais do mercado imobiliário, com painel de indicadores, cases e chamada direta para orçamento e WhatsApp.',
        imagem: imgLandingImobiliaria,
        site: 'https://vertice-swart.vercel.app',
    },
    {
        titulo: 'Classificador de e-mails',
        descricao: 'Sistema para o setor financeiro que lê os e-mails recebidos, faz a triagem com IA e regras de NLP e sugere a resposta.',
        imagem: imgGerenciadorEmails,
        site: 'https://gerenciador-de-emails.onrender.com/',
        github: GITHUB + 'Gerenciador-de-emails',
    },
    {
        titulo: 'E-commerce premium',
        descricao: 'Plataforma de vendas com foco em experiência do usuário e checkout fluido no celular.',
        imagem: premiumChoices,
        aviso: EM_PRODUCAO,
    },
    {
        titulo: 'Site de marca streetwear',
        descricao: 'Presença digital para marca de roupas streetwear, com design moderno e navegação pensada para vender.',
        imagem: offstyle,
        aviso: EM_PRODUCAO,
    },
    {
        titulo: 'Bots de trading',
        descricao: 'Robôs de estratégia (grid, spread e market maker) com painel de acompanhamento, testados em modo simulação antes de qualquer operação real.',
        imagem: imgBotsTrading,
        aviso: PRIVADO,
    },
    {
        titulo: 'App de barbearia',
        descricao: 'Aplicativo mobile para agendar horário em tempo real, escolher o profissional e gerenciar os serviços.',
        imagem: barbearia,
        github: GITHUB + 'Barbearia-App',
    },
    {
        titulo: 'App de filmes com API própria',
        descricao: 'App em React Native que consome uma API em Node.js com títulos, capas e descrições de filmes.',
        imagem: imgAppFilmes,
        github: GITHUB + 'AppFilmes',
    },
    {
        titulo: 'Cardápio online de hamburgueria',
        descricao: 'Site com cardápio, combos e formulário de pedido, criado na disciplina de Desenvolvimento Web da faculdade.',
        imagem: sanduicheria,
        site: 'https://projeto-hamburgueria-six.vercel.app/',
        github: GITHUB + 'projeto_hamburgueria',
    },
    {
        titulo: 'Landing page TechTips',
        descricao: 'Landing page de dicas de equipamentos de tecnologia, com vitrine de produtos e layout responsivo.',
        imagem: landingPage,
        site: 'https://joaoneto237.github.io/landing-pagee/',
        github: GITHUB + 'landing-pagee',
    },
    {
        titulo: 'Medidor de nível de água',
        descricao: 'Projeto com Arduino que mede o nível de uma caixa d\'água por sensor analógico e acende LEDs conforme o volume.',
        imagem: imgMedidorAgua,
        github: GITHUB + 'medidor_de_nivel_de_agua',
    },
    {
        titulo: 'Agente de atendimento para pizzaria',
        descricao: 'Agente conversacional que recebe pedidos e conversa com os clientes de uma pizzaria, seguindo as regras do negócio.',
        imagem: imgBotPizza,
        site: 'https://pizza-bot-frontend.vercel.app/',
        github: GITHUB + 'Agente-de-Atendimento',
    },
];

function Projetos() {

    const abrir = (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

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
                {PROJETOS.map((projeto) => (
                    <div key={projeto.titulo} className={`${styles.projetos} reveal`}>
                        <img className={styles.imgProjetos} src={projeto.imagem} alt={projeto.titulo} loading="lazy" />
                        <div className={styles.projetoInfo}>
                            <h3 className={styles.projetoTitulo}>{projeto.titulo}</h3>
                            <p className={styles.projetoDescricao}>{projeto.descricao}</p>
                            {projeto.site || projeto.github ? (
                                <div className={styles.botoesProjeto}>
                                    {projeto.site && (
                                        <button onClick={() => abrir(projeto.site)} className={styles.buttonProjeto}>{projeto.github ? 'Ver projeto' : 'Acessar Projeto'}</button>
                                    )}
                                    {projeto.github && (
                                        <button onClick={() => abrir(projeto.github)} className={styles.buttonProjeto}>GitHub</button>
                                    )}
                                </div>
                            ) : (
                                <p className={styles.avisoProjeto}>{projeto.aviso}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Projetos;
