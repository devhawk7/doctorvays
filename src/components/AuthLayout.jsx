import React from "react";

export default function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[var(--accent-gold)] mb-4 border border-[var(--accent-gold)]">
            <Icon className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[var(--text-primary)]">{title}</h1>
          {subtitle && <p className="text-[var(--text-secondary)] mt-2 text-sm">{subtitle}</p>}
        </div>
        <div className="bg-[var(--bg-secondary)] shadow-sm border border-[var(--border-color)] p-8">
          {children}
        </div>
        {footer && (
          <p className="text-center text-sm text-[var(--text-secondary)] mt-6">{footer}</p>
        )}
      </div>
    </div>
  );
}
