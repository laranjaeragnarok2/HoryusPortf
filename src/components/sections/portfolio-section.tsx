"use client"
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Film, Code, Github, X, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Reveal } from "@/components/reveal";

export type ProjectCategory = "Sites & Comercial" | "Sistemas & Produtos" | "IA & Automação";

export type Project = {
    title: string;
    description: string;
    image: string;
    hint: string;
    link: string;
    specialLink?: string;
    specialLinkText?: string;
    tags: string[];
    className: string;
    category: ProjectCategory;
    featured?: boolean;
    result?: string;
};

type AudiovisualProject = {
    title: string;
    images: { src: string; hint: string }[];
    span: string;
};

const audiovisualProjects: AudiovisualProject[] = [
    {
        title: "Stance Stickers Design",
        images: [
            { src: "https://raw.githubusercontent.com/laranjaeragnarok2/meu-portfolio-assets/refs/heads/main/Colab%20com%20a%20%40antinpc_clubObrigado%20pela%20confian%C3%A7a%20irm%C3%A3o%20%40hugoosousa%23carsticker%20%23customstickers%20%23.webp", hint: "car sticker" },
            { src: "/assets/projects/sticker1.jpg", hint: "street art" },
            { src: "/assets/projects/sticker2.jpg", hint: "car sticker night" }
        ], span: ""
    },
    {
        title: "Ensaio Streetwear 064 Camisetas",
        images: [
            { src: "/assets/projects/ensaio1.jpg", hint: "photo shoot" },
            { src: "/assets/projects/ensaio2.jpg", hint: "fashion model" },
            { src: "/assets/projects/ensaio3.jpg", hint: "fashion model outdoor" }
        ],
        span: "col-span-1"
    },
    {
        title: "Custom DarkLettering Vinil",
        images: [
            { src: "/assets/projects/dark1.jpg", hint: "custom lettering" },
            { src: "/assets/projects/dark2.jpg", hint: "vinyl sticker" }
        ],
        span: "col-span-1"
    },
    {
        title: "Clipe Musical - Passado",
        images: [
            { src: "https://raw.githubusercontent.com/laranjaeragnarok2/meu-portfolio-assets/main/Contemplem%20a%20fotografia%20por%20tr%C3%A1s%20de%20'%20P%20A%20S%20S%20A%20D%20O%20'%20um%20videoclipe%20do%20single%20do%20meu%20consagrado%20%20(1).jpg", hint: "music video" },
            { src: "https://raw.githubusercontent.com/laranjaeragnarok2/meu-portfolio-assets/main/Contemplem%20a%20fotografia%20por%20tr%C3%A1s%20de%20'%20P%20A%20S%20S%20A%20D%20O%20'%20um%20videoclipe%20do%20single%20do%20meu%20consagrado%20%20(2).jpg", hint: "singer" },
            { src: "https://raw.githubusercontent.com/laranjaeragnarok2/meu-portfolio-assets/main/Contemplem%20a%20fotografia%20por%20tr%C3%A1s%20de%20'%20P%20A%20S%20S%20A%20D%20O%20'%20um%20videoclipe%20do%20single%20do%20meu%20consagrado%20.jpg", hint: "music video set" }
        ],
        span: "col-span-1"
    },
    {
        title: "Bosque da Cultura",
        images: [
            { src: "https://i.postimg.cc/KYJLNkvj/IMG-1034-2.jpg", hint: "culture event" },
            { src: "https://i.postimg.cc/tTJ6mqY5/IMG-1028-2.jpg", hint: "outdoor concert" },
            { src: "https://i.postimg.cc/MKQ7Spt3/IMG-1018-2.jpg", hint: "people gathering" }
        ],
        span: "col-span-1"
    },
    {
        title: "Apresentações Musicais",
        images: [
            { src: "/assets/projects/apresen1.jpg", hint: "live music" },
            { src: "/assets/projects/apresen2.jpg", hint: "singer stage" },
            { src: "/assets/projects/apresen3.jpg", hint: "musician crowd" }
        ],
        span: "col-span-1"
    },
    {
        title: "Space Psicodelico",
        images: [
            { src: "https://i.postimg.cc/fR5jHg8M/IMG-9586.jpg", hint: "psychedelic space" },
            { src: "https://i.postimg.cc/WbLntZDc/IMG-9405.jpg", hint: "abstract art" },
            { src: "https://i.postimg.cc/fR5jHg8M/IMG-9586.jpg", hint: "colorful nebula" }
        ],
        span: "col-span-1"
    },
    {
        title: "Moon Effect",
        images: [
            { src: "https://i.postimg.cc/52tFt9mM/IMG-6140.jpg", hint: "moon effect" },
            { src: "https://i.postimg.cc/nc2DZ9Bk/IMG-6010-2.jpg", hint: "light flare" },
            { src: "https://i.postimg.cc/h49my5GN/IMG-5944.jpg", hint: "abstract light" }
        ],
        span: "col-span-1"
    },
];

const SectionTitle = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
    <div className="text-center mb-10">
        <Icon className="mx-auto h-11 w-11 text-primary mb-4" />
        <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">{description}</p>
    </div>
);

const CATEGORY_ORDER: ProjectCategory[] = ["Sites & Comercial", "Sistemas & Produtos", "IA & Automação"];

const ProjectCard = ({ item }: { item: Project }) => {
    const content = (
        <Card className="group h-full overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/40 hover:bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-12px_hsl(var(--primary)/0.25)]">
            <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    data-ai-hint={item.hint}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60" />
                <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-medium tracking-wide uppercase px-2 py-1 rounded-md bg-background/80 backdrop-blur text-foreground/80 border border-border/50">
                        {item.category}
                    </span>
                </div>
                {item.link && (
                    <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-background/80 backdrop-blur border border-border/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="h-4 w-4 text-foreground" />
                    </div>
                )}
            </div>
            <div className="p-4 sm:p-5 flex flex-col gap-3">
                <div className="space-y-1.5">
                    <CardTitle className="text-base sm:text-lg font-semibold leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                        {item.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.description}
                    </CardDescription>
                    {item.result && (
                        <p className="text-[11px] text-primary/90 font-medium leading-relaxed border-l border-primary/30 pl-2">
                            {item.result}
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/70 text-secondary-foreground/80">
                            {tag}
                        </span>
                    ))}
                    {item.tags.length > 3 && (
                        <span className="text-[11px] px-2 py-0.5 text-muted-foreground">+{item.tags.length - 3}</span>
                    )}
                </div>
                {!item.link && (
                    <span className="text-[11px] text-muted-foreground/70">Case interno</span>
                )}
            </div>
        </Card>
    );

    if (item.link) {
        return (
            <Link href={item.link} target="_blank" rel="noopener noreferrer" className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl">
                {content}
            </Link>
        );
    }
    return <div className="h-full">{content}</div>;
};

const MosaicCellContent = ({ project, onMouseEnter, onMouseLeave }: { project: AudiovisualProject; onMouseEnter?: () => void; onMouseLeave?: () => void; }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const stopInterval = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    useEffect(() => {
        stopInterval();
        if (project.images.length > 1) {
            const randomDelay = Math.random() * 4000 + 3000;
            intervalRef.current = setInterval(() => {
                setCurrentIndex(prev => (prev + 1) % project.images.length);
            }, randomDelay);
        }

        return () => stopInterval();
    }, [project.images]);

    return (
        <div
            className="relative overflow-hidden group h-full w-full cursor-pointer"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {project.images.map((image, index) => (
                <Image
                    key={index}
                    src={image.src}
                    alt={project.title}
                    fill
                    data-ai-hint={image.hint}
                    className={cn(
                        "object-cover w-full h-full transition-opacity duration-700 ease-in-out",
                        index === currentIndex ? 'opacity-100' : 'opacity-0'
                    )}
                />
            ))}

            <div className="absolute inset-0 bg-black/20 transition-all duration-300 group-hover:bg-black/50"></div>
            <div className="absolute bottom-0 left-0 p-4 transition-all duration-300 opacity-0 group-hover:opacity-100">
                <h3 className="font-bold text-white text-lg">{project.title}</h3>
            </div>
        </div>
    );
};

const MosaicCell = ({ project, onSelect }: { project: AudiovisualProject, onSelect: () => void }) => {
    return (
        <div className={cn(project.span, 'h-full')} onClick={onSelect}>
            <MosaicCellContent project={project} />
        </div>
    )
}

const AudiovisualMosaic = ({ projects, onProjectSelect }: { projects: AudiovisualProject[], onProjectSelect: (project: AudiovisualProject) => void }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[250px] gap-1">
        {projects.map((project, index) => (
            <MosaicCell key={index} project={project} onSelect={() => onProjectSelect(project)} />
        ))}
    </div>
);

const Lightbox = ({ project, open, onOpenChange }: { project: AudiovisualProject | null; open: boolean; onOpenChange: (open: boolean) => void }) => {
    if (!project) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl p-0 border-0 bg-transparent">
                <Carousel className="w-full">
                    <CarouselContent>
                        {project.images.map((image, index) => (
                            <CarouselItem key={index}>
                                <div className="relative aspect-video">
                                    <Image src={image.src} alt={`${project.title} - ${index + 1}`} fill className="object-contain" />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                </Carousel>
                <DialogClose className="absolute -top-2 -right-2 rounded-full bg-background/50 p-1 text-foreground opacity-100 hover:bg-background/80">
                    <X className="h-4 w-4" />
                </DialogClose>
            </DialogContent>
        </Dialog>
    );
};

interface PortfolioSectionProps {
    techProjects: Project[];
}

const INITIAL_VISIBLE_PROJECTS = 9;

export default function PortfolioSection({ techProjects }: PortfolioSectionProps) {
    const [activeCategory, setActiveCategory] = useState<"Todos" | ProjectCategory>("Todos");
    const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_PROJECTS);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<AudiovisualProject | null>(null);

    const handleProjectSelect = (project: AudiovisualProject) => {
        setSelectedProject(project);
        setLightboxOpen(true);
    };

    const categories = ["Todos", ...CATEGORY_ORDER.filter(c => techProjects.some(p => p.category === c))] as const;
    const filteredProjects = activeCategory === "Todos" ? techProjects : techProjects.filter(p => p.category === activeCategory);
    const projectsToShow = filteredProjects.slice(0, visibleCount);
    const hasMore = visibleCount < filteredProjects.length;

    useEffect(() => {
        setVisibleCount(INITIAL_VISIBLE_PROJECTS);
    }, [activeCategory]);

    return (
        <>
            <section id="portfolio" className="py-20 sm:py-28 space-y-24">
                <div className="bg-background">
                    <div className="container mx-auto px-4">
                        <Reveal>
                            <SectionTitle
                                icon={Code}
                                title="Projetos em Destaque"
                                description="Uma seleção de trabalhos em tecnologia, design e produto — do comercial ao técnico, com foco em resultado e experiência."
                            />
                        </Reveal>

                        <div className="flex flex-wrap justify-center gap-2 mb-8">
                            {categories.map((category) => {
                                const count = category === "Todos" ? techProjects.length : techProjects.filter(p => p.category === category).length;
                                const active = activeCategory === category;
                                return (
                                    <button
                                        key={category}
                                        onClick={() => setActiveCategory(category)}
                                        className={cn(
                                            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                                            active
                                                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                                : "bg-transparent text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                                        )}
                                    >
                                        {category}
                                        <span className={cn("ml-2 text-xs", active ? "text-primary-foreground/80" : "text-muted-foreground/70")}>{count}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                            {projectsToShow.map((item, i) => (
                                <div key={item.title} className="animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${Math.min(i, 8) * 40}ms`, animationFillMode: 'both' }}>
                                    <ProjectCard item={item} />
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
                            {hasMore && (
                                <Button onClick={() => setVisibleCount((c) => c + 6)} size="lg" variant="outline" className="min-w-[180px]">
                                    Ver mais {Math.min(6, filteredProjects.length - visibleCount)} projetos
                                </Button>
                            )}
                            <Button asChild size="lg" variant={hasMore ? "ghost" : "default"}>
                                <Link href="https://github.com/laranjaeragnarok2" target="_blank" rel="noopener noreferrer">
                                    <Github className="mr-2 h-4 w-4" />
                                    GitHub
                                </Link>
                            </Button>
                            <Button asChild size="lg" variant={hasMore ? "default" : "outline"}>
                                <Link
                                    href={whatsappLink('Olá, Arthur! Vi seus projetos no portfólio e quero conversar sobre algo parecido para o meu negócio.')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="mr-2 h-4 w-4" />
                                    Chamar no WhatsApp
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="bg-card">
                    <div className="container mx-auto px-4 py-16 sm:py-24">
                        <Reveal>
                            <SectionTitle
                                icon={Film}
                                title="Olhar Criativo"
                                description="Explorações visuais do mundo através de fotografia, vídeo e produção de experiências."
                            />
                        </Reveal>
                        <Reveal delay={100}>
                            <AudiovisualMosaic projects={audiovisualProjects} onProjectSelect={handleProjectSelect} />
                        </Reveal>
                    </div>
                </div>
            </section>
            <Lightbox project={selectedProject} open={lightboxOpen} onOpenChange={setLightboxOpen} />
        </>
    );
}
