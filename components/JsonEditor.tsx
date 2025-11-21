"use client";

import { Textarea } from "@/components/ui/textarea";

interface JsonEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  className?: string;
}

export function JsonEditor({
  value,
  onChange,
  placeholder = "Paste your JSON here...",
  readOnly = false,
  className = "",
}: JsonEditorProps) {
  return (
    <Textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      className={`min-h-[500px] font-mono text-sm resize-none ${className}`}
      spellCheck={false}
    />
  );
}
