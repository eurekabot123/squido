'use client';

import React, { useState, useMemo } from 'react';
import { imageModels } from '@/data/models/image';
import { videoModels } from '@/data/models/video';
import Footer from '@/components/Footer';
import { ChevronDown, X } from 'lucide-react';

export default function AIModelPage() {
    const [activeTab, setActiveTab] = useState<'image' | 'video'>('image');

    // Filter states
    const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
    const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>([]);
    const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
    const [showProviderDropdown, setShowProviderDropdown] = useState(false);
    const [showCapabilityDropdown, setShowCapabilityDropdown] = useState(false);
    const [showSpecialtyDropdown, setShowSpecialtyDropdown] = useState(false);

    // Get current models based on active tab
    const currentModels = activeTab === 'image' ? imageModels : videoModels;

    // Extract unique providers
    const providers = useMemo(() => {
        const providerSet = new Set(currentModels.map(m => m.provider.id));
        return Array.from(providerSet).map(id => {
            const model = currentModels.find(m => m.provider.id === id);
            return model!.provider;
        });
    }, [currentModels]);

    // Extract unique capabilities
    const capabilities = useMemo(() => {
        const capSet = new Set(currentModels.flatMap(m => m.capabilities));
        return Array.from(capSet);
    }, [currentModels]);

    // Extract unique specialties
    const specialties = useMemo(() => {
        const specSet = new Set(
            currentModels
                .filter(m => m.specialties)
                .flatMap(m => m.specialties!)
        );
        return Array.from(specSet);
    }, [currentModels]);

    // Toggle filter selection
    const toggleProvider = (providerId: string) => {
        setSelectedProviders(prev =>
            prev.includes(providerId)
                ? prev.filter(p => p !== providerId)
                : [...prev, providerId]
        );
    };

    const toggleCapability = (capability: string) => {
        setSelectedCapabilities(prev =>
            prev.includes(capability)
                ? prev.filter(c => c !== capability)
                : [...prev, capability]
        );
    };

    const toggleSpecialty = (specialty: string) => {
        setSelectedSpecialties(prev =>
            prev.includes(specialty)
                ? prev.filter(s => s !== specialty)
                : [...prev, specialty]
        );
    };

    // Clear all filters
    const clearFilters = () => {
        setSelectedProviders([]);
        setSelectedCapabilities([]);
        setSelectedSpecialties([]);
    };

    const hasActiveFilters = selectedProviders.length > 0 || selectedCapabilities.length > 0 || selectedSpecialties.length > 0;

    return (
        <div className="flex flex-col min-h-screen bg-black text-white">

            {/* Sticky Toolbar */}
            <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
                <div className="container mx-auto px-4 py-3 md:py-4">
                    <div className="flex items-center justify-between gap-3 md:gap-4 flex-wrap">

                        {/* Left: Tab Switcher */}
                        <div className="flex bg-zinc-900/50 rounded-lg p-1 border border-white/10 w-full sm:w-auto">
                            <button
                                onClick={() => setActiveTab('image')}
                                className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-2.5 rounded-md font-medium transition-all text-sm sm:text-base ${activeTab === 'image'
                                    ? 'bg-squido-prime text-white shadow-lg shadow-squido-prime/20'
                                    : 'text-gray-400 hover:text-gray-200'
                                    }`}
                            >
                                <span className="hidden sm:inline">Image Models</span>
                                <span className="sm:hidden">Image</span>
                                <span className="ml-1 sm:ml-2 text-xs opacity-60">({imageModels.length})</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('video')}
                                className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-2.5 rounded-md font-medium transition-all text-sm sm:text-base ${activeTab === 'video'
                                    ? 'bg-squido-prime text-white shadow-lg shadow-squido-prime/20'
                                    : 'text-gray-400 hover:text-gray-200'
                                    }`}
                            >
                                <span className="hidden sm:inline">Video Models</span>
                                <span className="sm:hidden">Video</span>
                                <span className="ml-1 sm:ml-2 text-xs opacity-60">({videoModels.length})</span>
                            </button>
                        </div>

                        {/* Right: Filter Group */}
                        <div className="flex items-center gap-2 md:gap-3 flex-wrap w-full sm:w-auto">

                            {/* Provider Filter */}
                            <div className="relative">
                                <button
                                    onClick={() => {
                                        setShowProviderDropdown(!showProviderDropdown);
                                        setShowCapabilityDropdown(false);
                                        setShowSpecialtyDropdown(false);
                                    }}
                                    className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border transition-all flex items-center gap-1.5 sm:gap-2 text-sm ${selectedProviders.length > 0
                                        ? 'bg-squido-prime/10 border-squido-prime text-squido-prime'
                                        : 'bg-zinc-900/50 border-white/10 text-gray-300 hover:border-white/30'
                                        }`}
                                >
                                    <span className="hidden sm:inline">Provider</span>
                                    <span className="sm:hidden">Brand</span>
                                    {selectedProviders.length > 0 && (
                                        <span className="ml-1 px-1.5 py-0.5 bg-squido-prime text-white text-xs rounded-full">
                                            {selectedProviders.length}
                                        </span>
                                    )}
                                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                </button>

                                {/* Provider Dropdown */}
                                {showProviderDropdown && (
                                    <div className="absolute top-full mt-2 right-0 w-64 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl p-2 max-h-80 overflow-y-auto">
                                        {providers.map(provider => (
                                            <label
                                                key={provider.id}
                                                className="flex items-center gap-3 px-3 py-2.5 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedProviders.includes(provider.id)}
                                                    onChange={() => toggleProvider(provider.id)}
                                                    className="w-4 h-4 rounded border-white/20 bg-zinc-800 text-squido-prime focus:ring-squido-prime focus:ring-offset-0"
                                                />
                                                <span className="text-sm text-gray-200">{provider.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Capability Filter */}
                            <div className="relative">
                                <button
                                    onClick={() => {
                                        setShowCapabilityDropdown(!showCapabilityDropdown);
                                        setShowProviderDropdown(false);
                                        setShowSpecialtyDropdown(false);
                                    }}
                                    className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border transition-all flex items-center gap-1.5 sm:gap-2 text-sm ${selectedCapabilities.length > 0
                                        ? 'bg-squido-prime/10 border-squido-prime text-squido-prime'
                                        : 'bg-zinc-900/50 border-white/10 text-gray-300 hover:border-white/30'
                                        }`}
                                >
                                    <span className="hidden sm:inline">Capability</span>
                                    <span className="sm:hidden">Type</span>
                                    {selectedCapabilities.length > 0 && (
                                        <span className="ml-1 px-1.5 py-0.5 bg-squido-prime text-white text-xs rounded-full">
                                            {selectedCapabilities.length}
                                        </span>
                                    )}
                                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                </button>

                                {/* Capability Dropdown */}
                                {showCapabilityDropdown && (
                                    <div className="absolute top-full mt-2 right-0 w-64 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl p-2">
                                        {capabilities.map(capability => (
                                            <label
                                                key={capability}
                                                className="flex items-center gap-3 px-3 py-2.5 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCapabilities.includes(capability)}
                                                    onChange={() => toggleCapability(capability)}
                                                    className="w-4 h-4 rounded border-white/20 bg-zinc-800 text-squido-prime focus:ring-squido-prime focus:ring-offset-0"
                                                />
                                                <span className="text-sm text-gray-200 capitalize">
                                                    {capability.replace(/-/g, ' ')}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Specialty Filter */}
                            {specialties.length > 0 && (
                                <div className="relative">
                                    <button
                                        onClick={() => {
                                            setShowSpecialtyDropdown(!showSpecialtyDropdown);
                                            setShowProviderDropdown(false);
                                            setShowCapabilityDropdown(false);
                                        }}
                                        className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border transition-all flex items-center gap-1.5 sm:gap-2 text-sm ${selectedSpecialties.length > 0
                                            ? 'bg-squido-prime/10 border-squido-prime text-squido-prime'
                                            : 'bg-zinc-900/50 border-white/10 text-gray-300 hover:border-white/30'
                                            }`}
                                    >
                                        <span className="hidden sm:inline">Specialty</span>
                                        <span className="sm:hidden">Style</span>
                                        {selectedSpecialties.length > 0 && (
                                            <span className="ml-1 px-1.5 py-0.5 bg-squido-prime text-white text-xs rounded-full">
                                                {selectedSpecialties.length}
                                            </span>
                                        )}
                                        <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>

                                    {/* Specialty Dropdown */}
                                    {showSpecialtyDropdown && (
                                        <div className="absolute top-full mt-2 right-0 w-64 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl p-2 max-h-80 overflow-y-auto">
                                            {specialties.map(specialty => (
                                                <label
                                                    key={specialty}
                                                    className="flex items-center gap-3 px-3 py-2.5 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedSpecialties.includes(specialty)}
                                                        onChange={() => toggleSpecialty(specialty)}
                                                        className="w-4 h-4 rounded border-white/20 bg-zinc-800 text-squido-prime focus:ring-squido-prime focus:ring-offset-0"
                                                    />
                                                    <span className="text-sm text-gray-200 capitalize">
                                                        {specialty}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Clear Filters Button */}
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-1.5 sm:gap-2 text-sm"
                                >
                                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    <span className="hidden sm:inline">Clear</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Model Grid Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {currentModels.map((model) => (
                            <div
                                key={model.id}
                                className="group relative p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-squido-prime/50 hover:shadow-2xl hover:shadow-squido-prime/10 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                            >
                                {/* Status Badge (Top Right) */}
                                {model.status !== 'stable' && (
                                    <div className="absolute top-4 right-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${model.status === 'beta'
                                            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                            : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                                            }`}>
                                            {model.status}
                                        </span>
                                    </div>
                                )}

                                {/* Icon & Provider */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-squido-prime/20 to-squido-pink/20 flex items-center justify-center text-3xl border border-white/10 group-hover:scale-110 transition-transform">
                                        {model.icon}
                                    </div>
                                </div>

                                {/* Provider Badge */}
                                <div className="mb-3">
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-zinc-900/50 border border-white/10 text-xs text-gray-400">
                                        {model.provider.name}
                                    </span>
                                </div>

                                {/* Model Name & Version */}
                                <div className="mb-3">
                                    <h3 className="text-lg font-bold text-white group-hover:text-squido-prime transition-colors">
                                        {model.name}
                                    </h3>
                                    {model.version && (
                                        <span className="text-xs text-gray-500 font-mono">
                                            v{model.version}
                                        </span>
                                    )}
                                </div>

                                {/* Description */}
                                <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2 min-h-[2.5rem]">
                                    {model.description}
                                </p>

                                {/* Specialty Badges */}
                                {model.specialties && model.specialties.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {model.specialties.slice(0, 3).map((specialty) => (
                                            <span
                                                key={specialty}
                                                className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-gray-400 capitalize"
                                            >
                                                {specialty}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Divider */}
                                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4" />

                                {/* Footer: Pricing */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-gray-400">
                                        <span className="text-xl">💎</span>
                                        <span className="text-sm font-bold text-white">{model.pricing.credits}</span>
                                        <span className="text-xs">Credits</span>
                                    </div>

                                    {/* Hover Arrow */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                        <svg className="w-5 h-5 text-squido-prime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Glow Effect on Hover */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-squido-prime/0 to-squido-pink/0 group-hover:from-squido-prime/5 group-hover:to-squido-pink/5 transition-all duration-300 pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </div>
    );
}
