import {useEffect} from 'react';
import {Download, X} from 'lucide-react';

interface PhotoViewerModalProps {
  imageUrl: string | null;
  caption: string;
  onClose: () => void;
}

export function PhotoViewerModal({imageUrl, caption, onClose}: PhotoViewerModalProps) {
  useEffect(() => {
    if (!imageUrl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'Full-size photograph'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#180306]/94 p-4 sm:p-8 backdrop-blur-sm"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between gap-4">
          <p className="font-body text-[17px] text-[#fff4de] truncate">{caption}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f0c865]/45 text-[#f0c865] transition-colors hover:bg-[#f0c865]/15 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <img
          src={imageUrl}
          alt={caption}
          referrerPolicy="no-referrer"
          className="max-h-[75vh] w-auto rounded-xl border border-[#f0c865]/30 object-contain shadow-2xl"
        />

        <a
          href={imageUrl}
          download
          className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#f0c865]/50 px-5 py-2 font-display text-[11px] tracking-[0.14em] uppercase text-[#f0c865] transition-colors hover:bg-[#f0c865]/15 whitespace-nowrap shrink-0"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Download Image
        </a>
      </div>
    </div>
  );
}
