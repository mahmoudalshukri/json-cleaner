"use client";

import { JsonEditor } from "@/components/JsonEditor";

interface OutputPreviewProps {
  value: string;
  isValid: boolean;
  hasContent: boolean;
}

export function OutputPreview({
  value,
  isValid,
  hasContent,
}: OutputPreviewProps) {
  const getBorderColor = () => {
    if (!hasContent) return "border-border";
    return isValid
      ? "border-green-500 dark:border-green-600"
      : "border-red-500 dark:border-red-600";
  };

  return (
    <div
      className={`rounded-lg border-2 ${getBorderColor()} transition-colors duration-200`}>
      <JsonEditor
        value={value}
        onChange={() => {}}
        placeholder="Output will appear here..."
        readOnly
        className="border-0 focus-visible:ring-0 bg-slate-50 dark:bg-slate-900"
      />
    </div>
  );
}
