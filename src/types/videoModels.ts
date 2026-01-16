export interface VideoModel {
    id: string;
    name: string;
    icon: string;
    desc: string;
    logo: string;
}

export interface Duration {
    id: string;
    label: string;
    seconds: number;
}

export interface Resolution {
    id: string;
    label: string;
    width: number;
    height: number;
}

export interface AspectRatio {
    id: string;
    label: string;
    w: string;
    h: string;
}

export interface UploadedImage {
    id: string;
    file: File;
    preview: string;
}

export interface VideoGenerationSession {
    id: string;
    prompt: string;
    timestamp: Date;
    model: {
        id: string;
        name: string;
        icon: string;
    };
    duration: string;
    ratio: string;
    resolution: string;
    videoUrl: string;
    thumbnailUrl: string;
}
