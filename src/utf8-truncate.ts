// Matterbridge plugin for Dyson robot vacuum and air treatment devices
// Copyright © 2026 Alexander Thoukydides

// Mark truncated text with an ellipsis character
const ELLIPSIS = '…';

// Truncate to a maximum number of octets, breaking on grapheme boundaries
const graphemeSegmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
const encoder = new TextEncoder();
export function utf8Truncate(text: string, maxOctets: number): string {
    // Return the original text if it fits within the limit
    if (encoder.encode(text).byteLength <= maxOctets) return text;

    // Reserve space for the ellipsis character (return empty if it won't fit)
    let availableOctets = maxOctets - encoder.encode(ELLIPSIS).byteLength;
    if (availableOctets < 0) return '';

    // Iterate until the byte budget is exhausted
    let endIndex = 0;
    for (const { segment, index } of graphemeSegmenter.segment(text)) {
        const segmentOctets = encoder.encode(segment).byteLength;
        if (availableOctets < segmentOctets) break;
        availableOctets -= segmentOctets;
        endIndex = index + segment.length;
    }

    return text.slice(0, endIndex) + ELLIPSIS;
}

// Truncate a nullable string to a maximum number of octets
export function utf8TruncateNullable(text: string | null, maxOctets: number): string | null;
export function utf8TruncateNullable(text: string | undefined, maxOctets: number): string | undefined;
export function utf8TruncateNullable(text: string | null | undefined, maxOctets: number): string | null | undefined;
export function utf8TruncateNullable(text: string | null | undefined, maxOctets: number): string | null | undefined {
    if (text === undefined || text === null) return text;
    return utf8Truncate(text, maxOctets);
}