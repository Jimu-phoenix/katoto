"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Select({ children, ...props }: SelectProps) {
  return <div {...props}>{children}</div>;
}

interface SelectGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SelectGroup({ children, ...props }: SelectGroupProps) {
  return <div {...props}>{children}</div>;
}

interface SelectValueProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function SelectValue({ children, ...props }: SelectValueProps) {
  return <span {...props}>{children}</span>;
}

interface SelectTriggerProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export function SelectTrigger({ children, ...props }: SelectTriggerProps) {
  return (
    <select
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        props.className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

interface SelectContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SelectContent({ children, ...props }: SelectContentProps) {
  return (
    <div
      className={cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md",
        props.className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface SelectItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  value: string;
}

export function SelectItem({ children, ...props }: SelectItemProps) {
  return (
    <div
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground",
        props.className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface SelectSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function SelectSeparator({ ...props }: SelectSeparatorProps) {
  return <div className="-mx-1 h-px bg-border" {...props} />;
}
