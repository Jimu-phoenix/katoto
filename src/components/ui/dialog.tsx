"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children, className }: DialogProps) {
  return (
    <div className="fixed inset-0 z-50" aria-hidden={!open}>
      {open && (
        <>
          <div className="inset-0 bg-navy-deep/80 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
          <div className={cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg -translate-x-[50%] -translate-y-[50%] gap-4 border bg-background p-6 shadow-lg sm:rounded-lg", className)}>
            {children}
          </div>
        </>
      )}
    </div>
  );
}

interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function DialogTrigger({ open, onOpenChange, children, ...props }: DialogTriggerProps) {
  return (
    <button onClick={() => onOpenChange(!open)} {...props}>
      {children}
    </button>
  );
}

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function DialogContent({ children, className }: DialogContentProps) {
  return <div className={cn("relative", className)}>{children}</div>;
}

interface DialogOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function DialogOverlay({ className }: DialogOverlayProps) {
  return <div className={cn("fixed inset-0 z-50 bg-background/80 backdrop-blur-sm", className)} />;
}

interface DialogCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function DialogClose({ children, ...props }: DialogCloseProps) {
  return <button className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100" {...props}>{children}</button>;
}

interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function DialogTitle({ children, className }: DialogTitleProps) {
  return <h3 className={cn("text-lg font-semibold leading-none tracking-tight", className)}>{children}</h3>;
}

interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export function DialogDescription({ children, className }: DialogDescriptionProps) {
  return <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>;
}

const X = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export { X };
