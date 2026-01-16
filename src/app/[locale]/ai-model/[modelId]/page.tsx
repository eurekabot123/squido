'use client';

import VideoGeneratorClient from '@/components/video-generator/VideoGeneratorClient';

interface ModelPageProps {
    params: {
        modelId: string;
    };
}

export default function ModelPage({ params }: ModelPageProps) {
    return <VideoGeneratorClient initialModelId={params.modelId} />;
}
