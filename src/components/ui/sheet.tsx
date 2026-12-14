"use client";

import * as React from "react";

interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, children, className }: SheetProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50" aria-hidden={!open}>
      <div className="inset-0 bg-navy-deep/80 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className={cn("fixed inset-0 z-50 flex h-full w-full", className)}>
        <div className="flex h-full w-full flex-col bg-navy-deep text-white">{children}</div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";

export interface SheetTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function SheetTrigger({ children, ...props }: SheetTriggerProps) {
  return <button {...props}>{children}</button>;
}

export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SheetContent({ children, className }: SheetContentProps) {
  return (
    <div className={cn("w-full max-w-none gap-0 border-0 bg-navy-deep p-0 text-white sm:max-w-none", className)}>
      {children}
    </div>
  );
}

export interface SheetCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function SheetClose({ children, ...props }: SheetCloseProps) {
  return <button className="pill pill-yellow" {...props}>{children}</button>;
}

export interface SheetTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function SheetTitle({ children, className }: SheetTitleProps) {
  return <h2 className={cn("sr-only", className)}>{children}</h2>;
}
