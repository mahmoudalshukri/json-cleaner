"use client";

import { Button } from "@/components/ui/button";
import {
  Sparkles,
  CheckCircle,
  Code2,
  Minimize2,
  Copy,
  Download,
  Trash2,
  Upload,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";

interface ActionToolbarProps {
  onClean: () => void;
  onValidate: () => void;
  onFormat: () => void;
  onMinify: () => void;
  onCopyOutput: () => void;
  onCopyInput: () => void;
  onDownload: () => void;
  onClear: () => void;
  onUpload: () => void;
  onFixErrors: () => void;
  hasInput: boolean;
  hasOutput: boolean;
}

export function ActionToolbar({
  onClean,
  onValidate,
  onFormat,
  onMinify,
  onCopyOutput,
  onCopyInput,
  onDownload,
  onClear,
  onUpload,
  onFixErrors,
  hasInput,
  hasOutput,
}: ActionToolbarProps) {
  const handleAction = (action: () => void, actionName: string) => {
    try {
      action();
    } catch (error) {
      toast.error(
        `${actionName} failed: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
      );
    }
  };

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
      {/* Upload */}
      <Button
        onClick={onUpload}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Upload className="h-4 w-4" />
        Upload
      </Button>

      <div className="w-px bg-slate-300 dark:bg-slate-700" />

      {/* Clean */}
      <Button
        onClick={() => handleAction(onClean, "Clean")}
        disabled={!hasInput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Sparkles className="h-4 w-4" />
        Clean
      </Button>

      {/* Validate */}
      <Button
        onClick={() => handleAction(onValidate, "Validate")}
        disabled={!hasInput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <CheckCircle className="h-4 w-4" />
        Validate
      </Button>

      {/* Format */}
      <Button
        onClick={() => handleAction(onFormat, "Format")}
        disabled={!hasInput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Code2 className="h-4 w-4" />
        Format
      </Button>

      {/* Minify */}
      <Button
        onClick={() => handleAction(onMinify, "Minify")}
        disabled={!hasInput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Minimize2 className="h-4 w-4" />
        Minify
      </Button>

      {/* Fix errors */}
      <Button
        onClick={() => handleAction(onFixErrors, "Fix Errors")}
        disabled={!hasInput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Wrench className="h-4 w-4" />
        Fix Errors
      </Button>

      <div className="w-px bg-slate-300 dark:bg-slate-700" />

      {/* Copy input */}
      <Button
        onClick={() => handleAction(onCopyInput, "Copy Input")}
        disabled={!hasInput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Copy className="h-4 w-4" />
        Copy Input
      </Button>

      {/* Copy output */}
      <Button
        onClick={() => handleAction(onCopyOutput, "Copy Output")}
        disabled={!hasOutput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Copy className="h-4 w-4" />
        Copy Output
      </Button>

      {/* Download */}
      <Button
        onClick={() => handleAction(onDownload, "Download")}
        disabled={!hasOutput}
        variant="outline"
        size="sm"
        className="gap-2 cursor-pointer">
        <Download className="h-4 w-4" />
        Download
      </Button>

      <div className="w-px bg-slate-300 dark:bg-slate-700" />

      {/* Clear */}
      <Button
        onClick={onClear}
        disabled={!hasInput && !hasOutput}
        variant="outline"
        size="sm"
        className="gap-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer">
        <Trash2 className="h-4 w-4" />
        Clear All
      </Button>
    </div>
  );
}
