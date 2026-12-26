'use client';

import { forwardRef, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { compressImage } from '../../lib/imageCompressor';
import { cn } from '../../lib/cn';
import FilePreview from './FilePreview';

function mergeRefs(...refs) {
    return (node) => {
        refs.forEach((ref) => {
            if (!ref) return;
            if (typeof ref === 'function') ref(node);
            else ref.current = node;
        });
    };
}

/**
 * Shared input: plain text-like inputs render the project's existing
 * `.input` style (optionally with a leading icon, and/or a `clearable`
 * "x" button); `type="file"` switches to a dropzone/preview UI — optional
 * drag-and-drop (`draggable`), optional client-side image compression
 * (`compress`), optional thumbnail previews (`preview`), and (with
 * `clearable`) an "x" that resets the picked file(s). Built on the File,
 * Canvas, and DataTransfer APIs only — no new UI library.
 *
 * Adapted from gdp-progessive-web's src/components/common/Input.jsx,
 * merged with this project's own label/error/helperText wrapper and
 * `brand`/`accent` theme, and translated to English.
 *
 * Usage:
 *   <Input label="Email" type="email" value={v} onChange={...} required />
 *   <Input label="Search" icon={Search} placeholder="Search products…" />
 *   <Input
 *     label="Product images"
 *     type="file"
 *     multiple
 *     draggable
 *     preview
 *     compress
 *     maxFileSizeMB={5}
 *     onChange={(e) => handleFiles(e.target.files)}
 *   />
 */
const Input = forwardRef(function Input(
    {
        type = 'text',
        label,
        icon: Icon,
        error,
        helperText,
        required,
        clearable = false,
        draggable = false,
        compress = false,
        preview = false,
        previewSize = 72,
        maxFileSizeMB,
        className = '',
        id,
        onChange,
        multiple,
        ...rest
    },
    ref,
) {
    const inputId = id || rest.name;
    const inputRef = useRef(null);
    const textInputRef = useRef(null);
    const [previewFiles, setPreviewFiles] = useState([]);
    const [isDragOver, setIsDragOver] = useState(false);
    const [isCompressing, setIsCompressing] = useState(false);
    // Only used in uncontrolled (no `value` prop) clearable text mode — a
    // controlled caller's own `value` is read directly instead.
    const [hasTypedValue, setHasTypedValue] = useState(
        () => !!(rest.value ?? rest.defaultValue),
    );

    const wrapped = (control, extraBelow) => (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-medium capitalize text-slate-700"
                >
                    {label}
                    {required && <span className="text-sale"> *</span>}
                </label>
            )}
            {control}
            {extraBelow}
            {error ? (
                <p id={`${inputId}-error`} className="text-xs text-sale">
                    {error}
                </p>
            ) : (
                helperText && (
                    <p
                        id={`${inputId}-helper`}
                        className="text-xs text-slate-400"
                    >
                        {helperText}
                    </p>
                )
            )}
        </div>
    );

    // ---- text-like modes --------------------------------------------
    if (type !== 'file') {
        const describedBy = error
            ? `${inputId}-error`
            : helperText
              ? `${inputId}-helper`
              : undefined;

        if (!clearable) {
            return wrapped(
                <div className="relative">
                    {Icon && (
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                            <Icon size={16} />
                        </span>
                    )}
                    <input
                        type={type}
                        id={inputId}
                        ref={ref}
                        required={required}
                        aria-invalid={Boolean(error)}
                        aria-describedby={describedBy}
                        onChange={onChange}
                        className={cn(
                            'input w-full',
                            Icon && 'pl-9',
                            error &&
                                'border-sale focus:border-sale focus:ring-rose-100',
                            className,
                        )}
                        {...rest}
                    />
                </div>,
            );
        }

        const isControlled = rest.value !== undefined;
        const hasValue = isControlled ? !!rest.value : hasTypedValue;

        const handleChange = (e) => {
            if (!isControlled) setHasTypedValue(!!e.target.value);
            onChange?.(e);
        };

        const handleClear = () => {
            const node = textInputRef.current;
            if (!node) return;
            // Native setter, not node.value = "" — required so React's own
            // change-tracking (relevant when a caller passes a controlled
            // `value`) sees this as a real value change once the event
            // dispatches, not just a DOM-level mutation it doesn't notice.
            const nativeSetter = Object.getOwnPropertyDescriptor(
                window.HTMLInputElement.prototype,
                'value',
            ).set;
            nativeSetter.call(node, '');
            node.dispatchEvent(new Event('input', { bubbles: true }));
            setHasTypedValue(false);
            node.focus();
        };

        return wrapped(
            <div className="relative">
                {Icon && (
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <Icon size={16} />
                    </span>
                )}
                <input
                    type={type}
                    id={inputId}
                    ref={mergeRefs(ref, textInputRef)}
                    required={required}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    onChange={handleChange}
                    className={cn(
                        'input w-full',
                        Icon && 'pl-9',
                        hasValue && 'pr-9',
                        error &&
                            'border-sale focus:border-sale focus:ring-rose-100',
                        className,
                    )}
                    {...rest}
                />
                {hasValue && (
                    <button
                        type="button"
                        onClick={handleClear}
                        tabIndex={-1}
                        aria-label="Clear"
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                    >
                        <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                )}
            </div>,
        );
    }

    // ---- file mode -----------------------------------------------------
    const compressOptions = compress === true ? {} : compress || null;

    const applyFilesToInput = (files) => {
        const dataTransfer = new DataTransfer();
        files.forEach((file) => dataTransfer.items.add(file));
        inputRef.current.files = dataTransfer.files;
    };

    const processFiles = async (rawFiles) => {
        let files = Array.from(rawFiles);

        if (compressOptions) {
            setIsCompressing(true);
            try {
                files = await Promise.all(
                    files.map((f) => compressImage(f, compressOptions)),
                );
            } finally {
                setIsCompressing(false);
            }
        }

        if (maxFileSizeMB) {
            const maxBytes = maxFileSizeMB * 1024 * 1024;
            const oversized = files.find((f) => f.size > maxBytes);
            if (oversized) {
                toast.error(`File size must not exceed ${maxFileSizeMB}MB.`);
                return;
            }
        }

        applyFilesToInput(files);
        setPreviewFiles(files);

        // Fire the caller's onChange now that inputRef.current.files
        // reflects the final (possibly compressed) file list — reading
        // e.target.files at this point gets the right value regardless of
        // whether this came from a native pick or a drop.
        onChange?.({ target: inputRef.current });
    };

    const handleNativeChange = (e) => {
        processFiles(e.target.files);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files?.length) {
            processFiles(e.dataTransfer.files);
        }
    };

    const handleClearFiles = (e) => {
        // Clicks inside a <label> forward to its associated control by
        // default — without this the "clear" click would also reopen the
        // native file picker.
        e.preventDefault();
        e.stopPropagation();
        if (inputRef.current) inputRef.current.value = '';
        setPreviewFiles([]);
        onChange?.({ target: inputRef.current });
    };

    const showClear = clearable && previewFiles.length > 0;

    return wrapped(
        <label
            htmlFor={inputId}
            onDragOver={
                draggable
                    ? (e) => {
                          e.preventDefault();
                          setIsDragOver(true);
                      }
                    : undefined
            }
            onDragLeave={draggable ? () => setIsDragOver(false) : undefined}
            onDrop={draggable ? handleDrop : undefined}
            className={cn(
                'relative flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed px-3 py-2 text-sm transition',
                showClear && 'pr-9',
                isDragOver
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-slate-300 text-slate-600 hover:border-brand-400',
                className,
            )}
        >
            <Upload className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="truncate">
                {isCompressing
                    ? 'Compressing…'
                    : previewFiles.length > 0
                      ? previewFiles.map((f) => f.name).join(', ')
                      : draggable
                        ? 'Choose a file or drag it here…'
                        : 'Choose a file…'}
            </span>
            <input
                type="file"
                id={inputId}
                multiple={multiple}
                required={required}
                ref={mergeRefs(ref, inputRef)}
                onChange={handleNativeChange}
                className="hidden"
                {...rest}
            />
            {showClear && (
                <button
                    type="button"
                    onClick={handleClearFiles}
                    tabIndex={-1}
                    aria-label="Clear"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                    <X className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
            )}
        </label>,
        preview && previewFiles.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
                {previewFiles.map((file, index) => (
                    <FilePreview
                        key={`${file.name}-${index}`}
                        file={file}
                        size={previewSize}
                    />
                ))}
            </div>
        ),
    );
});

export default Input;
