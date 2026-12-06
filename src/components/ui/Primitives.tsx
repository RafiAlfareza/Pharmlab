"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

export function Card({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-brand-border bg-white shadow-card transition-all",
        onClick && "cursor-pointer hover:border-brand-secondary hover:shadow-card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "mint" | "outline" | "warning" | "error" | "success";
  className?: string;
}) {
  const variants = {
    default: "bg-brand-primary text-white",
    mint: "bg-brand-accent text-brand-primary",
    outline: "border border-brand-border bg-white text-brand-text",
    warning: "bg-brand-warning-bg text-[#8A5B09] border border-[#F2D59B]",
    error: "bg-brand-error-bg text-brand-error border border-[#EAB8B8]",
    success: "bg-brand-success-bg text-brand-success border border-[#B5E0CE]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}) {
  const variants = {
    primary:
      "bg-brand-primary text-white hover:bg-brand-primary-hover shadow-sm disabled:opacity-50",
    secondary:
      "bg-brand-accent text-brand-primary hover:bg-[#CDE4D5] disabled:opacity-50",
    outline:
      "border border-brand-border bg-white text-brand-text hover:bg-brand-bg disabled:opacity-50",
    ghost: "text-brand-text hover:bg-brand-accent/50 disabled:opacity-50",
    danger:
      "bg-brand-error text-white hover:bg-[#A63E3E] disabled:opacity-50",
  };
  const sizes = {
    sm: "h-8 px-3 text-xs rounded-lg",
    md: "h-10 px-4 text-sm rounded-xl",
    lg: "h-11 px-5 text-sm rounded-xl",
  };
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary/30 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}

export function ScientificNotice({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: "info" | "warning" | "success";
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const styles = {
    info: {
      box: "border-brand-secondary/70 bg-brand-accent/45 text-brand-primary",
      icon: <Info className="h-4 w-4 shrink-0 text-brand-primary" />,
    },
    warning: {
      box: "border-[#E9C985] bg-brand-warning-bg text-[#6E4907]",
      icon: <AlertTriangle className="h-4 w-4 shrink-0 text-brand-warning" />,
    },
    success: {
      box: "border-[#AEDBC8] bg-brand-success-bg text-brand-success",
      icon: <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-success" />,
    },
  }[variant];

  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
        styles.box,
        className
      )}
    >
      <div className="mt-0.5">{styles.icon}</div>
      <div>
        {title && <p className="font-semibold mb-0.5">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export function Input({
  label,
  hint,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
}) {
  return (
    <label className="block space-y-1">
      {label && (
        <span className="block text-xs font-medium text-brand-text">{label}</span>
      )}
      <input
        {...props}
        className={cn(
          "w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-sm text-brand-text placeholder:text-brand-muted/60 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15",
          className
        )}
      />
      {hint && <span className="block text-[11px] text-brand-muted">{hint}</span>}
    </label>
  );
}

export function Select({
  label,
  children,
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
}) {
  return (
    <label className="block space-y-1">
      {label && (
        <span className="block text-xs font-medium text-brand-text">{label}</span>
      )}
      <select
        {...props}
        className={cn(
          "w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-sm text-brand-text focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15",
          className
        )}
      >
        {children}
      </select>
    </label>
  );
}
