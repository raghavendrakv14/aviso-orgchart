'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

const styles = {
  success: { bg: '#F0FDF4', border: '#86EFAC', text: '#166534', icon: '#16A34A' },
  error:   { bg: '#FEF2F2', border: '#FCA5A5', text: '#991B1B', icon: '#DC2626' },
  info:    { bg: '#EFF6FF', border: '#93C5FD', text: '#1E40AF', icon: '#3B82F6' },
};

function ToastCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const Icon = icons[toast.variant];
  const s = styles[toast.variant];

  useEffect(() => {
    const t = setTimeout(onDismiss, 3500);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="flex items-center gap-2.5 pl-3 pr-2 py-2.5 rounded-lg border shadow-md min-w-[260px] max-w-xs"
      style={{ background: s.bg, borderColor: s.border }}
    >
      <Icon className="w-4 h-4 flex-shrink-0" style={{ color: s.icon }} />
      <span className="flex-1 text-xs font-medium" style={{ color: s.text }}>{toast.message}</span>
      <button onClick={onDismiss} className="p-0.5 rounded opacity-60 hover:opacity-100 transition-opacity">
        <X className="w-3.5 h-3.5" style={{ color: s.text }} />
      </button>
    </motion.div>
  );
}

export function ToastContainer({ toasts, onDismiss }: ToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 items-end pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map(t => (
          <div key={t.id} className="pointer-events-auto">
            <ToastCard toast={t} onDismiss={() => onDismiss(t.id)} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// Hook
let toastListeners: ((t: ToastItem) => void)[] = [];

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const handler = (t: ToastItem) => setToasts(prev => [...prev, t]);
    toastListeners.push(handler);
    return () => { toastListeners = toastListeners.filter(l => l !== handler); };
  }, []);

  const dismiss = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  return { toasts, dismiss };
}

export function toast(message: string, variant: ToastVariant = 'info') {
  const item: ToastItem = { id: `toast-${Date.now()}-${Math.random()}`, message, variant };
  toastListeners.forEach(l => l(item));
}
