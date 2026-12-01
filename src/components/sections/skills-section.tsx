import { Code, Palette, Server, Database, Cloud, Smartphone, AppWindow, Users, Megaphone, Clapperboard, Sparkles, SprayCan } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Reveal } from '@/components/reveal';

type SkillItem = {
    name: string;
    description: string;
};

const skillsData: {
    icon: React.ElementType;
    category: string;
    description: string;
    items: SkillItem[];
}[] = [
    {
        icon: Code,
        category: 'Frontend',
        description: 'Interfaces ricas, responsivas e com foco em experiência.',
        items: [
            { name: 'HTML5', description: 'Estruturação semântica para conteúdo acessível e otimizado para SEO.' },
            { name: 'CSS3', description: 'Layouts modernos, responsivos e animações fluidas.' },
            { name: 'JavaScript (ES6+)', description: 'Interatividade e dinamismo em aplicações web.' },
            { name: 'TypeScript', description: 'Tipagem estática para código mais robusto e manutenível.' },
            { name: 'React', description: 'Interfaces de usuário componentizadas e eficientes.' },
            { name: 'Next.js', description: 'Aplicações React com SSR, SSG e otimizações de performance.' },
            { name: 'Tailwind CSS', description: 'Estilização rápida e consistente com utility-first.' },
        ]
    },
    {
        icon: Server,
        category: 'Backend',
        description: 'Lógica de servidor, APIs e sistemas escaláveis.',
        items: [
            { name: 'Node.js', description: 'Ambiente de execução JavaScript no servidor.' },
            { name: 'PHP', description: 'Soluções web robustas e sistemas legados.' },
            { name: 'Python', description: 'Backends, automação e scripts versáteis.' },
            { name: 'Java', description: 'Aplicações corporativas e sistemas de grande porte.' },
        ]
    },
    {
        icon: Database,
        category: 'Bancos de Dados',
        description: 'Modelagem e gerenciamento de dados com segurança.',
        items: [
            { name: 'SQL', description: 'Linguagem padrão para bancos relacionais.' },
            { name: 'PostgreSQL', description: 'Banco relacional robusto e extensível.' },
            { name: 'MySQL', description: 'Gerenciamento confiável para aplicações web.' },
            { name: 'MongoDB', description: 'Banco NoSQL flexível para dados não estruturados.' },
            { name: 'Firebase', description: 'Plataforma com banco em tempo real e autenticação.' },
        ]
    },
    {
        icon: AppWindow,
        category: 'Ferramentas & Plataformas',
        description: 'Ecossistema para desenvolvimento, deploy e colaboração.',
        items: [
            { name: 'Git & GitHub', description: 'Versionamento e colaboração de código.' },
            { name: 'Vercel', description: 'Deploy e hospedagem para front-end moderno.' },
            { name: 'Linux', description: 'Ambiente estável para desenvolvimento e servidores.' },
        ]
    },
    {
        icon: Palette,
        category: 'Design & UX/UI',
        description: 'Soluções visuais bonitas, intuitivas e eficazes.',
        items: [
            { name: 'Figma', description: 'Prototipação e design de interfaces colaborativo.' },
            { name: 'Adobe Photoshop', description: 'Edição e manipulação de imagens.' },
            { name: 'Adobe Illustrator', description: 'Vetores e identidades visuais.' },
            { name: 'Design Responsivo', description: 'Experiência consistente em qualquer tela.' },
        ]
    },
    {
        icon: Sparkles,
        category: 'Audiovisual & Marketing',
        description: 'Conteúdo que engaja, informa e converte.',
        items: [
            { name: 'Adobe Premiere Pro', description: 'Edição de vídeo profissional.' },
            { name: 'Produção de Conteúdo', description: 'Criação do conceito à publicação.' },
            { name: 'Marketing Digital', description: 'Estratégias para presença online e conversão.' },
        ]
    }
];

export default function SkillsSection() {
    return (
        <section id="habilidades" className="relative py-20 sm:py-28 bg-card border-y border-border/50 overflow-hidden">
            <div className="absolute inset-0 ambient-grid opacity-40 pointer-events-none" />
            <div className="absolute -left-24 top-1/2 h-64 w-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4 relative">
                <Reveal>
                    <div className="max-w-2xl mx-auto text-center mb-14">
                        <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-4">Caixa de ferramentas</p>
                        <h2 className="text-3xl md:text-5xl font-bold font-headline mb-5 tracking-tight">Habilidades &amp; Ferramentas</h2>
                        <p className="text-muted-foreground text-lg font-light">
                            A combinação certa de técnica, design e estratégia para construir ecossistemas digitais com identidade.
                        </p>
                    </div>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {skillsData.map((skill, i) => (
                        <Reveal key={skill.category} delay={i * 60}>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <button className="w-full h-full text-left group relative rounded-2xl border border-border/60 bg-background/60 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_40px_-16px_hsl(var(--primary)/0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-500" />
                                        <div className="flex items-start gap-4">
                                            <div className="bg-primary/10 text-primary p-3 rounded-xl shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                                                <skill.icon className="w-5 h-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="text-lg font-semibold font-headline mb-1 group-hover:text-primary transition-colors">{skill.category}</h3>
                                                <p className="text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
                                                <p className="mt-3 text-xs text-primary/80 font-medium">{skill.items.length} ferramentas →</p>
                                            </div>
                                        </div>
                                    </button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80 border-border/60 bg-popover/95 backdrop-blur">
                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <h4 className="font-semibold leading-none">{skill.category}</h4>
                                            <p className="text-sm text-muted-foreground">Clique fora para fechar.</p>
                                        </div>
                                        <ul className="space-y-2.5 max-h-72 overflow-auto pr-1">
                                            {skill.items.map(item => (
                                                <li key={item.name} className="text-sm">
                                                    <span className="font-medium text-foreground">{item.name}</span>
                                                    <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">{item.description}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
