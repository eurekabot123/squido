import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, Image as ImageIcon, Wand2, X, Plus, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface UploadedImage {
    id: string;
    url: string;
    status: 'loading' | 'complete' | 'error';
    progress: number; // 0-100
}

export interface Model {
    id: string;
    name: string;
    icon: string;
    desc?: string;
    logo?: string;
}

export interface Ratio {
    id: string;
    label: string;
    w: string;
    h: string;
}

export interface Duration {
    id: string;
    label: string;
}

interface FloatingInputProps {
    prompt: string;
    setPrompt: (value: string) => void;
    onGenerate: () => void;
    isGenerating: boolean;
    // Parameters state
    selectedModel: Model | undefined;
    models: Model[]; // List of available models
    selectedRatio: string;
    ratios: Ratio[];
    selectedResolution: string;
    selectedDuration: string;
    durations: Duration[];
    // Actions
    onSetModel: (modelId: string) => void;
    onSetRatio: (ratioId: string) => void;
    onSetResolution: (res: string) => void;
    onSetDuration: (duration: string) => void;
    // Image Upload
    uploadedImages: UploadedImage[];
    onRemoveImage: (id: string) => void;
    onUploadClick: () => void;
    onFilesDrop: (files: FileList) => void;
}

export default function VideoFloatingInput({
    prompt,
    setPrompt,
    onGenerate,
    isGenerating,
    selectedModel,
    models = [], // Default empty
    selectedRatio,
    ratios = [], // Default empty
    selectedResolution,
    selectedDuration,
    durations = [],
    onSetModel,
    onSetRatio,
    onSetResolution,
    onSetDuration,
    uploadedImages,
    onRemoveImage,
    onUploadClick,
    onFilesDrop
}: FloatingInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDraggingGlobal, setIsDraggingGlobal] = useState(false);
    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const [showResMenu, setShowResMenu] = useState(false);
    const [showModelMenu, setShowModelMenu] = useState(false);
    const [showRatioMenu, setShowRatioMenu] = useState(false);
    const [showDurationMenu, setShowDurationMenu] = useState(false);

    const [mounted, setMounted] = useState(false);
    const [resMenuPosition, setResMenuPosition] = useState<{ bottom: number, left: number } | null>(null);
    const [modelMenuPosition, setModelMenuPosition] = useState<{ bottom: number, left: number } | null>(null);
    const [ratioMenuPosition, setRatioMenuPosition] = useState<{ bottom: number, left: number } | null>(null);
    const [durationMenuPosition, setDurationMenuPosition] = useState<{ bottom: number, left: number } | null>(null);
    const [isMobileFocused, setIsMobileFocused] = useState(false);

    const resButtonRef = useRef<HTMLButtonElement>(null);
    const modelButtonRef = useRef<HTMLButtonElement>(null);
    const ratioButtonRef = useRef<HTMLButtonElement>(null);
    const durationButtonRef = useRef<HTMLButtonElement>(null);



    useEffect(() => {
        setMounted(true);
    }, []);

    // Update menu positions on scroll/resize
    useEffect(() => {
        const updatePos = () => {
            if (showResMenu && resButtonRef.current) {
                const rect = resButtonRef.current.getBoundingClientRect();
                setResMenuPosition({
                    bottom: window.innerHeight - rect.top + 12,
                    left: rect.left
                });
            }
            if (showModelMenu && modelButtonRef.current) {
                const rect = modelButtonRef.current.getBoundingClientRect();
                setModelMenuPosition({
                    bottom: window.innerHeight - rect.top + 12,
                    left: rect.left
                });
            }
            if (showRatioMenu && ratioButtonRef.current) {
                const rect = ratioButtonRef.current.getBoundingClientRect();
                setRatioMenuPosition({
                    bottom: window.innerHeight - rect.top + 12,
                    left: rect.left
                });
            }
            if (showDurationMenu && durationButtonRef.current) {
                const rect = durationButtonRef.current.getBoundingClientRect();
                setDurationMenuPosition({
                    bottom: window.innerHeight - rect.top + 12,
                    left: rect.left
                });
            }
        };
        updatePos();
        window.addEventListener('resize', updatePos);
        window.addEventListener('scroll', updatePos, true);
        return () => {
            window.removeEventListener('resize', updatePos);
            window.removeEventListener('scroll', updatePos, true);
        };
    }, [showResMenu, showModelMenu, showRatioMenu]);

    const handleToggleResMenu = () => {
        if (!showResMenu && resButtonRef.current) {
            const rect = resButtonRef.current.getBoundingClientRect();
            setResMenuPosition({
                bottom: window.innerHeight - rect.top + 12,
                left: rect.left
            });
            setShowResMenu(true);
            setShowModelMenu(false); // Close others
            setShowRatioMenu(false);
        } else {
            setShowResMenu(false);
        }
    };

    const handleToggleModelMenu = () => {
        if (!showModelMenu && modelButtonRef.current) {
            const rect = modelButtonRef.current.getBoundingClientRect();
            setModelMenuPosition({
                bottom: window.innerHeight - rect.top + 12,
                left: rect.left
            });
            setShowModelMenu(true);
            setShowResMenu(false); // Close others
            setShowRatioMenu(false);
        } else {
            setShowModelMenu(false);
        }
    };

    const handleToggleRatioMenu = () => {
        if (!showRatioMenu && ratioButtonRef.current) {
            const rect = ratioButtonRef.current.getBoundingClientRect();
            setRatioMenuPosition({
                bottom: window.innerHeight - rect.top + 12,
                left: rect.left
            });
            setShowRatioMenu(true);
            setShowModelMenu(false); // Close others
            setShowResMenu(false);
            setShowDurationMenu(false);
        } else {
            setShowRatioMenu(false);
        }
    };

    const handleToggleDurationMenu = () => {
        if (!showDurationMenu && durationButtonRef.current) {
            const rect = durationButtonRef.current.getBoundingClientRect();
            setDurationMenuPosition({
                bottom: window.innerHeight - rect.top + 12,
                left: rect.left
            });
            setShowDurationMenu(true);
            setShowModelMenu(false); // Close others
            setShowResMenu(false);
            setShowRatioMenu(false);
        } else {
            setShowDurationMenu(false);
        }
    };
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;

            // Handle Res Menu
            if (
                showResMenu &&
                resButtonRef.current &&
                !resButtonRef.current.contains(target as Node) &&
                !target.closest('.res-dropdown-portal')
            ) {
                setShowResMenu(false);
            }

            // Handle Model Menu
            if (
                showModelMenu &&
                modelButtonRef.current &&
                !modelButtonRef.current.contains(target as Node) &&
                !target.closest('.model-dropdown-portal')
            ) {
                setShowModelMenu(false);
            }

            // Handle Ratio Menu
            if (
                showRatioMenu &&
                ratioButtonRef.current &&
                !ratioButtonRef.current.contains(target as Node) &&
                !target.closest('.ratio-dropdown-portal')
            ) {
                setShowRatioMenu(false);
            }

            // Handle Duration Menu
            if (
                showDurationMenu &&
                durationButtonRef.current &&
                !durationButtonRef.current.contains(target as Node) &&
                !target.closest('.duration-dropdown-portal')
            ) {
                setShowDurationMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showResMenu, showModelMenu, showRatioMenu, showDurationMenu]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const minHeight = isMobileFocused ? 80 : 0; // 3 rows ≈ 80px on mobile when focused
            const newHeight = Math.max(textareaRef.current.scrollHeight, minHeight);
            textareaRef.current.style.height = `${Math.min(newHeight, 300)}px`;
        }
    }, [prompt, uploadedImages.length, isMobileFocused]); // Add isMobileFocused dependency

    // Global Drag Awareness
    useEffect(() => {
        const handleWindowDragEnter = (e: DragEvent) => {
            e.preventDefault();
            if (e.dataTransfer?.types.includes('Files')) {
                setIsDraggingGlobal(true);
            }
        };
        const handleWindowDragLeave = (e: DragEvent) => {
            e.preventDefault();
            // Only disable if leaving the window
            if (e.clientY <= 0 || e.clientX <= 0 || e.clientX >= window.innerWidth || e.clientY >= window.innerHeight) {
                setIsDraggingGlobal(false);
            }
        };
        const handleWindowDragOver = (e: DragEvent) => {
            e.preventDefault();
        };
        const handleWindowDrop = (e: DragEvent) => {
            e.preventDefault();
            setIsDraggingGlobal(false);
        };

        window.addEventListener('dragenter', handleWindowDragEnter);
        window.addEventListener('dragleave', handleWindowDragLeave);
        window.addEventListener('dragover', handleWindowDragOver);
        window.addEventListener('drop', handleWindowDrop);

        return () => {
            window.removeEventListener('dragenter', handleWindowDragEnter);
            window.removeEventListener('dragleave', handleWindowDragLeave);
            window.removeEventListener('dragover', handleWindowDragOver);
            window.removeEventListener('drop', handleWindowDrop);
        };
    }, []);

    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.currentTarget === containerRef.current) {
            setIsDraggingOver(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(false);
        setIsDraggingGlobal(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFilesDrop(e.dataTransfer.files);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onGenerate();
        }
    };

    return (
        <div
            className={`fixed bottom-0 left-0 right-0 z-50 px-0 md:px-4 pb-0 md:pb-6 pt-0 md:pt-10 transition-all duration-300 pointer-events-none ${isDraggingGlobal ? 'pb-8' : '' // Subtle lift on global drag
                }`}
        >
            <div
                ref={containerRef}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragEnter} // Essential for drop to work
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`max-w-3xl mx-auto pointer-events-auto relative transition-all duration-300 ${isDraggingGlobal ? 'scale-[1.02]' : ''}`}
            >
                {/* Visual Glow for Global Drag */}
                {isDraggingGlobal && !isDraggingOver && (
                    <div className="absolute -inset-1 bg-squido-prime/20 rounded-[28px] blur-xl animate-pulse" />
                )}

                {/* Main Container */}
                <div className={`
                    w-full max-w-full bg-[#0F0F18]/95 md:bg-[#0F0F18]/80 backdrop-blur-xl 
                    border-t border-white/10 md:border md:rounded-3xl shadow-2xl transition-all duration-300 relative
                    ${isDraggingOver
                        ? 'border-transparent shadow-[0_0_30px_rgba(var(--squido-prime-rgb),0.3)] bg-zinc-900/95 scale-[1.02]'
                        : 'md:hover:border-white/20 md:focus-within:border-squido-prime/30 md:focus-within:shadow-squido-prime/10'
                    }
                `}>

                    {/* Gradient Border for Dragging (simulates border-image-source type look) */}
                    {isDraggingOver && (
                        <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-squido-prime via-purple-500 to-squido-prime pointer-events-none opacity-80">
                            {/* Inner tint mask to hide the center */}
                            <div className="w-full h-full bg-[#0F0F18]/90 rounded-[23px]" />
                        </div>
                    )}

                    {/* Inner Gradient Blur Overlay during Drag */}
                    {isDraggingOver && (
                        <div className="absolute inset-0 bg-squido-prime/5 rounded-3xl pointer-events-none flex items-center justify-center">
                            <div className="w-full h-full bg-gradient-to-b from-transparent via-squido-prime/5 to-transparent rounded-3xl" />
                        </div>
                    )}

                    {/* Capacity Counter - Top Right of Entire Input Box */}
                    {uploadedImages.length > 0 && (
                        <div className="absolute top-4 right-5 text-[10px] font-mono text-zinc-500 font-medium pointer-events-none select-none z-20">
                            {uploadedImages.length}/8
                        </div>
                    )}

                    {/* Uploaded Images Preview Row */}
                    {uploadedImages.length > 0 && (
                        <div className="flex gap-3 px-4 pt-4 pb-0 overflow-x-auto custom-scrollbar items-end animate-in slide-in-from-bottom-2 duration-300 relative z-10">
                            {uploadedImages.map((img) => (
                                <div key={img.id} className="relative w-16 h-16 flex-shrink-0 group animate-in zoom-in duration-300">
                                    {/* Image Container */}
                                    <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 relative bg-zinc-900 group-hover:border-white/30 transition-colors">

                                        {/* Loading State: Digital Construct */}
                                        {img.status === 'loading' && (
                                            <>
                                                {/* Backdrop: Darkened & Blurred */}
                                                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10" />

                                                {/* Center Percentage */}
                                                <div className="absolute inset-0 flex items-center justify-center z-20">
                                                    <span className="text-[10px] font-mono font-bold text-squido-prime animate-pulse">
                                                        {img.progress}%
                                                    </span>
                                                </div>

                                                {/* Progress Ring (SVG) */}
                                                <svg className="absolute inset-0 w-full h-full p-1 z-20 -rotate-90 pointer-events-none">
                                                    <circle
                                                        cx="50%" cy="50%" r="40%"
                                                        className="fill-none stroke-white/10 stroke-2"
                                                    />
                                                    <circle
                                                        cx="50%" cy="50%" r="40%"
                                                        className="fill-none stroke-squido-prime stroke-2 transition-all duration-200 ease-linear"
                                                        strokeDasharray="100 100"
                                                        strokeDashoffset={100 - img.progress}
                                                        strokeLinecap="round"
                                                    />
                                                </svg>
                                            </>
                                        )}

                                        {/* Real Image */}
                                        <img
                                            src={img.url}
                                            alt="Upload"
                                            className={`w-full h-full object-cover transition-all duration-700 ${img.status === 'complete' ? 'opacity-100 blur-0 scale-100' : 'opacity-50 blur-sm scale-105'
                                                }`}
                                        />

                                        {/* Soft Flash Animation on Complete */}
                                        {img.status === 'complete' && img.progress === 100 && (
                                            <div className="absolute inset-0 bg-white animate-[flashSoft_0.6s_ease-out_forwards] pointer-events-none z-30" />
                                        )}
                                    </div>

                                    {/* Delete Button: Always Visible, Red */}
                                    {img.status === 'complete' && (
                                        <button
                                            onClick={() => onRemoveImage(img.id)}
                                            className={`
                                                absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center 
                                                rounded-full bg-red-500 text-white shadow-lg z-30 
                                                border border-red-400
                                                transition-all hover:scale-110 active:scale-95 hover:bg-red-600
                                            `}
                                            title="Remove image"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="p-4 relative z-10 flex flex-col gap-3">
                        {/* Top: Icon + Input */}
                        <div className="flex gap-4">
                            {/* Upload Trigger (Solid Border) */}
                            <div className="flex-shrink-0 pt-1">
                                <button
                                    onClick={onUploadClick}
                                    disabled={uploadedImages.length >= 8}
                                    className={`
                                        w-11 h-11 flex flex-col items-center justify-center rounded-xl transition-all duration-200 group relative
                                        ${uploadedImages.length >= 8
                                            ? 'bg-zinc-800/50 border border-white/5 text-zinc-600 cursor-not-allowed'
                                            : 'bg-zinc-800 border border-white/10 text-zinc-400 hover:text-white hover:bg-zinc-700 hover:border-white/30 shadow-md'
                                        }
                                    `}
                                    title={uploadedImages.length >= 8 ? "Max images reached" : "Add Image"}
                                >
                                    <Plus className={`w-5 h-5 transition-transform ${uploadedImages.length >= 8 ? '' : ''}`} />
                                </button>
                            </div>

                            {/* Text Input */}
                            <div className="flex-1 min-w-0">
                                <textarea
                                    ref={textareaRef}
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    onFocus={() => {
                                        // Expand on mobile when focused
                                        if (window.innerWidth < 1024) {
                                            setIsMobileFocused(true);
                                        }
                                    }}
                                    onBlur={() => {
                                        // Collapse when unfocused
                                        setIsMobileFocused(false);
                                    }}
                                    placeholder={uploadedImages.length > 0 ? "Describe these images..." : "Describe the image you imagine..."}
                                    className="w-full bg-transparent resize-none outline-none text-sm lg:text-base text-white placeholder-zinc-500 font-light py-2 max-h-[300px] pr-8 transition-all duration-200"
                                    rows={isMobileFocused ? 3 : 1}
                                />
                            </div>
                        </div>

                        {/* Bottom: Toolbar (Pills Aligned Left) */}
                        <div className="flex items-center justify-between gap-4">

                            {/* Left: Pills - Horizontal scroll on narrow devices */}
                            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 flex-1 min-w-0">
                                {/* Model Selector */}
                                <div className="relative">
                                    <button
                                        ref={modelButtonRef}
                                        onClick={handleToggleModelMenu}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs lg:text-sm whitespace-nowrap max-w-[100px] lg:max-w-none ${showModelMenu
                                            ? 'bg-white/10 border-white/30 text-white'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-zinc-400 hover:text-gray-200'
                                            }`}
                                    >
                                        {selectedModel?.logo ? (
                                            <img src={selectedModel.logo} alt="" className="w-4 h-4 object-contain rounded-full flex-shrink-0" />
                                        ) : (
                                            <span className="leading-none text-base flex-shrink-0">{selectedModel?.icon || '🎨'}</span>
                                        )}
                                        <span className="font-medium truncate min-w-0">
                                            {selectedModel?.name || 'Select Model'}
                                        </span>
                                    </button>

                                    {/* Portal Model Dropdown */}
                                    {createPortal(
                                        <AnimatePresence>
                                            {showModelMenu && mounted && modelMenuPosition && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                                    className="fixed w-80 bg-[#18181b] border border-white/10 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] overflow-hidden z-[99999] model-dropdown-portal origin-bottom flex flex-col max-h-[60vh]"
                                                    style={{
                                                        left: modelMenuPosition.left,
                                                        bottom: modelMenuPosition.bottom,
                                                    }}
                                                >
                                                    {/* Header */}
                                                    <div className="px-4 py-3 border-b border-white/5 bg-[#18181b]/95 backdrop-blur-sm sticky top-0 z-10 flex items-center justify-between">
                                                        <h3 className="text-sm font-medium text-zinc-400">Select model</h3>
                                                    </div>

                                                    <div className="p-2 overflow-y-auto custom-scrollbar">
                                                        {models.map((model) => (
                                                            <button
                                                                key={model.id}
                                                                onClick={() => {
                                                                    onSetModel(model.id);
                                                                    setShowModelMenu(false);
                                                                }}
                                                                className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl text-left transition-all mb-1 last:mb-0 group ${selectedModel?.id === model.id
                                                                    ? 'bg-white/10'
                                                                    : 'hover:bg-white/5'
                                                                    }`}
                                                            >
                                                                {/* Icon Container */}
                                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${selectedModel?.id === model.id
                                                                    ? 'bg-squido-prime/20'
                                                                    : 'bg-white/5 group-hover:bg-white/10'
                                                                    }`}>
                                                                    {model.logo ? (
                                                                        <img src={model.logo} alt="" className="w-full h-full object-cover rounded-xl" />
                                                                    ) : (
                                                                        <span className="text-xl">{model.icon}</span>
                                                                    )}
                                                                </div>

                                                                {/* Text Content */}
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className={`text-sm font-medium truncate ${selectedModel?.id === model.id ? 'text-white' : 'text-zinc-200'}`}>
                                                                            {model.name}
                                                                        </span>
                                                                    </div>
                                                                    {model.desc && (
                                                                        <div className="text-[11px] text-zinc-500 truncate mt-0.5 group-hover:text-zinc-400 transition-colors">{model.desc}</div>
                                                                    )}
                                                                </div>

                                                                {/* Selection Indicator */}
                                                                {selectedModel?.id === model.id && (
                                                                    <div className="ml-auto text-green-500">
                                                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>,
                                        document.body
                                    )}
                                </div>

                                {/* Duration Pill */}
                                <div className="relative">
                                    <button
                                        ref={durationButtonRef}
                                        onClick={handleToggleDurationMenu}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs lg:text-sm whitespace-nowrap max-w-[60px] lg:max-w-none ${showDurationMenu
                                            ? 'bg-white/10 border-white/30 text-white'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-zinc-400 hover:text-gray-200'
                                            }`}
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        <span className="font-medium">{selectedDuration}</span>
                                    </button>

                                    {/* Portal Duration Dropdown */}
                                    {createPortal(
                                        <AnimatePresence>
                                            {showDurationMenu && mounted && durationMenuPosition && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                                    className="fixed w-[140px] bg-[#18181b] border border-white/10 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] overflow-hidden z-[99999] duration-dropdown-portal origin-bottom flex flex-col"
                                                    style={{
                                                        left: durationMenuPosition.left,
                                                        bottom: durationMenuPosition.bottom,
                                                    }}
                                                >
                                                    {/* Header */}
                                                    <div className="px-4 py-3 border-b border-white/5 bg-[#18181b]/95 backdrop-blur-sm">
                                                        <h3 className="text-sm font-medium text-zinc-400">Duration</h3>
                                                    </div>

                                                    <div className="p-1 max-h-[50vh] overflow-y-auto custom-scrollbar">
                                                        {durations.map((duration) => (
                                                            <button
                                                                key={duration.id}
                                                                onClick={() => {
                                                                    onSetDuration(duration.id);
                                                                    setShowDurationMenu(false);
                                                                }}
                                                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${selectedDuration === duration.id
                                                                    ? 'bg-zinc-800'
                                                                    : 'hover:bg-zinc-800/50'
                                                                    }`}
                                                            >
                                                                <span className={`text-sm font-medium ${selectedDuration === duration.id ? 'text-white' : 'text-zinc-400'}`}>
                                                                    {duration.label}
                                                                </span>
                                                                {selectedDuration === duration.id && (
                                                                    <div className="text-green-500">
                                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>,
                                        document.body
                                    )}
                                </div>

                                {/* Ratio Pill */}
                                <div className="relative">
                                    <button
                                        ref={ratioButtonRef}
                                        onClick={handleToggleRatioMenu}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs lg:text-sm whitespace-nowrap max-w-[60px] lg:max-w-none ${showRatioMenu
                                            ? 'bg-white/10 border-white/30 text-white'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-zinc-400 hover:text-gray-200'
                                            }`}
                                    >
                                        {selectedRatio === 'Auto' ? (
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-0.5 opacity-90 flex-shrink-0">
                                                <path d="M21 9V17C21 19.2 19.2 21 17 21H7C4.8 21 3 19.2 3 17V7C3 4.8 4.8 3 7 3H15" />
                                                <path d="M19 0L20.5 3.5L24 5L20.5 6.5L19 10L17.5 6.5L14 5L17.5 3.5L19 0Z" fill="currentColor" stroke="none" />
                                            </svg>
                                        ) : (
                                            <div className="w-3.5 h-3.5 border border-current rounded-sm opacity-70 flex-shrink-0" />
                                        )}
                                        <span className="font-medium truncate min-w-0">{selectedRatio}</span>
                                    </button>

                                    {/* Portal Ratio Dropdown */}
                                    {createPortal(
                                        <AnimatePresence>
                                            {showRatioMenu && mounted && ratioMenuPosition && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                                    className="fixed w-[280px] bg-[#18181b] border border-white/10 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] overflow-hidden z-[99999] ratio-dropdown-portal origin-bottom flex flex-col"
                                                    style={{
                                                        left: ratioMenuPosition.left,
                                                        bottom: ratioMenuPosition.bottom,
                                                    }}
                                                >
                                                    {/* Header */}
                                                    <div className="px-4 py-3 border-b border-white/5 bg-[#18181b]/95 backdrop-blur-sm sticky top-0 z-10 flex items-center justify-between">
                                                        <h3 className="text-sm font-medium text-zinc-400">Aspect Ratio</h3>
                                                    </div>

                                                    <div className="p-2 flex flex-col gap-1 max-h-[50vh] overflow-y-auto custom-scrollbar">
                                                        {ratios.map((ratio) => (
                                                            <button
                                                                key={ratio.id}
                                                                onClick={() => {
                                                                    onSetRatio(ratio.id);
                                                                    setShowRatioMenu(false);
                                                                }}
                                                                className={`group flex items-center gap-3 p-3 rounded-xl transition-all ${selectedRatio === ratio.id
                                                                    ? 'bg-zinc-800'
                                                                    : 'hover:bg-zinc-800/50'
                                                                    }`}
                                                            >
                                                                {/* Icon */}
                                                                <div className={`w-5 h-5 flex items-center justify-center text-zinc-400 group-hover:text-zinc-300 ${selectedRatio === ratio.id ? 'text-white' : ''}`}>
                                                                    {ratio.id === 'Auto' ? (
                                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                            <path d="M21 9V17C21 19.2 19.2 21 17 21H7C4.8 21 3 19.2 3 17V7C3 4.8 4.8 3 7 3H15" />
                                                                            <path d="M19 0L20.5 3.5L24 5L20.5 6.5L19 10L17.5 6.5L14 5L17.5 3.5L19 0Z" fill="currentColor" stroke="none" />
                                                                        </svg>
                                                                    ) : (
                                                                        <div className={`border-2 rounded-sm border-current ${ratio.w} ${ratio.h}`} />
                                                                    )}
                                                                </div>

                                                                {/* Label */}
                                                                <span className={`text-sm font-medium ${selectedRatio === ratio.id ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>
                                                                    {ratio.label}
                                                                </span>

                                                                {/* Checkmark */}
                                                                {selectedRatio === ratio.id && (
                                                                    <div className="ml-auto text-green-500">
                                                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>,
                                        document.body
                                    )}
                                </div>

                                {/* Resolution Pill with Dropdown */}
                                <div className="relative">
                                    <button
                                        ref={resButtonRef}
                                        onClick={handleToggleResMenu}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs lg:text-sm whitespace-nowrap max-w-[60px] lg:max-w-none ${showResMenu
                                            ? 'bg-white/10 border-white/30 text-white'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-zinc-400 hover:text-gray-200'
                                            }`}
                                    >
                                        <span className="text-[10px] font-bold border border-current rounded px-0.5 opacity-70 flex-shrink-0">HD</span>
                                        <span className="font-medium truncate min-w-0">{selectedResolution}</span>
                                    </button>

                                    {/* Portal Dropdown Menu (Strictly Upward) with Framer Motion */}
                                    {createPortal(
                                        <AnimatePresence>
                                            {showResMenu && mounted && resMenuPosition && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                                    className="fixed w-[140px] bg-[#18181b] border border-white/10 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] overflow-hidden z-[99999] res-dropdown-portal origin-bottom flex flex-col"
                                                    style={{
                                                        left: resMenuPosition.left,
                                                        bottom: resMenuPosition.bottom,
                                                    }}
                                                >
                                                    {/* Header */}
                                                    <div className="px-4 py-3 border-b border-white/5 bg-[#18181b]/95 backdrop-blur-sm">
                                                        <h3 className="text-sm font-medium text-zinc-400">Image Quality</h3>
                                                    </div>

                                                    <div className="p-1 max-h-[50vh] overflow-y-auto custom-scrollbar">
                                                        {[
                                                            { id: '1K', label: 'Standard' },
                                                            { id: '2K', label: 'High Detail' },
                                                            { id: '4K', label: 'Ultra HD' },
                                                            { id: '8K', label: 'Extreme' }
                                                        ].map((res) => (
                                                            <button
                                                                key={res.id}
                                                                onClick={() => {
                                                                    onSetResolution(res.id);
                                                                    setShowResMenu(false);
                                                                }}
                                                                className={`w-full px-3 py-2 text-left rounded-lg transition-all flex items-center gap-3 ${selectedResolution === res.id
                                                                    ? 'bg-zinc-800 text-white'
                                                                    : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                                                                    }`}
                                                            >
                                                                <div className="flex flex-col gap-0.5 flex-1">
                                                                    <span className={`text-sm font-medium ${selectedResolution === res.id ? 'text-white' : 'text-current'}`}>
                                                                        {res.id}
                                                                    </span>
                                                                    <span className="text-[10px] opacity-60 font-medium tracking-wide uppercase">
                                                                        {res.label}
                                                                    </span>
                                                                </div>

                                                                {/* Checkmark */}
                                                                {selectedResolution === res.id && (
                                                                    <div className="ml-auto text-green-500">
                                                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </div>
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>,
                                        document.body
                                    )}
                                </div>
                            </div>


                            {/* Right: Credits + Generate Button */}
                            <div className="flex items-center gap-3">
                                {/* Credits Cost Indicator */}
                                <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
                                    <Sparkles size={14} strokeWidth={1.5} className="opacity-70" />
                                    <span className="font-medium">3</span>
                                </div>

                                {/* Create Button */}
                                <button
                                    onClick={onGenerate}
                                    disabled={!prompt.trim() || isGenerating}
                                    className={`
                                        h-9 px-5 lg:h-10 lg:px-6 rounded-xl font-bold text-sm transition-all duration-300 flex-shrink-0 relative overflow-hidden group/btn
                                        ${!prompt.trim()
                                            ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                            : 'bg-zinc-800 text-white shadow-lg shadow-squido-prime/20 hover:shadow-squido-prime/30 active:scale-95'
                                        }
                                    `}
                                >
                                    {/* Active Gradient Layer (Smooth Opacity Transition) */}
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-r from-[#5E5CE6] to-[#DB2777] transition-opacity duration-500 ease-out
                                        ${!prompt.trim() ? 'opacity-0' : 'opacity-100'}
                                        `}
                                    />

                                    {/* Tactile Highlight (Inner Shadow via inset ring/shadow replacement) */}
                                    <div
                                        className={`absolute inset-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] rounded-xl pointer-events-none transition-opacity duration-300
                                        ${!prompt.trim() ? 'opacity-0' : 'opacity-100'}
                                        `}
                                    />

                                    {/* Content Layer */}
                                    <div className="relative z-10 flex items-center justify-center">
                                        {isGenerating ? (
                                            <div className="flex items-center gap-2">
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Creating...</span>
                                            </div>
                                        ) : (
                                            'Create'
                                        )}
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx global>{`
                @keyframes shimmer {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
                @keyframes flashSoft {
                    0% { opacity: 0.6; }
                    100% { opacity: 0; }
                }
                @keyframes resMenuIn {
                    0% { opacity: 0; transform: scale(0.95) translateY(4px); }
                    100% { opacity: 1; transform: scale(1) translateY(0); }
                }
            `}</style>
        </div>
    );
}
