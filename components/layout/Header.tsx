"use client";

import { Menu, PieChart, Settings, User, X } from "lucide-react";
import { useState } from "react";
import { SettingsModal } from "./SettingsModal";
import { ProfileModal } from "./ProfileModal";

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                            <PieChart className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-lg font-bold tracking-tight">GeminiInvest</span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
                        <a href="/" className="text-foreground hover:text-primary transition-colors">Dashboard</a>
                        <a href="/markets" className="hover:text-foreground transition-colors">Markets</a>
                        <a href="/news" className="hover:text-foreground transition-colors">News</a>
                        <a href="/portfolio" className="hover:text-foreground transition-colors">Portfolio</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSettingsOpen(true)}
                            className="hidden md:block rounded-full p-2 hover:bg-white/5 transition-colors"
                        >
                            <Settings className="h-5 w-5 text-muted" />
                        </button>
                        <button
                            onClick={() => setProfileOpen(true)}
                            className="hidden md:flex rounded-full bg-white/10 p-1 pr-3 items-center gap-2 hover:bg-white/20 transition-colors"
                        >
                            <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center">
                                <User className="h-4 w-4 text-primary" />
                            </div>
                            <span className="text-xs font-medium">Profile</span>
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden rounded-lg p-2 hover:bg-white/5 transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6 text-foreground" />
                            ) : (
                                <Menu className="h-6 w-6 text-foreground" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
                        <nav className="container mx-auto flex flex-col px-4 py-4 space-y-3">
                            <a href="/" className="text-foreground hover:text-primary transition-colors py-2">Dashboard</a>
                            <a href="/markets" className="text-muted hover:text-foreground transition-colors py-2">Markets</a>
                            <a href="/news" className="text-muted hover:text-foreground transition-colors py-2">News</a>
                            <a href="/portfolio" className="text-muted hover:text-foreground transition-colors py-2">Portfolio</a>
                            <div className="border-t border-border pt-3 mt-3 flex items-center gap-4">
                                <button
                                    onClick={() => setSettingsOpen(true)}
                                    className="rounded-full p-2 hover:bg-white/5 transition-colors"
                                >
                                    <Settings className="h-5 w-5 text-muted" />
                                </button>
                                <button
                                    onClick={() => setProfileOpen(true)}
                                    className="flex-1 rounded-full bg-white/10 p-2 flex items-center gap-2 hover:bg-white/20 transition-colors"
                                >
                                    <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center">
                                        <User className="h-4 w-4 text-primary" />
                                    </div>
                                    <span className="text-xs font-medium">Profile</span>
                                </button>
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
            <ProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
        </>
    );
}
