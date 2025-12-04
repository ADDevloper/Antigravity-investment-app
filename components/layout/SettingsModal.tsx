"use client";

import { X, Moon, Sun, DollarSign, RefreshCw, Bell } from "lucide-react";
import { useState, useEffect } from "react";

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const [settings, setSettings] = useState({
        theme: "dark",
        currency: "USD",
        refreshRate: 30,
        notifications: true,
    });

    useEffect(() => {
        // Load settings from localStorage
        const saved = localStorage.getItem("app-settings");
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);

    const updateSetting = (key: string, value: any) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);
        localStorage.setItem("app-settings", JSON.stringify(newSettings));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="relative w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Settings</h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-white/5 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Theme */}
                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted">
                            <Moon className="h-4 w-4" />
                            Theme
                        </label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => updateSetting("theme", "dark")}
                                className={`flex-1 rounded-lg border px-4 py-2 text-sm transition-all ${settings.theme === "dark"
                                        ? "border-primary bg-primary/20 text-primary"
                                        : "border-border bg-card hover:bg-white/5"
                                    }`}
                            >
                                Dark
                            </button>
                            <button
                                onClick={() => updateSetting("theme", "light")}
                                className={`flex-1 rounded-lg border px-4 py-2 text-sm transition-all ${settings.theme === "light"
                                        ? "border-primary bg-primary/20 text-primary"
                                        : "border-border bg-card hover:bg-white/5"
                                    }`}
                            >
                                Light
                            </button>
                        </div>
                    </div>

                    {/* Currency */}
                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted">
                            <DollarSign className="h-4 w-4" />
                            Currency
                        </label>
                        <select
                            value={settings.currency}
                            onChange={(e) => updateSetting("currency", e.target.value)}
                            className="w-full rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                            <option value="USD">USD - US Dollar</option>
                            <option value="EUR">EUR - Euro</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="JPY">JPY - Japanese Yen</option>
                            <option value="INR">INR - Indian Rupee</option>
                        </select>
                    </div>

                    {/* Refresh Rate */}
                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted">
                            <RefreshCw className="h-4 w-4" />
                            Auto-Refresh Rate
                        </label>
                        <select
                            value={settings.refreshRate}
                            onChange={(e) => updateSetting("refreshRate", parseInt(e.target.value))}
                            className="w-full rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                            <option value={15}>Every 15 seconds</option>
                            <option value={30}>Every 30 seconds</option>
                            <option value={60}>Every 60 seconds</option>
                            <option value={300}>Every 5 minutes</option>
                        </select>
                    </div>

                    {/* Notifications */}
                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted">
                            <Bell className="h-4 w-4" />
                            Price Alerts
                        </label>
                        <button
                            onClick={() => updateSetting("notifications", !settings.notifications)}
                            className={`flex w-full items-center justify-between rounded-lg border px-4 py-2 transition-all ${settings.notifications
                                    ? "border-primary bg-primary/20"
                                    : "border-border bg-card hover:bg-white/5"
                                }`}
                        >
                            <span className="text-sm">
                                {settings.notifications ? "Enabled" : "Disabled"}
                            </span>
                            <div
                                className={`h-6 w-11 rounded-full transition-colors ${settings.notifications ? "bg-primary" : "bg-muted"
                                    }`}
                            >
                                <div
                                    className={`h-5 w-5 rounded-full bg-white transition-transform ${settings.notifications ? "translate-x-6" : "translate-x-0.5"
                                        } mt-0.5`}
                                />
                            </div>
                        </button>
                    </div>
                </div>

                <div className="mt-6 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-black hover:bg-primary/90 transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
