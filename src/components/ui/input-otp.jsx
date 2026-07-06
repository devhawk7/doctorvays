import React, { useMemo } from "react";

export function InputOTP({ children, value, onChange, ...props }) {
  const sharedProps = { value, onChange, ...props };
  return <div className="flex items-center justify-center gap-3">{React.Children.map(children, (child) => React.cloneElement(child, sharedProps))}</div>;
}

export function InputOTPGroup({ children }) {
  return <>{children}</>;
}

export function InputOTPSlot({ index, value, onChange, autoFocus }) {
  const handleChange = (e) => {
    const nextValue = e.target.value.slice(0, 1);
    onChange((current) => {
      const chars = current.split("");
      chars[index] = nextValue;
      return chars.join("");
    });
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={1}
      value={value?.[index] || ""}
      onChange={handleChange}
      className="w-12 h-12 rounded-2xl border border-border bg-white text-center text-lg font-medium outline-none focus:border-navy focus:ring-1 focus:ring-navy/10"
      autoFocus={autoFocus && index === 0}
    />
  );
}
