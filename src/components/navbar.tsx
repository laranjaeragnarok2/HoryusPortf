"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Início", href: "#inicio" },
        { name: "Sobre", href: "#sobre" },
        { name: "Método", href: "#metodo" },
        { name: "Projetos", href: "#portfolio" },
        { name: "Criativo", href: "#criativo" },
        { name: "Trajetória", href: "#experiencia" },
    ];

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header
            className={cn(
                "fixed top-0 inset-x-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/75 backdrop-blur-xl border-b border-border/50 shadow-[0_1px_30px_-12px_hsl(var(--primary)/0.2)] py-3"
                    : "bg-transparent border-b border-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="#inicio" onClick={(e) => scrollToSection(e, "#inicio")} className="font-headline font-bold text-xl tracking-tight">
                    Horyu<span className="text-primary">.</span>
                </Link>

                <nav className="hidden md:flex gap-1 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/40"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Falar no WhatsApp"
                        className="ml-2 h-9 w-9 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                    >
                        <MessageCircle size={16} />
                    </Link>
                    <Button asChild size="sm" className="ml-3 rounded-full px-5">
                        <Link href="#diagnostico" onClick={(e) => scrollToSection(e, "#diagnostico")}>Diagnóstico</Link>
                    </Button>
                </nav>

                <button
                    className="md:hidden p-2 text-foreground rounded-md hover:bg-accent/40 transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Menu"
                >
                    {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/50 px-4 py-4 space-y-1 shadow-lg">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/30 rounded-md transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-2 px-3 space-y-2">
                        <Button asChild size="sm" className="w-full rounded-full">
                            <Link href="#diagnostico" onClick={(e) => scrollToSection(e, "#diagnostico")}>Iniciar Diagnóstico</Link>
                        </Button>
                        <Button asChild size="sm" variant="outline" className="w-full rounded-full">
                            <Link href={whatsappLink()} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
                                <MessageCircle className="mr-2 h-4 w-4" />
                                Chamar no WhatsApp
                            </Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}
