'use client';

import React, { useEffect, useState } from 'react';
import { useLayout } from '@/contexts/LayoutContext';
import Footer from '@/components/Footer';
import VideoFloatingInput from '@/components/video-generator/VideoFloatingInput';
import VideoGenerationFeed from '@/components/video-generator/VideoGenerationFeed';
import DynamicShowcase from '@/components/video-generator/DynamicShowcase';
import EducationalGuide from '@/components/video-generator/EducationalGuide';
import ComparisonTable from '@/components/video-generator/ComparisonTable';
import FAQSection from '@/components/video-generator/FAQSection';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import LatestCreations from '@/components/video-generator/LatestCreations';
import { VideoGenerationSession } from '@/types/videoModels';
import { videoModels } from '@/data/models/video';

interface VideoGeneratorClientProps {
    initialModelId?: string;
}

export default function VideoGeneratorClient({ initialModelId }: VideoGeneratorClientProps) {
    const { setSidebarMode, setSidebarOpen } = useLayout();

    // Video models
    const models = videoModels.map(model => ({
        id: model.id,
        name: model.name,
        icon: model.icon || '🎬',
        desc: model.description,
        logo: model.provider.logo
    }));

    // Determine initial model based on initialModelId prop
    const getInitialModel = () => {
        if (initialModelId) {
            const model = models.find(m => m.id === initialModelId);
            if (model) return model.name;
        }
        return models[0]?.name || 'Sora 2';
    };

    // State management
    const [prompt, setPrompt] = useState('');
    const [selectedModel, setSelectedModel] = useState(getInitialModel());
    const [selectedDuration, setSelectedDuration] = useState('5s');
    const [selectedRatio, setSelectedRatio] = useState('16:9');
    const [selectedResolution, setSelectedResolution] = useState('1080p');
    const [isGenerating, setIsGenerating] = useState(false);
    const [history, setHistory] = useState<VideoGenerationSession[]>([]);

    // Set sidebar to overlay mode and close it on mount
    useEffect(() => {
        setSidebarMode('overlay');
        setSidebarOpen(false);
        return () => {
            setSidebarMode('push');
            // Don't force setSidebarOpen(true) here - let user control it
        };
    }, [setSidebarMode, setSidebarOpen]);

    const durations = [
        { id: '3s', label: '3s' },
        { id: '5s', label: '5s' },
        { id: '10s', label: '10s' },
    ];

    const ratios = [
        { id: '16:9', label: 'Landscape', w: 'w-8', h: 'h-5' },
        { id: '9:16', label: 'Portrait', w: 'w-5', h: 'h-8' },
        { id: '1:1', label: 'Square', w: 'w-6', h: 'h-6' },
    ];

    const resolutions = [
        { id: '720p', label: 'Standard' },
        { id: '1080p', label: 'High Detail' },
        { id: '4K', label: 'Ultra HD' },
    ];

    // Mock video generation function
    const handleGenerate = () => {
        if (!prompt.trim() || isGenerating) return;

        setIsGenerating(true);

        // Simulate generation delay
        setTimeout(() => {
            const newSession: VideoGenerationSession = {
                id: `video-${Date.now()}`,
                prompt: prompt,
                timestamp: new Date(),
                model: {
                    id: 'sora-2',
                    name: selectedModel,
                    icon: '🎬'
                },
                duration: selectedDuration,
                ratio: selectedRatio,
                resolution: selectedResolution,
                // Mock video URLs (you can replace with actual generation results)
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                thumbnailUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg'
            };

            setHistory(prev => [...prev, newSession]);
            setPrompt('');
            setIsGenerating(false);
        }, 2500);
    };

    const handleDeleteSession = (id: string) => {
        setHistory(prev => prev.filter(session => session.id !== id));
    };

    // Find selected model object
    const selectedModelObj = models.find(m => m.name === selectedModel) || models[0];

    // Get custom hero content based on selected model
    const getModelHeroContent = () => {
        if (selectedModelObj.id === 'sora-2') {
            return {
                title: "Sora 2",
                description: "OpenAI's latest breakthrough in video generation, offering unprecedented realism, physics accuracy, and consistency. Create cinematic shots that obey the laws of physics with Sora 2 on Squido AI."
            };
        }
        // Return undefined for others to use defaults
        return undefined;
    };

    const heroContent = getModelHeroContent();

    return (
        <div className="flex flex-col min-h-screen bg-squido-bg text-white">
            {/* Main Content Area */}
            <main className="flex-1 w-full">
                <VideoGenerationFeed
                    history={history}
                    selectedModel={selectedModel}
                    onDeleteSession={handleDeleteSession}
                    heroTitle={heroContent?.title}
                    heroDescription={heroContent?.description}
                />

                {/* Breadcrumbs (SEO Structure) */}
                <div className="pt-2">
                    <Breadcrumbs
                        items={[
                            { label: 'AI Video', href: '/ai-video-generator' },
                            { label: selectedModelObj.name }
                        ]}
                    />
                </div>

                {/* V2.0 Content: Dynamic Showcase (Only when history is empty) */}
                {history.length === 0 && (
                    <div className="space-y-24 pb-24">
                        <DynamicShowcase onCopyPrompt={setPrompt} />
                        <EducationalGuide />
                        <ComparisonTable />
                        <FAQSection />
                        <LatestCreations />
                    </div>
                )}
            </main>

            {/* Floating Input */}
            <VideoFloatingInput
                prompt={prompt}
                setPrompt={setPrompt}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                selectedModel={selectedModelObj}
                models={models}
                selectedRatio={selectedRatio}
                ratios={ratios}
                selectedResolution={selectedResolution}
                selectedDuration={selectedDuration}
                durations={durations}
                onSetModel={(modelId) => {
                    const model = models.find(m => m.id === modelId);
                    if (model) setSelectedModel(model.name);
                }}
                onSetRatio={setSelectedRatio}
                onSetResolution={setSelectedResolution}
                onSetDuration={setSelectedDuration}
                uploadedImages={[]}
                onRemoveImage={() => { }}
                onUploadClick={() => { }}
                onFilesDrop={() => { }}
            />

            {/* Footer */}
            <Footer />
        </div>
    );
}
