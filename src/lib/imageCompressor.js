// Client-side image compression — File API + Canvas API only. Never
// uploads the original, never touches the network, never depends on any
// backend/server-side step. Non-image files are returned untouched.
//
// Ported from gdp-progessive-web's src/lib/utils/imageCompressor.js.

const DEFAULTS = {
    // Target band, not just a ceiling: we search for the highest quality
    // that still fits under maxSizeKB, so results land close to the top
    // of [minSizeKB, maxSizeKB] rather than deep below it. minSizeKB is
    // best-effort only — we never upscale or pad a file just to reach it.
    minSizeKB: 12,
    maxSizeKB: 20,
    // Already-small files are left untouched entirely — re-encoding a file
    // that's already under the target band can't shrink it further (it's
    // already there) and would just burn a canvas/toBlob round-trip and
    // risk a redundant quality loss for nothing.
    skipIfUnderKB: 10,
    quality: 0.85,
    maxWidth: 1920,
    maxHeight: 1920,
    // null = keep the source file's mime type; otherwise "image/jpeg" |
    // "image/webp" | "image/png".
    outputFormat: null,
};

const EXTENSION_BY_MIME = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
};

/**
 * @param {File} file
 * @param {{
 *   minSizeKB?: number,
 *   maxSizeKB?: number,
 *   maxSizeMB?: number,
 *   skipIfUnderKB?: number,
 *   quality?: number,
 *   maxWidth?: number,
 *   maxHeight?: number,
 *   outputFormat?: "image/jpeg" | "image/webp" | "image/png" | null,
 * }} [options] - `maxSizeKB`/`maxSizeMB` cap the output size (`maxSizeMB`
 *   wins if both given; neither given → 20KB). `minSizeKB` (default 12) is
 *   the bottom of the target band — best-effort: we search for the
 *   highest quality under the cap so results land near its top, but we
 *   never invent bytes to pad a file up to `minSizeKB`. `skipIfUnderKB`
 *   (default 10) returns the file completely untouched (no re-encode at
 *   all) when it's already under that size.
 * @returns {Promise<File>} the compressed file, or the original file
 *   unchanged if it isn't an image or is already small enough.
 */
export async function compressImage(file, options = {}) {
    if (!file || !file.type?.startsWith('image/')) return file;

    const skipBytes = (options.skipIfUnderKB ?? DEFAULTS.skipIfUnderKB) * 1024;
    if (file.size <= skipBytes) return file;

    const { quality, maxWidth, maxHeight, outputFormat } = {
        ...DEFAULTS,
        ...options,
    };
    const maxBytes =
        options.maxSizeMB !== undefined
            ? options.maxSizeMB * 1024 * 1024
            : (options.maxSizeKB ?? DEFAULTS.maxSizeKB) * 1024;

    const bitmap = await createImageBitmap(file);
    let { width, height } = fitWithinBounds(
        bitmap.width,
        bitmap.height,
        maxWidth,
        maxHeight,
    );

    let mimeType = outputFormat || file.type;
    let isLossy = mimeType !== 'image/png';

    let blob = await encodeUnderCap(
        bitmap,
        width,
        height,
        mimeType,
        isLossy,
        quality,
        maxBytes,
    );

    // A lossless format (PNG) can't be helped by quality at all — if it's
    // over budget even at full size, fall back to JPEG *before* touching
    // pixel dimensions, so quality search gets the first (and best) shot
    // at the target band. Doing this before the shrink loop below is what
    // keeps the result near the top of the band instead of undershooting
    // it badly (re-encoding an already-shrunk-to-the-floor canvas as JPEG
    // would produce a needlessly tiny file).
    if (!isLossy && blob.size > maxBytes) {
        mimeType = 'image/jpeg';
        isLossy = true;
        blob = await encodeUnderCap(
            bitmap,
            width,
            height,
            mimeType,
            isLossy,
            quality,
            maxBytes,
        );
    }

    // Shrink pixel dimensions only when quality search alone still can't
    // fit under the cap — bounded at a 120px floor so a stubborn target
    // can't shrink the image to nothing (best-effort, not a guarantee).
    for (
        let pass = 0;
        pass < 20 && blob.size > maxBytes && !(width <= 120 && height <= 120);
        pass++
    ) {
        width = Math.max(120, Math.round(width * 0.85));
        height = Math.max(120, Math.round(height * 0.85));
        blob = await encodeUnderCap(
            bitmap,
            width,
            height,
            mimeType,
            isLossy,
            quality,
            maxBytes,
        );
    }

    bitmap.close?.();

    return new File([blob], renameForMime(file.name, mimeType), {
        type: mimeType,
        lastModified: Date.now(),
    });
}

// Encodes at the given size, and for lossy formats binary-searches quality
// for the highest value that still fits under maxBytes — landing near the
// top of the target band instead of stepping down in coarse fixed
// decrements and stopping at the first size that happens to fit (which
// was undershooting badly, e.g. a 20KB cap producing ~8KB results).
async function encodeUnderCap(
    bitmap,
    width,
    height,
    mimeType,
    isLossy,
    quality,
    maxBytes,
) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').drawImage(bitmap, 0, 0, width, height);

    if (!isLossy) {
        // PNG: canvas.toBlob's quality argument is silently ignored
        // (lossless), so there's nothing to search over here.
        return canvasToBlob(canvas, mimeType, undefined);
    }

    let best = await canvasToBlob(canvas, mimeType, quality);
    if (best.size <= maxBytes) return best;

    let lo = 0.05;
    let hi = quality;
    for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2;
        const blob = await canvasToBlob(canvas, mimeType, mid);
        if (blob.size > maxBytes) {
            hi = mid;
        } else {
            best = blob;
            lo = mid;
        }
    }
    return best;
}

function fitWithinBounds(width, height, maxWidth, maxHeight) {
    const ratio = Math.min(1, maxWidth / width, maxHeight / height);
    return {
        width: Math.round(width * ratio),
        height: Math.round(height * ratio),
    };
}

function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function renameForMime(originalName, mimeType) {
    const extension = EXTENSION_BY_MIME[mimeType] || 'jpg';
    return originalName.replace(/\.[^./\\]+$/, '') + '.' + extension;
}
