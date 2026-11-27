/**
 * Layout + render state types for the glasses HUD.
 */

import type { ImageContainerProperty } from '@evenrealities/even_hub_sdk';

export interface HudTextDescriptor {
	containerID: number;
	containerName: string;
	xPosition: number;
	yPosition: number;
	width: number;
	height: number;
	paddingLength?: number;
	borderWidth?: number;
	borderRadius?: number;
	borderColor?: number;
	isEventCapture?: number;
	/** Stacking order; all containers on a page must set it, values unique. */
	zOrderIndex: number;
	/** Text brightness 0-4 (omit = device default 4). */
	textColor?: number;
}

export interface HudLayoutDescriptor {
	key: string;
	textDescriptors: HudTextDescriptor[];
	imageObject?: ImageContainerProperty[];
}

export interface HudRenderState {
	layout: HudLayoutDescriptor;
	textContents: Record<string, string>;
}
