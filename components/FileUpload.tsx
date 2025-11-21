"use client";

import { useRef } from "react";

interface FileUploadProps {
  onFileLoad: (content: string) => void;
  onError: (error: string) => void;
}

export function FileUpload({ onFileLoad, onError }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".json")) {
      onError("Please select a JSON file");
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const content = e.target?.result as string;
      onFileLoad(content);
    };

    reader.onerror = () => {
      onError("Failed to read file");
    };

    reader.readAsText(file);

    // Reset input after reading
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <input
      ref={fileInputRef}
      type="file"
      accept=".json"
      className="hidden"
      onChange={handleFileChange}
    />
  );
}
