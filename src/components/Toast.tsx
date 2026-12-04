import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 glass-panel px-4 py-3 rounded-xl text-xs font-medium text-slate-900 shadow-lg flex items-center gap-2"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
      <span id="toastMessage">{message}</span>
    </div>
  );
}
