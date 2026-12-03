'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Send, CheckCircle, ArrowRight, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { whatsappLink } from '@/lib/whatsapp';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xojyqvej';

export default function IntakeSection() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('loading');
        const form = e.currentTarget;
        const data = new FormData(form);
        try {
            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' },
            });
            if (res.ok) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    }

    const inputClass = "w-full bg-background/60 border border-border/70 rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all";

    return (
        <section id="diagnostico" className="relative bg-card border-t border-border/50 py-20 sm:py-28 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--primary)/0.08),transparent_60%)] pointer-events-none" />
            <div className="container mx-auto px-4 relative">
                <div className="max-w-3xl mx-auto">
                    <Reveal>
                        <div className="text-center mb-12">
                            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-4">Vamos construir algo</p>
                            <h2 className="text-3xl md:text-5xl font-bold font-headline mb-5 tracking-tight">
                                Tem um projeto em mente?
                            </h2>
                            <p className="text-muted-foreground text-lg font-light max-w-xl mx-auto">
                                Conte-me sobre sua ideia. Respondo em até 24h com um diagnóstico inicial honesto e sem compromisso.
                            </p>
                        </div>
                    </Reveal>

                    {status === 'success' ? (
                        <Reveal>
                            <div className="flex flex-col items-center gap-4 py-16 text-center rounded-2xl border border-primary/20 bg-primary/5">
                                <div className="h-14 w-14 rounded-full bg-primary/15 flex items-center justify-center">
                                    <CheckCircle className="text-primary w-7 h-7" />
                                </div>
                                <p className="text-xl font-semibold font-headline">Mensagem recebida!</p>
                                <p className="text-muted-foreground">Vou responder em breve. Obrigado pelo contato.</p>
                            </div>
                        </Reveal>
                    ) : (
                        <Reveal delay={100}>
                            <form onSubmit={handleSubmit} className="relative rounded-2xl border border-border/60 bg-background/40 backdrop-blur-sm p-6 sm:p-8 shadow-[0_20px_60px_-30px_hsl(var(--primary)/0.2)] space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label htmlFor="nome" className="text-sm font-medium">Nome</label>
                                        <input id="nome" name="nome" required placeholder="Seu nome" className={inputClass} />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium">E-mail</label>
                                        <input id="email" name="email" type="email" required placeholder="voce@empresa.com" className={inputClass} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="tipo" className="text-sm font-medium">Tipo de projeto</label>
                                    <select id="tipo" name="tipo" required className={inputClass}>
                                        <option value="">Selecione...</option>
                                        <option value="landing-page">Landing Page / Site</option>
                                        <option value="sistema">Sistema / App</option>
                                        <option value="automacao">Automação / IA</option>
                                        <option value="design">Design / Branding</option>
                                        <option value="audiovisual">Audiovisual</option>
                                        <option value="outro">Outro</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="mensagem" className="text-sm font-medium">O que você precisa?</label>
                                    <textarea
                                        id="mensagem"
                                        name="mensagem"
                                        required
                                        rows={5}
                                        placeholder="Descreva brevemente seu projeto, objetivo ou problema..."
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>

                                {status === 'error' && (
                                    <p className="text-sm text-destructive">Algo deu errado. Tente novamente ou envie e-mail direto para <a href="mailto:1horyuarthur@gmail.com" className="underline">1horyuarthur@gmail.com</a>.</p>
                                )}

                                <div className="flex flex-col sm:flex-row gap-3 sm:items-center pt-2">
                                    <Button type="submit" size="lg" disabled={status === 'loading'} className="rounded-full px-8">
                                        {status === 'loading' ? 'Enviando...' : (<>Enviar mensagem <Send className="ml-2 h-4 w-4" /></>)}
                                    </Button>
                                    <a href="mailto:1horyuarthur@gmail.com" className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-2">
                                        ou mandar e-mail direto <ArrowRight className="h-4 w-4" />
                                    </a>
                                    <a
                                        href={whatsappLink('Olá, Arthur! Vi seu portfólio e quero conversar sobre um projeto.')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors px-2 py-2"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        Prefere WhatsApp? Chama aqui
                                    </a>
                                </div>
                            </form>
                        </Reveal>
                    )}
                </div>
            </div>
        </section>
    );
}
