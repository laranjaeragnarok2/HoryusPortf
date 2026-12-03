import Link from 'next/link';
import { Github, Linkedin, Instagram, Mail, ArrowUpRight, MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/whatsapp';

export default function FooterSection() {
    const currentYear = new Date().getFullYear();

    const socials = [
        { href: whatsappLink(), icon: MessageCircle, label: "WhatsApp" },
        { href: "https://www.instagram.com/horyu.multimedia/", icon: Instagram, label: "Instagram" },
        { href: "https://github.com/laranjaeragnarok2", icon: Github, label: "GitHub" },
        { href: "https://www.linkedin.com/in/arthur-horyu-128933363/", icon: Linkedin, label: "LinkedIn" },
        { href: "mailto:1horyuarthur@gmail.com", icon: Mail, label: "Email" },
    ];

    return (
        <footer className="relative bg-background text-foreground border-t border-border/50 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,hsl(var(--primary)/0.06),transparent_55%)] pointer-events-none" />
            <div className="container mx-auto px-4 py-14 relative">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
                    <div className="max-w-md">
                        <p className="font-headline text-2xl md:text-3xl font-bold tracking-tight mb-3">
                            Tecnologia com alma.<br />
                            <span className="text-muted-foreground font-light italic">Estratégia com raízes.</span>
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Projetando ecossistemas digitais que unem engenharia, design e narrativa para gerar impacto real.
                        </p>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-4">
                        <div className="flex items-center gap-3">
                            {socials.map(({ href, icon: Icon, label }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    target={href.startsWith('http') ? '_blank' : undefined}
                                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    aria-label={label}
                                    className="h-10 w-10 rounded-full border border-border/60 bg-card/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                                >
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                        <Link href="#diagnostico" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                            Iniciar um projeto <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-muted-foreground">
                    <p>&copy; {currentYear} Horyu Arthur. Todos os direitos reservados.</p>
                    <p className="tracking-wide uppercase text-muted-foreground/60">Rio Verde, Brasil</p>
                </div>
            </div>
        </footer>
    );
}
