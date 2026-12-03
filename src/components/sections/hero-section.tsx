"use client";
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, ArrowDown, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { whatsappLink } from '@/lib/whatsapp';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function HeroSection() {
    const ref = useRef<HTMLElement | null>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
    const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
    const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);


    return (
        <section
            ref={ref}
            id="inicio"
            className="relative min-h-[100svh] flex flex-col items-center justify-center text-left p-6 md:p-12 overflow-hidden bg-[#081208]"
        >
            <motion.div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-75 will-change-transform"
                style={{ backgroundImage: 'url(/background-hero.jpeg)', y: reduce ? 0 : bgY, scale: 1.05 }}
            />
            <motion.div style={{ y: reduce ? 0 : glowY }} className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,hsl(var(--primary)/0.20),transparent_55%),radial-gradient(ellipse_at_70%_80%,hsl(var(--primary)/0.10),transparent_50%)] z-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/45 to-background z-0" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.07)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.07)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)] z-0" />

            <motion.div style={{ opacity: reduce ? 1 : fade }} className="relative z-10 max-w-5xl w-full mx-auto">
                <motion.p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-primary tracking-[0.25em] uppercase mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <span className="h-px w-8 bg-primary/60" />
                    Horyu Arthur — Estrategista & Desenvolvedor
                </motion.p>

                <div className="overflow-hidden mb-8">
                    <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight font-headline leading-[0.95] animate-in fade-in slide-in-from-bottom-4 duration-700">
                        Tecnologia com alma.
                        <br />
                        <span className="text-muted-foreground/60 italic font-light">Estratégia com raízes.</span>
                    </motion.h1>
                </div>

                <motion.div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed font-light">
                        Construindo ecossistemas digitais que respiram, evoluem e geram impacto autêntico para o seu negócio.
                    </p>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                        <Button asChild size="lg" className="rounded-full px-8 py-6 text-base font-semibold shadow-[0_0_30px_-8px_hsl(var(--primary)/0.6)] hover:shadow-[0_0_40px_-6px_hsl(var(--primary)/0.75)] transition-shadow">
                            <Link href="#diagnostico">Cultivar meu Projeto</Link>
                        </Button>
                        <Link
                            href="#portfolio"
                            className="group inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] font-semibold text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Ver Portfólio
                            <ArrowDown className="h-4 w-4 rotate-[-90deg] group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center gap-5 text-muted-foreground">
                        <Link href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-primary transition-colors"><MessageCircle size={18} /></Link>
                        <Link href="https://github.com/laranjaeragnarok2" target="_blank" aria-label="GitHub" className="hover:text-primary transition-colors"><Github size={18} /></Link>
                        <Link href="https://www.linkedin.com/in/arthur-horyu-128933363/" target="_blank" aria-label="LinkedIn" className="hover:text-primary transition-colors"><Linkedin size={18} /></Link>
                        <Link href="mailto:1horyuarthur@gmail.com" aria-label="Email" className="hover:text-primary transition-colors"><Mail size={18} /></Link>
                        <span className="h-px w-12 bg-border" />
                        <span className="text-xs tracking-widest uppercase text-muted-foreground/60">Rio Verde, BR</span>
                    </div>
                </motion.div>
            </motion.div>

            <div className="absolute left-6 bottom-12 hidden md:block z-20">
                <p className="text-[9px] uppercase tracking-[0.6em] text-muted-foreground/35 [writing-mode:vertical-rl] rotate-180 font-medium">
                    EST. 2026 — ORGANIC DIGITAL DESIGN
                </p>
            </div>

            <motion.div
                aria-hidden
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-foreground/50"
                animate={reduce ? undefined : { y: [0, 6, 0] }}
                transition={reduce ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
                <ArrowDown className="h-5 w-5" />
            </motion.div>
        </section>
    );
}
