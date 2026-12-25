import { RotateCcw, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 animate-toast-in bg-[#18181B] text-white px-4 py-2.5 rounded-[8px] shadow-lg flex items-center gap-3 text-[13px]"
    >
      <span>{toast.text}</span>
      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={toast.onAction}
          className="font-semibold text-[#93B4FF] hover:text-white flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        aria-label="Tutup notifikasi"
        onClick={onDismiss}
        className="text-zinc-400 hover:text-white"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
