"use client";

import { useState, useRef } from "react";
import { JsonEditor } from "@/components/JsonEditor";
import { OutputPreview } from "@/components/OutputPreview";
import { ActionToolbar } from "@/components/ActionToolbar";
import { ValidationMessage } from "@/components/ValidationMessage";
import { ThemeToggle } from "@/components/ThemeToggle";

import {
  validateJSON,
  formatJSON,
  minifyJSON,
  cleanJSON,
  fixCommonErrors,
  downloadJSON,
  copyToClipboard,
} from "@/lib/json-utils";

import { toast } from "sonner";
import { Code2 } from "lucide-react";

export default function HomePage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [hasValidated, setHasValidated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleValidate = () => {
    const result = validateJSON(input);
    setIsValid(result.isValid);
    setError(result.error);
    setHasValidated(true);

    if (result.isValid && result.formatted) {
      setOutput(result.formatted);
      toast.success("JSON is valid!");
    } else {
      setOutput("");
      toast.error("Invalid JSON");
    }
  };

  const handleFormat = () => {
    try {
      const formatted = formatJSON(input);
      setOutput(formatted);
      setIsValid(true);
      setError(undefined);
      setHasValidated(true);
      toast.success("JSON formatted successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Format failed");
    }
  };

  const handleMinify = () => {
    try {
      const minified = minifyJSON(input);
      setOutput(minified);
      setIsValid(true);
      setError(undefined);
      setHasValidated(true);
      toast.success("JSON minified successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Minify failed");
    }
  };

  const handleClean = () => {
    const cleaned = cleanJSON(input);
    setInput(cleaned);
    setOutput(cleaned);
    setIsValid(true);
    setError(undefined);
    setHasValidated(true);
    toast.success("JSON cleaned successfully!");
  };

  const handleFixErrors = () => {
    const fixed = fixCommonErrors(input);
    setInput(fixed);
    setOutput(fixed);
    const result = validateJSON(fixed);
    setIsValid(result.isValid);
    setError(result.error);
    setHasValidated(true);

    if (result.isValid) {
      toast.success("Common errors fixed!");
    } else {
      toast.warning("Some errors remain");
    }
  };

  const handleCopyOutput = async () => {
    if (output) {
      await copyToClipboard(output);
      toast.success("Output copied to clipboard!");
    }
  };

  const handleCopyInput = async () => {
    if (input) {
      await copyToClipboard(input);
      toast.success("Input copied to clipboard!");
    }
  };

  const handleDownload = () => {
    if (output) {
      downloadJSON(output);
      toast.success("JSON downloaded!");
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setIsValid(false);
    setError(undefined);
    setHasValidated(false);
    toast.info("All cleared!");
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".json")) {
      toast.error("Please select a JSON file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setInput(content);
      setHasValidated(false);
      toast.success("File loaded successfully!");
    };
    reader.onerror = () => {
      toast.error("Failed to read file");
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                JSON Cleaner
              </h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <ActionToolbar
            onClean={handleClean}
            onValidate={handleValidate}
            onFormat={handleFormat}
            onMinify={handleMinify}
            onCopyOutput={handleCopyOutput}
            onCopyInput={handleCopyInput}
            onDownload={handleDownload}
            onClear={handleClear}
            onUpload={handleUpload}
            onFixErrors={handleFixErrors}
            hasInput={!!input}
            hasOutput={!!output}
          />

          {hasValidated && (
            <ValidationMessage isValid={isValid} error={error} />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input */}
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                Input
              </h2>
              <div className="rounded-lg border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
                <JsonEditor
                  value={input}
                  onChange={setInput}
                  placeholder="Paste your JSON here..."
                  className="border-0 focus-visible:ring-0"
                />
              </div>
            </div>

            {/* Output */}
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                Output
              </h2>
              <OutputPreview
                value={output}
                isValid={isValid}
                hasContent={hasValidated}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-16 py-8 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Open Source • Built with Next.js + Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
