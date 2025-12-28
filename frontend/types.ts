export enum AppModule {
    ELECTRONIC = 'ELECTRONIC',
    NEWSPAPER = 'NEWSPAPER',
    SOCIAL = 'SOCIAL',
}

export enum ElectronicView {
    DASHBOARD = 'DASHBOARD',
    CHANNELS = 'CHANNELS',
    LIVE_MONITOR = 'LIVE_MONITOR',
    INCIDENTS = 'INCIDENTS',
    REPORTS = 'REPORTS',
    SETTINGS = 'SETTINGS',
}

export enum NewspaperView {
    DASHBOARD = 'DASHBOARD',
    KEYWORDS = 'KEYWORDS',
    UPLOAD = 'UPLOAD',
    COLLECTION = 'COLLECTION',
    REPORTS = 'REPORTS',
}

export enum SocialView {
    DASHBOARD = 'DASHBOARD',
    LIVE_FEED = 'LIVE_FEED',
    SETTINGS = 'SETTINGS',
}

export interface MediaItem {
    id: string;
    title: string;
    source: string;
    date: string;
    snippet: string;
    sentiment: 'Positive' | 'Negative' | 'Neutral';
    imageUrl?: string;
    metrics?: {
        views?: number;
        shares?: number;
        likes?: number;
    };
    tags: string[];
    incidentType?: string;
}

// Electronic Types
export interface TVChannel {
    id: string;
    name: string;
    url: string;
    regions: Region[];
    status: 'Active' | 'Inactive';
}

export interface Region {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    name: string;
}

// Newspaper Types
export interface NewspaperUpload {
    id: string;
    name: string; // e.g. Sandesh, Divya Bhaskar
    date: string;
    status: 'Pending' | 'Processing' | 'Completed';
    files: PDFFile[];
}

export interface PDFFile {
    id: string;
    fileName: string;
    status: 'Uploaded' | 'Processed';
    pages: PageAnalysis[];
}

export interface PageAnalysis {
    pageNumber: number;
    imageUrl: string;
    hits: Region[]; // Detected keywords/regions
    manualRegions: Region[]; // User added regions
}

// Social Types
export interface SocialConfig {
    platforms: ('Twitter' | 'Facebook' | 'Instagram')[];
    keywords: string[];
    accounts: string[];
}

export interface AIAnalysisResult {
    summary: string;
    sentimentScore: number;
    keyEntities: string[];
    actionableInsights: string[];
}