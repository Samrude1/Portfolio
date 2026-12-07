"use client";

import Section from "./Section";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Palette, FileDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <Section id="contact" className="py-32">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto text-center"
            >
                <span
                    className="tracking-widest text-sm font-medium mb-4 block"
                    style={{ color: 'var(--primary)' }}
                >
                    AI ENGINEERING & ARCHITECTURE • 2026
                </span>
                <h2
                    className="text-4xl md:text-6xl font-light mb-8"
                    style={{ color: 'var(--foreground)' }}
                >
                    Ready to build the future?
                </h2>
                <p
                    className="text-xl mb-12 max-w-2xl mx-auto opacity-80"
                    style={{ color: 'var(--foreground)' }}
                >
                    Focused on Technical Architecture, AI Integration, and Full-Stack Development. Always happy to connect, exchange ideas, and talk about intelligent systems.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center flex-wrap">
                    <Link
                        href="https://www.linkedin.com/in/sami-rautanen-022095325"
                        target="_blank"
                        className="px-8 py-4 font-medium rounded-full transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg hover:shadow-xl"
                        style={{
                            backgroundColor: 'var(--primary)',
                            color: '#ffffff'
                        }}
                    >
                        <Linkedin size={20} />
                        Connect on LinkedIn
                    </Link>
                    <Link
                        href="https://github.com/Samrude1"
                        target="_blank"
                        className="px-8 py-4 border font-medium rounded-full transition-all hover:scale-105 active:scale-95 hover:bg-white/5 flex items-center gap-2"
                        style={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--foreground)',
                            borderColor: 'var(--border)'
                        }}
                    >
                        <Github size={20} />
                        View GitHub
                    </Link>
                    <Link
                        href="mailto:samrude1@outlook.com"
                        className="px-8 py-4 border font-medium rounded-full transition-all hover:scale-105 active:scale-95 hover:bg-white/5 flex items-center gap-2"
                        style={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--foreground)',
                            borderColor: 'var(--border)'
                        }}
                    >
                        <Mail size={20} />
                        Send an Email
                    </Link>
                    <a
                        href="/cv-sami-rautanen.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 border font-medium rounded-full transition-all hover:scale-105 active:scale-95 hover:bg-white/5 flex items-center gap-2"
                        style={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--foreground)',
                            borderColor: 'var(--border)'
                        }}
                    >
                        <FileDown size={20} />
                        View CV
                    </a>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-16 pt-12 border-t max-w-lg mx-auto flex flex-col items-center gap-4"
                    style={{ borderColor: 'var(--border)' }}
                >
                    <p className="text-xs tracking-[0.2em] font-semibold opacity-75" style={{ color: 'var(--foreground)' }}>
                        ALSO EXPLORE
                    </p>
                    <Link
                        href="https://www.artstation.com/samrude"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group px-6 py-3.5 border font-medium rounded-full transition-all duration-200 hover:scale-105 active:scale-95 hover:border-primary hover:shadow-md flex items-center gap-2.5"
                        style={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--foreground)',
                            borderColor: 'var(--border)'
                        }}
                    >
                        <Palette size={18} style={{ color: 'var(--primary)' }} />
                        <span>ArtStation — 3D Art &amp; Design</span>
                        <ArrowUpRight size={16} className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                </motion.div>
            </motion.div>
        </Section>
    );
}
