import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-20 z-[70] flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 text-sm shadow-sm ${
            t.type === 'success'
              ? 'border-[#174D35]/20 bg-white text-[#17251D]'
              : t.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-900'
              : 'border-[#DDE2D3] bg-white text-[#17251D]'
          }`}
        >
          {t.type === 'success' && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#174D35]" />
          )}
          {t.type === 'error' && (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          )}
          {t.type === 'info' && (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8A46]" />
          )}
          <span className="flex-1 leading-snug">{t.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            className="text-[#68776D] hover:text-[#17251D]"
            aria-label="Đóng thông báo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
