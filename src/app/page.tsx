
import PortfolioPage from "@/components/portfolio-page";
import type { Project } from "@/components/sections/portfolio-section";
import type { VideoProject } from "@/components/sections/video-section";

const techProjects: Project[] = [
    {
        title: "Recanto Ponte de Pedra — Turismo & Lazer",
        description: "Landing page desenvolvida para o restaurante e atrativo turístico Recanto Ponte de Pedra. Atuando como uma forte prova social e canal de conversão da região, o projeto impulsionou a visibilidade do negócio através de um design rústico-chique, Bento Grid de atividades locais e SEO focado em busca local.",
        image: "/recanto.jpg",
        hint: "recanto ponte de pedra tourism website",
        link: "https://pontedepedra.tur.br/",
        tags: ["Next.js", "Tailwind CSS", "Bento Grid", "SEO"],
        result: "Resultado: excelente desempenho em buscas no Google e aumento real de agendamentos e contatos para o negócio.",
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Bahia Turismo — Prévia de Site",
        description: "Prévia da nova home da Bahia Turismo com catálogo de passeios, transfers, painel de detalhes, reserva por WhatsApp e suporte a 6 idiomas. Projeto focado em experiência do viajante e operação comercial.",
        image: "/bahiaturismo-previa.jpg",
        hint: "bahia turismo tours transfers multilingual website",
        link: "https://bahiaturismo-previa.vercel.app",
        tags: ["JavaScript", "i18n", "UX", "WhatsApp", "Turismo"],
        className: "",
        category: "Sites & Comercial",
        featured: true
    },
    {
        title: "Camping Cactus — Landing Page",
        description: "Landing page estática para o Camping Cactus em Itacaré-BA, apresentando barracas, motorhome e chalés com foco em reserva direta, localização e experiência do anfitrião. Projeto comercial publicado em Vercel.",
        image: "/camping-cactus.jpg",
        hint: "camping cactus itacare landing page",
        link: "https://camping-cactus.vercel.app",
        tags: ["HTML5", "CSS3", "Landing Page", "Vercel", "SEO"],
        className: "",
        category: "Sites & Comercial",
        featured: true
    },
    {
        title: "Agência Métrica — Landing Page de Alta Conversão",
        description: "Desenvolvimento de uma landing page ultra-focada em performance e conversão para tráfego pago. Utilizando Next.js e Tailwind CSS, a estrutura foi otimizada para carregamento instantâneo em dispositivos móveis, garantindo que nenhum lead seja perdido. Integração direta com APIs de rastreamento para mensuração precisa de ROI em campanhas de negócios locais.",
        image: "/metrica.png",
        hint: "agencia metrica conversion lp",
        link: "https://github.com/laranjaeragnarok2/agencia-metrica",
        tags: ["Next.js", "Performance Ops", "CRO", "Local Business"],
        result: "Resultado: estrutura orientada a performance para campanhas e captação de leads.",
        className: "md:col-span-1",
        category: "Sites & Comercial",
        featured: true
    },
    {
        title: "CRM Itacaré — Prospecção Inteligente",
        description: "CRM web para prospecção de negócios em Itacaré-BA, com dashboard, leads, pipeline kanban, templates de abordagem, BrandKit e geração de dossiês de referência. Funciona no navegador com recursos locais opcionais.",
        image: "/crm-itacare.jpg",
        hint: "crm itacare sales prospecting dashboard",
        link: "https://42bikes.github.io/crm/",
        tags: ["CRM", "JavaScript", "Kanban", "BrandKit", "PWA"],
        className: "",
        category: "Sistemas & Produtos",
        featured: true
    },
    {
        title: "PDV Sítio Vei Chico — Ponto de Venda Offline",
        description: "Sistema de PDV para fábrica de chocolate com operação 100% offline, caixa, estoque, clientes, fidelidade, eventos e PDV de campo mobile. Projeto robusto com SQLite, PHP e fluxos pensados para uso real no balcão.",
        image: "/pdv-sitioveichico.jpg",
        hint: "pdv point of sale offline chocolate factory",
        link: "",
        tags: ["PHP", "SQLite", "Offline-first", "PDV", "Mobile"],
        className: "",
        category: "Sistemas & Produtos",
        featured: true
    },
    {
        title: "MSP.Group — Ecossistema de Experiência Orgânica",
        description: "Construção de um ecossistema digital blindado e ultrarrápido. Unindo a estética Dark/Gold com engenharia de ponta, o projeto automatiza todo o funil: desde a captura via Lead Magnets até o fechamento via CRM integrado. Uma prova de conceito de como a união entre design sofisticado e automação severa pode escalar operações de consultoria sem custos fixos de software.",
        image: "/msp.png",
        hint: "msp group organic stack",
        link: "https://msp.group",
        tags: ["NextAuth", "Firebase", "Automation", "Organic Identity"],
        result: "Resultado: excelente performance em buscas no Google e aumento de agendamentos/contatos para o negócio.",
        className: "md:col-span-1",
        category: "Sistemas & Produtos",
        featured: true
    },
    {
        title: "Projeto Corretagem — Landing de Investimentos",
        description: "Modelo de landing page para venda de empreendimentos em Itacaré, com proposta estratégica, slider visual, fichas de projeto e estrutura pensada para captação de leads imobiliários qualificados.",
        image: "/projeto-corretagem.jpg",
        hint: "real estate investment landing page itacare",
        link: "",
        tags: ["HTML5", "CSS3", "JavaScript", "Imobiliário", "Conversão"],
        className: "",
        category: "Sites & Comercial",
        featured: true
    },
    {
        title: "Fertur — Prévia de Site",
        description: "Prévia de página única para a Fertur Transporte e Turismo em Itacaré, construída com identidade visual do cliente, serviços reais e CTA de contato. Demonstração estática focada em clareza comercial e conversão.",
        image: "/fertur-previa.jpg",
        hint: "fertur transport tourism website preview",
        link: "https://fertur-previa.vercel.app",
        tags: ["HTML5", "CSS3", "JavaScript", "Landing Page", "Turismo"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Mascarenhas Rent a Car — Prévia de Site",
        description: "Demonstração de site para locadora de carros, motos e scooters em Itacaré, com frota, condições de aluguel, FAQ e contato via WhatsApp. Estrutura leve, multilíngue e orientada à confiança do cliente.",
        image: "/mascarenhas-previa.jpg",
        hint: "mascarenhas rent a car motorcycles website preview",
        link: "https://mascarenhas-previa.vercel.app",
        tags: ["HTML5", "CSS3", "i18n", "Landing Page", "Local Business"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "JDE Pacheco — Engineering & Tech Portal",
        description: "Portal B2B de engenharia e infraestrutura. Design artesanal focado na essência da marca, apresentando portfólio de obras, licitações e uma área exclusiva de Investor Hub.",
        image: "/JDE-PAcheco.png",
        hint: "jde pacheco engineering portal",
        link: "https://github.com/laranjaeragnarok2/jde-sovereign-portal",
        tags: ["Next.js", "B2B", "Industrial Design", "Investor Hub"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Formatto — Hub de Comunicação Industrial",
        description: "Interface de alta fidelidade para o setor de comunicação visual e grandes formatos. O projeto foca na autenticidade da marca e no refinamento do detalhe, transformando processos industriais complexos em uma experiência digital fluida e humana.",
        image: "/formatto.png",
        hint: "formatto industrial visual hub",
        link: "https://github.com/laranjaeragnarok2/formatto-sovereign-hub",
        tags: ["Next.js", "Growth Design", "Industrial UI", "B2B Ops"],
        className: "md:col-span-1",
        category: "Sites & Comercial"
    },
    {
        title: "Plataforma Delivery Multi-estabelecimento",
        description: "Solução completa de delivery open-source com microsserviços em GoLang (Auth, Orders, Delivery), 2 aplicativos mobile em React Native Expo (Cliente e Entregador Motoboy), painel web Kanban para restaurantes e motor de Split Financeiro D+0/D+1.",
        image: "/appdelivery.jpg",
        hint: "multi delivery app go react native",
        link: "https://github.com/laranjaeragnarok2/appdelivery",
        tags: ["GoLang", "React Native", "Expo", "Docker", "Split Pix", "MongoDB"],
        className: "",
        category: "Sistemas & Produtos"
    },
    {
        title: "Mercado Pago Gateway — Integração",
        description: "Sistema robusto de mensageria e processamento de pagamentos integrado ao Mercado Pago. Inclui dashboard para monitoramento, sincronização automática de status (polling/webhooks), banco de dados em PostgreSQL com transações idempotentes e suporte a pagamentos programáticos via API keys (IA-ready).",
        image: "/gateway.png",
        hint: "payment gateway dashboard",
        link: "",
        tags: ["Mercado Pago", "PostgreSQL", "API", "Idempotency"],
        className: "",
        category: "Sistemas & Produtos"
    },
    {
        title: "Ciclismo Santa Helena — Portal & App PWA",
        description: "Template de site para loja de ciclismo e hub esportivo PWA. Inclui mapeador de rotas GPX (Leaflet.js), integração com leaderboard KOM/QOM do Strava, calendário de eventos com inscrições via WhatsApp e suporte offline completo via Service Worker.",
        image: "/ciclismo-stahelena.jpg",
        hint: "ciclismo santa helena pwa website template",
        link: "https://github.com/laranjaeragnarok2/ciclismo-stahelena",
        tags: ["PWA", "JavaScript", "Leaflet.js", "Strava API", "Service Worker"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Republika Bar — Portal Gastronômico & Cultural",
        description: "Plataforma digital oficial do Republika Bar em Rio Verde-GO. Desenvolvida para apresentar o acervo de coquetelaria artesanal, programação de eventos e atmosfera da marca com design sofisticado e alta conversão.",
        image: "/rpbk-bar.jpg",
        hint: "republika bar gastrobar website UI",
        link: "https://github.com/laranjaeragnarok2/RPBK",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Gastronomia", "Local Business"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "João Photos — Portfólio & Gestão Editorial",
        description: "Plataforma e portfólio fotográfico profissional com aesthetic Off-White/Dark, gestos de touch swipe no mobile, sanitização XSS, painel de gestão protegido por hash SHA-256 e acervo curado com mais de 460 fotografias.",
        image: "/joao-photos.jpg",
        hint: "joao photos editorial photography portfolio",
        link: "https://github.com/laranjaeragnarok2/joao-photos",
        tags: ["HTML5", "Vanilla JS", "CSS Tokens", "SHA-256 Auth", "UX Mobile"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Jaque Souline — Portfólio & Agência Cultural",
        description: "Web app e portfólio digital de alta integridade desenvolvido para a artista Jaque Souline. Destaca a importância da presença digital consistente para artistas independentes, integrando suas obras, premiações e uma Agência Cultural Automatizada com IA para captação de editais de fomento.",
        image: "/jaque-souline.jpg",
        hint: "jaque souline artist portfolio and cultural agent",
        link: "https://jaquesouline.com.br/",
        tags: ["Next.js", "AI Agent", "Supabase", "Automation"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Voyara — Viagens Sob Medida",
        description: "Demo de página para turismo premium, reconstruída a partir de referências visuais com execução própria, copy em PT-BR e foco em consultoria de viagem. Inclui filtros, animações e narrativa comercial orientada à conversão.",
        image: "/voyara-turismo.jpg",
        hint: "voyara travel agency custom trips landing page",
        link: "",
        tags: ["HTML5", "CSS3", "JavaScript", "UX/UI", "Turismo"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Cacau Parazinho — Vitrine Digital",
        description: "Landing page e vitrine do Cacau Parazinho no Sul da Bahia, com narrativa de origem na cabruca, apresentação de produto e direção visual voltada a valorizar o cacau orgânico direto do produtor.",
        image: "/projeto-cacau.jpg",
        hint: "cacau parazinho chocolate origin landing page",
        link: "",
        tags: ["Vite", "HTML", "CSS", "JavaScript", "Branding"],
        className: "",
        category: "Sites & Comercial"
    },

    {
        title: "42Riders — Expedição & Diário de Bordo",
        description: "Site de uma página para a expedição de bike Uruçuca–Belém do Pará pelo litoral, com diário de bordo editável por painel próprio. Posts em JSON, sem banco, com PHP puro, Quill e Leaflet para funcionar bem mesmo com internet limitada.",
        image: "/42riders.jpg",
        hint: "42riders cycling expedition travel diary",
        link: "",
        tags: ["PHP", "Leaflet", "Microblog", "Painel Admin", "Offline-first"],
        className: "",
        category: "Sistemas & Produtos"
    },
    {
        title: "PicPack-SellerBot — Automação Comercial & Discord Store",
        description: "Ecossistema de e-commerce e vendas autônomas via Discord. Integra painel web de gestão, transações instantâneas em PIX via Mercado Pago e despacho automatizado de produtos digitais por e-mail.",
        image: "/picpack-bot.jpg",
        hint: "picpack seller bot discord e-commerce dashboard",
        link: "https://github.com/laranjaeragnarok2/PicPack-SellerBot",
        tags: ["TypeScript", "Discord API", "Mercado Pago", "Pix", "Automação"],
        className: "",
        category: "IA & Automação"
    },
    {
        title: "KCHU — Mapeamento de Cachoeiras & Ecoturismo",
        description: "Aplicativo mobile para mapeamento, localização GPS, navegação de trilhas e avaliações colaborativas de cachoeiras. Uma solução voltada ao ecoturismo com experiência fluida e foco na comunidade outdoor.",
        image: "/kchu-app.jpg",
        hint: "kchu waterfall map mobile app",
        link: "https://github.com/laranjaeragnarok2/KCHU",
        tags: ["JavaScript", "React Native", "Geolocation", "Ecoturismo", "Mobile"],
        className: "",
        category: "Sistemas & Produtos"
    },
    {
        title: "O Narrador — Assistente de IA para RPG & Lore Wiki",
        description: "Bot inteligente para Discord alimentado por modelos de linguagem (LLMs) voltado para mestrar e narrar campanhas de RPG. Inclui gerenciamento de memória de longo prazo e compilação automática de uma Wiki com a lore do universo.",
        image: "/o-narrador.jpg",
        hint: "o narrador ai rpg discord bot lore wiki",
        link: "https://github.com/laranjaeragnarok2/onarrador",
        tags: ["JavaScript", "AI / LLM", "Discord Bot", "Wiki Engine", "RPG"],
        className: "",
        category: "IA & Automação"
    },
    {
        title: "Skarner — Assistente de IA Personalizado",
        description: "Protocolo Battlecast baseado na arquitetura OpenClaw e Google Gemini 2.0. Um assistente focado em engenharia tática, monitoramento contínuo de projetos e geração de scripts rápidos para automação local.",
        image: "/skarner.jpeg",
        hint: "ai personal assistant",
        link: "https://github.com/laranjaeragnarok2/Skarner",
        tags: ["AI Assistant", "Gemini 2.0", "OpenClaw", "Automação"],
        className: "",
        category: "IA & Automação"
    },
    {
        title: "HoryuAI",
        description: "HoryuAI é um bot para Discord com integração à API Gemini para gerar conteúdo dinâmico. Ele foi desenvolvido para trazer recomendações de filmes, gerar imagens a partir de prompts e auxiliar com comandos administrativos como kick e ban, além de enviar notícias semanais (news) de forma automatizada.",
        image: "https://files.realpython.com/media/How-to-Make-a-Discord-Bot-With-Python_Watermarked.23887eee3226.jpg",
        hint: "discord bot ai",
        link: "https://github.com/laranjaeragnarok2/HoryuAI",
        tags: ["Python", "Discord.py", "Gemini API"],
        className: "",
        category: "IA & Automação"
    },
    {
        title: "Medusa Store (E-commerce Headless)",
        description: "Landing page para e-commerce com lista de espera via Formspree, notificações por e-mail, painel de controle, design responsivo com tema escuro e botões flutuantes para contato direto.",
        image: "https://i.postimg.cc/PqSLsgD5/68747470733a2f2f692e706f7374696d672e63632f4a373644684a475a2f73637265656e636170747572652d6d6564757361.png",
        hint: "medusa store",
        link: "https://github.com/laranjaeragnarok2/medusa-store",
        tags: ["Medusa.js", "Next.js", "PostgreSQL"],
        className: "",
        category: "Sistemas & Produtos"
    },
    {
        title: "Legado da Ponte de Pedra (Site and Short-film)",
        description: "Este é o repositório oficial do projeto \"Legado da Ponte de Pedra\". Mais do que um site, é uma plataforma de conscientização e mobilização para a preservação de um dos mais importantes patrimônios geológicos, arqueológicos e culturais de Goiás, localizado na divisa entre Rio Verde e Paraúna.",
        image: "https://i.postimg.cc/gJrxYgyq/68747470733a2f2f692e706f7374696d672e63632f78546758784377502f3364613234653566366163346631383837376430.jpg",
        hint: "bridge stone",
        link: "https://ponte-de-pedra.vercel.app/",
        specialLink: "https://www.change.org/p/salve-a-ponte-de-pedra-pch-prev%C3%AA-impacto-negativo-em-patrim%C3%B4nio-ambiental-e-arquiol%C3%B3gico?source_location=psf_petitions",
        specialLinkText: "Assine o Abaixo assinado",
        tags: ["Next.js", "TypeScript", "Vercel"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "Rádio CriAtiva — Web Rádio Descentralizada",
        description: "Plataforma web de rádio e streaming de áudio descentralizada criada para impulsionar a cultura independente, música urbana e produções underground sem intermediários.",
        image: "/radio-criativa.jpg",
        hint: "radio criativa web radio streaming player",
        link: "https://github.com/laranjaeragnarok2/Radio-CriAtiva",
        tags: ["Web Audio", "HTML5", "Cultura Urbana", "Streaming", "Open Source"],
        className: "",
        category: "Sites & Comercial"
    },
    {
        title: "JWildfire (Generative Art)",
        description: "Software multi-plataforma focado na criação e processamento de imagens, possivelmente fractais ou arte generativa. O JWildfire é uma aplicação baseada em Java que pode ser executada em diversos sistemas operacionais, incluindo Windows, macOS e Linux.",
        image: "https://raw.githubusercontent.com/laranjaeragnarok2/j-wildfire-8.50/master/lib/Captura%20de%20tela%202025-05-25%20043231.png",
        hint: "generative art",
        link: "https://github.com/laranjaeragnarok2/j-wildfire-8.50",
        tags: ["Java", "Arte Generativa", "Fractais"],
        className: "",
        category: "Sistemas & Produtos"
    },
    {
        title: "Liquid Glass React",
        description: "Este projeto é uma demonstração interativa do efeito \"liquid glass\" (vidro líquido/fosco) e de personalização de interface do usuário, construído com Next.js, React, ShadCN UI e Tailwind CSS. Explore como diferentes parâmetros visuais podem ser ajustados em tempo real para criar uma experiência de usuário moderna e atraente.",
        image: "https://w.wallhaven.cc/full/yq/wallhaven-yqj53x.png",
        hint: "liquid glass effect",
        link: "https://vidromorfismo.vercel.app/",
        tags: ["Next.js", "React", "ShadCN UI", "Tailwind CSS"],
        className: "",
        category: "Sites & Comercial"
    },

];

const videoProjects: VideoProject[] = [
    {
        title: "CI.DA.DE",
        description: "1. aglomeração humana localizada numa área geográfica. Ficha Técnica: Beat: Aquino, Mix/Master: Aquino, Fotografia/Shot: Horyu, Edição: Aquino, Produção: SENTINELAS",
        youtubeId: "eMHWmiX3nFo"
    },
    {
        title: "PAS.SA.DO",
        description: "1- Tempo Precedente: O período de tempo que ocorreu antes do presente momento. Ficha Técnica: beat: HORYU, shot: HORYU, edição: AQUINO, produção: AQUINO. sentinelas 2024",
        youtubeId: "Yu-46-_aAZ0"
    }
];

export default function Home() {
    return <PortfolioPage techProjects={techProjects} videoProjects={videoProjects} />;
}
