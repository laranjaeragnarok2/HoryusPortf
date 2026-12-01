"use client"
import React from 'react';
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Video } from 'lucide-react';
import { Reveal } from '@/components/reveal';

export type VideoProject = {
    title: string;
    description: string;
    youtubeId: string;
};

const SectionTitle = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
    <div className="text-center mb-12">
        <Icon className="mx-auto h-11 w-11 text-primary mb-4" />
        <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">{description}</p>
    </div>
);

const VideoPlayer = ({ youtubeId, title }: { youtubeId: string, title: string }) => (
    <div className="aspect-video overflow-hidden rounded-2xl border border-border/60 bg-black shadow-lg shadow-black/20 ring-1 ring-white/5">
        <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="w-full h-full"
        ></iframe>
    </div>
);

interface VideoSectionProps {
    projects: VideoProject[];
}

export default function VideoSection({ projects }: VideoSectionProps) {
    return (
        <section id="videos" className="relative py-20 sm:py-28 bg-background overflow-hidden">
            <div className="absolute inset-0 ambient-grid opacity-30 pointer-events-none" />
            <div className="container mx-auto px-4 relative">
                <Reveal>
                    <SectionTitle
                        icon={Video}
                        title="Narrativas em Movimento"
                        description="Produções audiovisuais que contam histórias, capturam momentos e exploram novas estéticas."
                    />
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <Reveal key={index} delay={index * 100}>
                            <div className="group">
                                <VideoPlayer youtubeId={project.youtubeId} title={project.title} />
                                <div className="mt-5 px-1">
                                    <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">{project.title}</CardTitle>
                                    <CardDescription className="mt-2 text-sm leading-relaxed">{project.description}</CardDescription>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
