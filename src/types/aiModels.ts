// AI Model Type Definitions

export interface ModelProvider {
    id: string;
    name: string;
    logo?: string;
}

export interface BaseAIModel {
    id: string;
    name: string;
    provider: ModelProvider;
    description: string;
    features: string[];
    tags: string[];
    version?: string;
    status: 'stable' | 'beta' | 'experimental';
    pricing: {
        credits: number;
    };
    icon?: string; // Emoji or icon identifier
}

export interface AIImageModel extends BaseAIModel {
    type: 'image';
    capabilities: ('text-to-image' | 'image-to-image')[];
    specialties?: ('photorealistic' | 'creative' | 'text-generation' | 'speed' | 'artistic')[];
}

export interface AIVideoModel extends BaseAIModel {
    type: 'video';
    capabilities: ('text-to-video' | 'image-to-video')[];
    videoSpecs?: {
        maxDuration?: string;
        resolutions?: string[];
        fps?: number[];
    };
    specialties?: ('storyboard' | 'turbo' | 'pro' | 'cinematic' | 'speed')[];
}

export type AIModel = AIImageModel | AIVideoModel;
