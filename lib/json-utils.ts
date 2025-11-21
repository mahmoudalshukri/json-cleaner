export interface ValidationResult {
  isValid: boolean;
  error?: string;
  formatted?: string;
}

export function validateJSON(input: string): ValidationResult {
  if (!input.trim()) {
    return { isValid: false, error: "Input is empty" };
  }

  try {
    const parsed = JSON.parse(input);
    return { isValid: true, formatted: JSON.stringify(parsed, null, 2) };
  } catch (error) {
    return {
      isValid: false,
      error: error instanceof Error ? error.message : "Invalid JSON",
    };
  }
}

export function formatJSON(input: string): string {
  try {
    const parsed = JSON.parse(input);
    return JSON.stringify(parsed, null, 2);
  } catch (error) {
    throw new Error("Cannot format invalid JSON");
  }
}

export function minifyJSON(input: string): string {
  try {
    const parsed = JSON.parse(input);
    return JSON.stringify(parsed);
  } catch (error) {
    throw new Error("Cannot minify invalid JSON");
  }
}

export function cleanJSON(input: string): string {
  let cleaned = input.trim();

  // Remove trailing commas before closing brackets
  cleaned = cleaned.replace(/,(\s*[}\]])/g, "$1");

  // Fix single quotes to double quotes
  cleaned = cleaned.replace(/'/g, '"');

  // Remove comments (single line and multi-line)
  cleaned = cleaned.replace(/\/\/.*$/gm, "");
  cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, "");

  try {
    const parsed = JSON.parse(cleaned);
    return JSON.stringify(parsed, null, 2);
  } catch (error) {
    return cleaned;
  }
}

export function fixCommonErrors(input: string): string {
  let fixed = input.trim();

  // Remove trailing commas
  fixed = fixed.replace(/,(\s*[}\]])/g, "$1");

  // Fix single quotes to double quotes for keys and values
  fixed = fixed.replace(/'/g, '"');

  // Remove comments
  fixed = fixed.replace(/\/\/.*$/gm, "");
  fixed = fixed.replace(/\/\*[\s\S]*?\*\//g, "");

  // Add missing commas between properties
  fixed = fixed.replace(/("\s*:\s*"[^"]*")(\s*)(")/g, "$1,$2$3");
  fixed = fixed.replace(/("\s*:\s*\d+)(\s*)(")/g, "$1,$2$3");
  fixed = fixed.replace(/("\s*:\s*(?:true|false|null))(\s*)(")/g, "$1,$2$3");

  // Try to parse and format
  try {
    const parsed = JSON.parse(fixed);
    return JSON.stringify(parsed, null, 2);
  } catch (error) {
    return fixed;
  }
}

export function downloadJSON(
  content: string,
  filename: string = "output.json",
): void {
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
  }
}
