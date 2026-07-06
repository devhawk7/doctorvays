import React from "react";

export function Label({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-obsidian/80">
      {children}
    </label>
  );
}
