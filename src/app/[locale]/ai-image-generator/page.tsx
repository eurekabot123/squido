'use client';

import React, { useEffect, useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import { Sparkles, PanelLeftOpen, PanelLeftClose, Image as ImageIcon, Wand2, Ratio, Download, Layers, Zap, History } from 'lucide-react';
import Footer from '@/components/Footer';
import Portal from '@/components/Portal';
import FloatingInput, { UploadedImage } from '@/components/image-generator/FloatingInput';
import GenerationFeed from '@/components/image-generator/GenerationFeed';
import { GenerationSession } from '@/components/image-generator/SessionItem';

export default function ImagePage() {
    const { isSidebarOpen, toggleSidebar, setSidebarOpen, setSidebarMode } = useLayout();

    // Local state for generator
    const [prompt, setPrompt] = useState('');

    const [selectedModel, setSelectedModel] = useState('nano-banana-pro');
    const [aspectRatio, setAspectRatio] = useState('Auto');
    const [resolution, setResolution] = useState('1K');
    const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    // New State for V2 Interface
    const [history, setHistory] = useState<GenerationSession[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);

    // Mock Generate Function
    const handleGenerate = () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);

        // Find current model details
        const currentModel = models.find(m => m.id === selectedModel);

        setTimeout(() => {
            const newSession: GenerationSession = {
                id: Date.now().toString(),
                prompt: prompt,
                timestamp: new Date(),
                model: {
                    id: selectedModel,
                    name: currentModel?.name || 'Unknown Model',
                    icon: currentModel?.icon || '🎨'
                },
                ratio: aspectRatio,
                resolution: resolution,
                images: [
                    // Mock outputs based on prompt keywords or random
                    'https://images.unsplash.com/photo-1620641788421-7f1c33b16325?w=800&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop'
                ].slice(0, 4) // Return 4 images
            };

            setHistory(prev => [...prev, newSession]);
            setPrompt(''); // Clear prompt
            setIsGenerating(false);
        }, 2000);
    };

    // Set sidebar to overlay mode for better studio experience
    useEffect(() => {
        setSidebarMode('overlay');

        return () => {
            setSidebarMode('push');
        };
    }, [setSidebarMode]);

    const models = [
        // 1. Nano Banana Pro (Most Popular)
        { id: 'nano-banana-pro', name: 'Nano Banana Pro', icon: '🎨', desc: 'Creative illustrations', logo: '/materials/models/Google.webp' },

        // 2. Nano Banana (Gemini 2.5)
        { id: 'nano-banana-gemini-2-5-flash', name: 'Nano Banana', icon: '⚡', desc: 'Ultra-fast preview', logo: '/materials/models/Google.webp' },

        // 3. GPT-image-1.5
        { id: 'gpt-image-1-5', name: 'GPT-image-1.5', icon: '🤖', desc: 'Versatile & consistent', logo: '/materials/models/OpenAI.webp' },

        // 4. GPT-4o (4o-image)
        { id: '4o-image', name: 'GPT-4o', icon: '🚀', desc: 'Fast multimodal', logo: '/materials/models/OpenAI.webp' },

        // 5. FLUX.2
        { id: 'flux-2', name: 'FLUX.2', icon: '🎭', desc: 'High quality style control', logo: '/materials/models/flux.webp' },

        // 6. Seedream 4.5
        { id: 'seedream-4-5', name: 'Seedream 4.5', icon: '🌳', desc: 'Commercial-grade quality', logo: '/materials/models/Bytedance.webp' },

        // 7. Seedream 4.0
        { id: 'seedream-4', name: 'Seedream 4.0', icon: '🌿', desc: 'Enhanced realism', logo: '/materials/models/Bytedance.webp' },

        // 8. Midjourney
        { id: 'midjourney-api', name: 'Midjourney', icon: '🎨', desc: 'Artistic excellence', logo: '/materials/models/midjourney.webp' },

        // 9. Grok Imagine
        { id: 'grok-imagine', name: 'Grok Imagine', icon: '🌟', desc: 'Emerging technology', logo: '/materials/models/grok.webp' },

        // 10. FLUX Kontext
        { id: 'flux-kontext', name: 'FLUX Kontext', icon: '🔗', desc: 'Context consistency', logo: '/materials/models/flux.webp' },

        // 11. Seedream
        { id: 'seedream-3', name: 'Seedream', icon: '🌱', desc: 'Stable foundation model', logo: '/materials/models/Bytedance.webp' },

        // 12. Ideogram V3
        { id: 'ideogram-v3', name: 'Ideogram V3', icon: '✍️', desc: 'Excellent typography', logo: '/materials/models/ideogram.webp' },

        // 13. Qwen Z-Image
        { id: 'qwen-z-image', name: 'Qwen Z-Image', icon: '⚙️', desc: 'Platform integrated', logo: '/materials/models/alibaba.webp' },

        // 14. Qwen Image
        { id: 'qwen-image', name: 'Qwen Image', icon: '🔮', desc: 'Chinese optimization', logo: '/materials/models/alibaba.webp' },

        // 15. Imagen 4
        { id: 'imagen-4', name: 'Imagen 4', icon: '📸', desc: 'Photorealistic & professional', logo: '/materials/models/Google.webp' },
    ];

    const ratios = [
        { id: 'Auto', label: 'Auto', w: 'w-4', h: 'h-4' },
        { id: '1:1', label: '1:1', w: 'w-4', h: 'h-4' },
        { id: '4:3', label: '4:3', w: 'w-5', h: 'h-[15px]' },
        { id: '16:9', label: '16:9', w: 'w-6', h: 'h-3.5' },
        { id: '3:2', label: '3:2', w: 'w-5', h: 'h-3.5' },
        { id: '2:3', label: '2:3', w: 'w-3.5', h: 'h-5' },
        { id: '9:16', label: '9:16', w: 'w-3.5', h: 'h-6' },
        { id: '3:4', label: '3:4', w: 'w-[15px]', h: 'h-5' },
    ];

    const handleImageUpload = (file: File) => {
        const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (file && validTypes.includes(file.type)) {
            if (uploadedImages.length < 8) {
                // Create skeleton
                const newId = Date.now().toString() + Math.random().toString();
                const newImage: UploadedImage = {
                    id: newId,
                    url: '', // Initially empty
                    status: 'loading',
                    progress: 0
                };

                setUploadedImages(prev => [...prev, newImage]);

                // Simulate and Load
                const reader = new FileReader();
                reader.onload = (e) => {
                    const result = e.target?.result as string;
                    // Simulate progress
                    let progress = 0;
                    const interval = setInterval(() => {
                        progress += 20;
                        setUploadedImages(prev => prev.map(img =>
                            img.id === newId ? { ...img, progress: Math.min(progress, 90) } : img
                        ));

                        if (progress >= 100) {
                            clearInterval(interval);
                            // Set to complete with URL
                            setUploadedImages(prev => prev.map(img =>
                                img.id === newId ? {
                                    ...img,
                                    url: result,
                                    status: 'complete',
                                    progress: 100
                                } : img
                            ));
                        }
                    }, 150); // Simulation speed
                };
                reader.readAsDataURL(file);
            }
        } else {
            setError('Please upload JPG, PNG, or WEBP images only.');
        }
    };

    const handleFilesDrop = (files: FileList) => {
        Array.from(files).forEach(file => {
            handleImageUpload(file);
        });
    };

    return (
        <div className="flex flex-col min-h-screen bg-black text-white">

            {/* SECTION 1: AI GENERATOR INTERFACE (Full Screen) */}
            <div className="flex-1 relative flex flex-col h-[calc(100vh-64px)] w-full bg-black overflow-hidden">

                {/* 1. The Scrollable Feed */}
                <GenerationFeed
                    history={history}
                    selectedModel={models.find(m => m.id === selectedModel)}
                    onRegenerate={(session) => {
                        setPrompt(session.prompt);
                        // Optional: auto-scroll to input or focus it
                    }}
                    onUsePrompt={(p) => setPrompt(p)}
                />

                {/* 2. The Floating Input Bar */}
                <FloatingInput
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                    selectedModel={models.find(m => m.id === selectedModel)}
                    models={models}
                    selectedRatio={aspectRatio}
                    ratios={ratios}
                    onSetRatio={setAspectRatio}
                    selectedResolution={resolution}
                    onSetModel={setSelectedModel}
                    onSetResolution={(res) => setResolution(res)}
                    uploadedImages={uploadedImages}
                    onRemoveImage={(id) => setUploadedImages(prev => prev.filter(img => img.id !== id))}
                    onUploadClick={() => document.getElementById('image-upload-trigger')?.click()}
                    onFilesDrop={handleFilesDrop}
                />

                {/* Hidden File Input for Floating Bar */}
                <input
                    type="file"
                    id="image-upload-trigger"
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
                />

            </div>

            {/* SECTION 2: MARKETING & INFO (Below Fold) */}
            <section className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-squido-prime/10 rounded-full blur-[120px] pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
                        All-in-One AI Image Generator
                    </h2>
                    <p className="max-w-3xl mx-auto text-lg text-squido-text-dim leading-relaxed">
                        Never switch platforms again. Generate professional-grade images all in one place using the top AI models on the market—Midjourney V6, DALL-E 3, Stable Diffusion XL, FLUX, and more.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="text-3xl font-bold text-white mb-2">10+</div>
                            <div className="text-sm text-gray-400">AI Models</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="text-3xl font-bold text-white mb-2">4K</div>
                            <div className="text-sm text-gray-400">Resolution</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="text-3xl font-bold text-white mb-2">0.5s</div>
                            <div className="text-sm text-gray-400">Generation Time</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="text-3xl font-bold text-white mb-2">1M+</div>
                            <div className="text-sm text-gray-400">Community</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MODEL SELECTION MODAL - REMOVED for Portal Dropdown */}
            {/* Aspect Ratio Modal below */}



            {/* SECTION 3: FOOTER */}
            <Footer />

            {/* Error Modal */}
            {error && (
                <Portal>
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setError(null)} />
                        <div className="relative bg-[#0F0F18] border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                            <div className="flex flex-col items-center text-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1">Unsupported Format</h3>
                                    <p className="text-sm text-gray-400">{error}</p>
                                </div>
                                <button
                                    onClick={() => setError(null)}
                                    className="w-full py-2.5 bg-white text-black font-medium rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    Got it
                                </button>
                            </div>
                        </div>
                    </div>
                </Portal>
            )}
        </div>
    );
}


