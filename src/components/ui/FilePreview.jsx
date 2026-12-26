'use client';

import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import Image from './Image';

/**
 * Preview for a locally-selected File (not yet uploaded): images render
 * as a small thumbnail box, everything else (PDF/doc/etc.) renders as a
 * filename link that opens the file in a new tab on click. Uses
 * URL.createObjectURL — never uploads or reads the file over the network.
 *
 * Ported from gdp-progessive-web's src/components/common/FilePreview.jsx.
 *
 * @param {{ file: File | null | undefined, size?: number, className?: string }} props
 */
export default function FilePreview({ file, size = 72, className = '' }) {
    const [objectUrl, setObjectUrl] = useState('');

    useEffect(() => {
        if (!file) {
            setObjectUrl('');
            return;
        }
        const url = URL.createObjectURL(file);
        setObjectUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    if (!file || !objectUrl) return null;

    if (file.type.startsWith('image/')) {
        return (
            <Image
                src={objectUrl}
                alt={file.name}
                lazy={false}
                zoomable
                className={`cursor-zoom-in rounded-lg border border-slate-200 ${className}`}
                style={{ width: size, height: size }}
            />
        );
    }

    return (
        <a
            href={objectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:underline ${className}`}
        >
            <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span className="max-w-48 truncate">{file.name}</span>
        </a>
    );
}
