import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Instagram, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/reveal';

export default function AboutSection() {
    return (
        <section id="sobre" className="relative bg-card py-20 sm:py-28 border-y border-border/50 overflow-hidden">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-5 gap-10 lg:gap-16 items-center">
                    <Reveal className="md:col-span-2">
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group border border-primary/15 shadow-2xl shadow-primary/5">
                             <Image
                                src="https://i.ibb.co/DSMjdWF/image.jpg"
                                alt="Horyu Arthur"
                                fill
                                data-ai-hint="portrait developer"
                                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                style={{ filter: 'contrast(1.05) saturate(0.95)' }}
                            />
                             <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-70"></div>
                        </div>
                    </Reveal>
                    <Reveal className="md:col-span-3" delay={100}>
                        <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-5">A Mente por trás do Guia</p>
                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-headline leading-[1.1]">
                            Não projeto apenas interfaces. <br />
                            <span className="text-muted-foreground italic font-light">Projeto liberdade.</span>
                        </h3>
                        <div className="prose prose-invert prose-lg max-w-none text-muted-foreground/85 space-y-5 font-light leading-relaxed">
                            <p>
                                Acredito que a tecnologia deve ser invisível, orgânica e soberana. Minha missão é garantir que a visão dos líderes não seja limitada pela técnica, mas impulsionada por ela.
                            </p>
                            <p>
                                Unindo o rigor da <strong className="text-foreground/90 font-medium">engenharia de software</strong>, a precisão do <strong className="text-foreground/90 font-medium">design estratégico</strong> e a alma da <strong className="text-foreground/90 font-medium">produção audiovisual</strong>, eu ajudo negócios a construírem seus próprios ecossistemas.
                            </p>
                            <p className="text-primary/90 font-medium border-l-2 border-primary/40 pl-4">
                                No final, meu trabalho não é sobre código. É sobre raízes que sustentam o crescimento.
                            </p>
                        </div>
                        <div className="mt-10 flex flex-wrap gap-3">
                             <Button asChild size="lg" className="rounded-full px-7 font-semibold">
                                <Link href="#diagnostico">
                                    Iniciar meu diagnóstico <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                             <Button asChild variant="outline" size="lg" className="rounded-full px-7">
                                <Link href="https://www.instagram.com/horyu.multimedia/" target="_blank" rel="noopener noreferrer">
                                    <Instagram className="mr-2 h-4 w-4" />
                                    Acompanhar Jornada
                                </Link>
                            </Button>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
