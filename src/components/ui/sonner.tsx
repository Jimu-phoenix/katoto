"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function useToast() {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const toast = (props: Omit<Toast, "id">) => {
    const id = crypto.randomUUID();
    setToasts((t) => [{ ...props, id }, ...t]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 4000);
  };

  return { toast, toasts };
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return <ToastContext.Provider value={useToast()}>{children}</ToastContext.Provider>;
}

export const ToastContext = React.createContext<ReturnType<typeof useToast>>({
  toast: () => {},
  toasts: [],
});

export function useToastContext() {
  return React.useContext(ToastContext);
}

export function Toast({ title, description, action }: Toast) {
  return (
    <div className={cn("flex items-center gap-3 rounded-lg bg-background p-4", title ? "pr-2" : "")}>
      <div className="flex flex-col gap-1">
        {title && <h3 className="text-sm font-semibold">{title}</h3>}
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {action && <button className="text-sm font-medium">{action.label}</button>}
    </div>
  );
}

export function Toaster() {
  const { toasts } = useToastContext();
  return (
    <div className="fixed top-0 right-0 z-50 flex flex-col gap-2 p-4 pointer-events-none">
      {toasts.map((t) => (
        <Toast key={t.id} {...t} />
      ))}
    </div>
  );
}

interface Toast {
  id: string;
  title?: string;
  description?: string;
  action?: { label: string; onClick?: () => void };
}
