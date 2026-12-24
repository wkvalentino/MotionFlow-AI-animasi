import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastOptions {
  type: ToastType;
  title: string;
  description?: string;
  durationMs?: number;
}

interface ToastItem extends ToastOptions {
  id: string;
  durationMs: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
  toast: {
    success: (title: string, description?: string, durationMs?: number) => string;
    error: (title: string, description?: string, durationMs?: number) => string;
    info: (title: string, description?: string, durationMs?: number) => string;
  };
}

const ToastContext = createContext<ToastContextValue | null>(null);

const MAX_VISIBLE_TOASTS = 4;

const DEFAULT_DURATION_MS: Record<ToastType, number> = {
  success: 4500,
  info: 4200,
  error: 6500,
};

const TOAST_STYLES: Record<
  ToastType,
  {
    container: string;
    accentBar: string;
    iconWrapper: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  success: {
    container: 'border-emerald-400/40 shadow-emerald-950/40',
    accentBar: 'bg-emerald-400',
    iconWrapper: 'bg-emerald-500/15 text-emerald-400 border-emerald-400/30',
    Icon: CheckCircle2,
  },
  error: {
    container: 'border-rose-400/45 shadow-rose-950/40',
    accentBar: 'bg-rose-400',
    iconWrapper: 'bg-rose-500/15 text-rose-400 border-rose-400/30',
    Icon: AlertTriangle,
  },
  info: {
    container: 'border-sky-400/40 shadow-sky-950/40',
    accentBar: 'bg-sky-400',
    iconWrapper: 'bg-sky-500/15 text-sky-400 border-sky-400/30',
    Icon: Info,
  },
};

const ToastCard: React.FC<{
  item: ToastItem;
  onDismiss: (id: string) => void;
}> = ({ item, onDismiss }) => {
  const [isHovered, setIsHovered] = useState(false);
  const remainingRef = useRef<number>(item.durationMs);
  const startedAtRef = useRef<number>(Date.now());
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isHovered) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(800, remainingRef.current - elapsed);
      return;
    }

    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      onDismiss(item.id);
    }, remainingRef.current);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isHovered, item.id, onDismiss]);

  const style = TOAST_STYLES[item.type];
  const Icon = style.Icon;
  const isError = item.type === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`toast-enter pointer-events-auto relative overflow-hidden rounded-xl bg-[#101B2E]/95 backdrop-blur-md border shadow-2xl px-4 py-3.5 flex items-start gap-3 ${style.container}`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 bottom-0 w-1 ${style.accentBar}`}
      />

      <div
        className={`mt-0.5 w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${style.iconWrapper}`}
      >
        <Icon className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0 pr-1">
        <p className="text-xs font-bold text-slate-50 leading-snug">
          {item.title}
        </p>
        {item.description && (
          <p className="text-xs text-slate-300 mt-1 leading-relaxed break-words">
            {item.description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label="Tutup notifikasi"
        className="p-1 rounded-md text-slate-400 hover:text-slate-100 hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback((options: ToastOptions) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const durationMs = options.durationMs ?? DEFAULT_DURATION_MS[options.type];
    const nextToast: ToastItem = {
      ...options,
      id,
      durationMs,
    };

    setToasts((prev) => [...prev.slice(-(MAX_VISIBLE_TOASTS - 1)), nextToast]);
    return id;
  }, []);

  const contextValue = useMemo<ToastContextValue>(
    () => ({
      showToast,
      dismissToast,
      toast: {
        success: (title, description, durationMs) =>
          showToast({ type: 'success', title, description, durationMs }),
        error: (title, description, durationMs) =>
          showToast({ type: 'error', title, description, durationMs }),
        info: (title, description, durationMs) =>
          showToast({ type: 'info', title, description, durationMs }),
      },
    }),
    [showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        aria-label="Notifikasi sistem"
        className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 w-full max-w-sm pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((item) => (
          <ToastCard key={item.id} item={item} onDismiss={dismissToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast harus digunakan di dalam ToastProvider.');
  }
  return ctx;
}
