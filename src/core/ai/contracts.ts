import type { CloudAbstraction } from '../privacy';
export interface LocalAnalyzer { analyzePrivate(input: string): Promise<{ fingerprint: string; synthetic: string }> }
export interface CloudStrategist { advise(payload: CloudAbstraction): Promise<{ publicStrategy: string }> }
export type HybridBoundary = { local: LocalAnalyzer; cloud: CloudStrategist; rawPrivateCloudFallback: false };
export const RAW_PRIVATE_CLOUD_FALLBACK = false as const;
