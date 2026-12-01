import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

const experiences = [
    {
        role: "TechLead & Diretor Criativo",
        company: "Ferdinan MSP Group",
        period: "2026",
        description: "Implementação de um hub de crescimento B2B focado em autoridade visual e conversão inteligente. O sistema conta com um 'AI Concierge' via Google Genkit (Gemini API) para qualificação automatizada de ICP, além de um motor de geração de propostas comerciais em PDF.",
        tags: ["AI Concierge", "Genkit", "Business Intelligence", "UI/UX Premium"]
    },
    {
        role: "Líder de Projeto Web e Desenvolvedor Full-Stack",
        company: "Instituto Guardião das Abelhas",
        period: "2025",
        description: "Além de desenvolver a landing page alinhada à causa, atuei como publicitário e planejei uma estratégia de comunicação digital que tem gerado excelentes resultados e engajamento para a preservação de abelhas nativas.",
        tags: ["Next.js", "TypeScript", "Vercel", "Estratégia Digital", "Publicidade"]
    },
    {
        role: "Designer Gráfico Sênior & Gerente de Projetos",
        company: "Smart Print Rio Verde",
        period: "2025",
        description: "Responsável pelo gerenciamento de projetos gráficos, garantindo o fluxo de produção, prazos e qualidade. Atuo diretamente no atendimento e consultoria ao cliente, desde a captação do briefing até a entrega final.",
        tags: ["Gestão de Projetos", "Design Gráfico", "Atendimento ao Cliente"]
    },
    {
        role: "Estrategista Digital & Desenvolvedor Web",
        company: "Atuação para Campanha Política",
        period: "2024",
        description: "Atuei na linha de frente da comunicação digital, sendo responsável pelo web design de landing pages e pela gestão de conteúdo para redes sociais, focando em performance e engajamento.",
        tags: ["Web Design", "Marketing Político", "Redes Sociais"]
    },
    {
        role: "Gerente de Mídia & Videomaker",
        company: "Agência de Mídia Regional",
        period: "2022 — 2024",
        description: "Liderei a produção de conteúdo audiovisual e multimídia para clientes da região, gerenciando projetos do briefing à pós-produção. Coordenei cronogramas de mídia e entregas.",
        tags: ["Gestão de Mídia", "Audiovisual", "Gestão de Projetos"]
    },
    {
        role: "Produtor Cultural & Artista",
        company: "Coletivo Sentinelas",
        period: "2023 — Presente",
        description: "Idealizador e produtor executivo de projetos culturais, como o evento 'Bosque da Cultura'. Atuo na articulação de artistas, logística e divulgação.",
        tags: ["Produção Cultural", "Gestão de Eventos", "Direção Artística"]
    }
];

export default function ExperienceSection() {
    return (
        <section id="experiencia" className="relative py-20 sm:py-28 bg-background overflow-hidden">
            <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4">
                <Reveal>
                    <div className="max-w-2xl mx-auto text-center mb-14">
                        <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-4">Trajetória</p>
                        <h2 className="text-3xl md:text-5xl font-bold font-headline mb-5 tracking-tight">Experiência Profissional</h2>
                        <p className="text-muted-foreground text-lg font-light">
                            Uma jornada híbrida entre tecnologia, design e cultura — com foco em impacto real.
                        </p>
                    </div>
                </Reveal>

                <div className="relative max-w-4xl mx-auto">
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent md:-translate-x-px" />
                    <div className="space-y-8">
                        {experiences.map((exp, index) => {
                            const left = index % 2 === 0;
                            return (
                                <Reveal key={index} delay={index * 70}>
                                    <div className={`relative md:flex ${left ? 'md:justify-start' : 'md:justify-end'}`}>
                                        <div className="absolute left-4 md:left-1/2 top-7 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_4px_hsl(var(--background)),0_0_0_5px_hsl(var(--primary)/0.4)] -translate-x-[5px] md:-translate-x-1.5" />
                                        <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${left ? 'md:pr-0' : 'md:pl-0'}`}>
                                            <div className="group relative rounded-2xl border border-border/60 bg-card/70 backdrop-blur-sm p-6 transition-all duration-300 hover:border-primary/35 hover:shadow-[0_10px_40px_-20px_hsl(var(--primary)/0.35)]">
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                                                    <span className="text-xs font-semibold tracking-widest uppercase text-primary">{exp.period}</span>
                                                    <span className="text-muted-foreground/40">•</span>
                                                    <span className="text-sm text-muted-foreground">{exp.company}</span>
                                                </div>
                                                <h3 className="text-xl font-bold font-headline leading-snug mb-3 group-hover:text-primary transition-colors">{exp.role}</h3>
                                                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{exp.description}</p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {exp.tags.map(tag => (
                                                        <Badge key={tag} variant="secondary" className="text-[11px] font-normal bg-secondary/60">{tag}</Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
