 "use client"
import React from 'react';
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import MethodSection from "@/components/sections/method-section";
import SkillsSection from "@/components/sections/skills-section";
import ExperienceSection from "@/components/sections/experience-section";
import PortfolioSection, { type Project } from "@/components/sections/portfolio-section";
import VideoSection, { type VideoProject } from "@/components/sections/video-section";
import IntakeSection from "@/components/sections/intake-section";
import FooterSection from './sections/footer-section';

interface PortfolioPageProps {
    techProjects: Project[];
    videoProjects: VideoProject[];
}

export default function PortfolioPage({ techProjects, videoProjects }: PortfolioPageProps) {
    return (
        <main className="bg-background text-foreground relative">
            <div className="pointer-events-none fixed inset-0 grain z-0" aria-hidden="true" />
            <div className="relative z-10">
                <HeroSection />
                <AboutSection />
                <MethodSection />
                <PortfolioSection techProjects={techProjects} />
                <ExperienceSection />
                <div id="criativo" className="scroll-mt-16">
                    <VideoSection projects={videoProjects} />
                    <SkillsSection />
                </div>
                <IntakeSection />
                <FooterSection />
            </div>
        </main>
    );
}
