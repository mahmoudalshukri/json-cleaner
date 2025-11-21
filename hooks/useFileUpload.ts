"use client";

import { useRef } from "react";

export function useFileUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return { fileInputRef, triggerUpload };
}
