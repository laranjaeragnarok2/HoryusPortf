import { Sprout, Layers, TrendingUp, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { Reveal, Stagger, StaggerItem } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { whatsappLink } from '@/lib/whatsapp';

const steps = [
  {
    icon: Sprout,
    phase: '01',
    title: 'Raiz',
    subtitle: 'Diagnóstico & estratégia',
    description: 'Entendo o terreno: negócio, público, objetivos e gargalos. Antes de desenhar ou codar, alinhamos a direção certa para crescer com consistência.',
  },
  {
    icon: Layers,
    phase: '02',
    title: 'Estrutura',
    subtitle: 'Design & construção',
    description: 'Transformo estratégia em ecossistema digital: identidade, UX, código e conteúdo trabalhando juntos — com performance, clareza e personalidade.',
  },
  {
    icon: TrendingUp,
    phase: '03',
    title: 'Crescimento',
    subtitle: 'Lançamento & evolução',
    description: 'Publicar é só o começo. Acompanho resultados, ajusto rotas e fortaleço a presença digital para que o projeto gere frutos de forma contínua.',
  },
];

export default function MethodSection() {
  return (
    <section id="metodo" className="relative py-20 sm:py-28 bg-background overflow-hidden">
      <div className="absolute inset-0 ambient-grid opacity-25 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl pointer-events-none organic-blob" />
      <div className="container mx-auto px-4 relative">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary mb-4">Como trabalho</p>
            <h2 className="text-3xl md:text-5xl font-bold font-headline mb-5 tracking-tight">Raízes que sustentam o crescimento</h2>
            <p className="text-muted-foreground text-lg font-light">
              Um processo simples, estratégico e humano — da ideia ao ecossistema digital vivo.
            </p>
          </div>
        </Reveal>

        <Stagger className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step) => (
            <StaggerItem key={step.phase} className="h-full">
              <div className="group relative h-full rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-7 transition-all duration-300 hover:border-primary/35 hover:-translate-y-1 hover:shadow-[0_16px_50px_-20px_hsl(var(--primary)/0.3)]">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono tracking-widest text-muted-foreground/60">{step.phase}</span>
                </div>
                <h3 className="text-2xl font-bold font-headline mb-1">{step.title}</h3>
                <p className="text-sm text-primary/80 font-medium mb-3">{step.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={150}>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link
                href={whatsappLink('Olá, Arthur! Quero entender como seria o diagnóstico do meu projeto.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Começar pelo diagnóstico no WhatsApp
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
