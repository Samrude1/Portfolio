"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

export type ProjectStatus = "Live" | "In Development" | string;

export interface ProjectItem {
    title: string;
    status: ProjectStatus;
    description: string;
    tags: string[];
    link?: string;
    cta: string;
    image: string;
    linkDescription: string;
    github?: string;
}

interface ProjectCardProps {
    project: ProjectItem;
    index: number;
}

const ACTION_BUTTON_BASE_CLASS =
    "flex-1 min-w-0 inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const PRIMARY_BUTTON_CLASS = `${ACTION_BUTTON_BASE_CLASS} group/primary bg-primary text-white border border-primary hover:brightness-110 hover:border-accent shadow-sm hover:shadow-md hover:shadow-primary/20`;

const SECONDARY_BUTTON_CLASS = `${ACTION_BUTTON_BASE_CLASS} group/secondary bg-background text-foreground border border-foreground/20 hover:border-primary hover:text-primary hover:bg-surface-hover shadow-xs hover:shadow-sm`;

export default function ProjectCard({ project, index }: ProjectCardProps) {
    const isLive = project.status === "Live";
    const hasLiveDemo = Boolean(project.link && project.link !== project.github);
    const repoUrl = project.github || (!hasLiveDemo ? project.link : undefined);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="h-full"
        >
            <div
                className="group relative p-4 rounded-2xl border transition-all duration-300 flex flex-col h-full hover:shadow-lg hover:border-primary/50"
                style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                }}
            >
                <div className="relative z-10 flex flex-col h-full">
                    {/* Thumbnail */}
                    <div className="relative w-full aspect-video mb-4 rounded-xl overflow-hidden">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Status Badge */}
                        <div className="absolute top-3 right-3 z-10">
                            <span
                                className={`text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border backdrop-blur-md ${
                                    isLive
                                        ? "bg-primary border-primary text-white shadow-[0_0_12px_rgba(0,102,204,0.6)]"
                                        : project.status === "Open Source"
                                        ? "bg-emerald-600/90 border-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                                        : "bg-amber-500/90 border-amber-400 text-white shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                                }`}
                            >
                                {project.status?.toUpperCase()}
                            </span>
                        </div>
                    </div>

                    {/* Header */}
                    <h3
                        className="text-2xl font-medium mb-3 group-hover:text-primary transition-colors"
                        style={{ color: "var(--foreground)" }}
                    >
                        {project.title}
                    </h3>

                    {/* Description */}
                    <p
                        className="text-lg mb-4 leading-relaxed opacity-90 flex-grow"
                        style={{ color: "var(--foreground)" }}
                    >
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-xs px-2.5 py-1 rounded-md border font-medium opacity-80"
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    backgroundColor: "var(--surface-hover)",
                                    color: "var(--foreground)",
                                    borderColor: "var(--border)",
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Bottom Action Buttons */}
                    {(hasLiveDemo || repoUrl) && (
                        <div
                            className="mt-auto pt-4 border-t flex items-center gap-2"
                            style={{ borderColor: "var(--border)" }}
                        >
                            {hasLiveDemo && project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={`${project.cta} — ${project.linkDescription}`}
                                    aria-label={`${project.cta} (${project.linkDescription}, opens in new tab)`}
                                    className={PRIMARY_BUTTON_CLASS}
                                >
                                    <span className="truncate">{project.cta}</span>
                                    <ArrowUpRight
                                        size={14}
                                        strokeWidth={2.25}
                                        className="shrink-0 transition-transform duration-200 group-hover/primary:translate-x-0.5 group-hover/primary:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                </a>
                            )}

                            {repoUrl && (
                                <a
                                    href={repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={`View ${project.title} GitHub repository & architecture docs`}
                                    aria-label={
                                        hasLiveDemo
                                            ? `View ${project.title} source code and architecture documentation on GitHub (opens in new tab)`
                                            : `View ${project.title} repository and documentation on GitHub (opens in new tab)`
                                    }
                                    className={hasLiveDemo ? SECONDARY_BUTTON_CLASS : PRIMARY_BUTTON_CLASS}
                                >
                                    <Github size={14} className="shrink-0" aria-hidden="true" />
                                    <span className="truncate">
                                        {hasLiveDemo ? "Source & Docs" : project.cta || "View Repo & Docs"}
                                    </span>
                                    <ArrowUpRight
                                        size={14}
                                        strokeWidth={2.25}
                                        className={
                                            hasLiveDemo
                                                ? "shrink-0 transition-transform duration-200 group-hover/secondary:translate-x-0.5 group-hover/secondary:-translate-y-0.5"
                                                : "shrink-0 transition-transform duration-200 group-hover/primary:translate-x-0.5 group-hover/primary:-translate-y-0.5"
                                        }
                                        aria-hidden="true"
                                    />
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
