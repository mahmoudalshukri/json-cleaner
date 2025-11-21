"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

interface ValidationMessageProps {
  isValid: boolean;
  error?: string;
}

export function ValidationMessage({ isValid, error }: ValidationMessageProps) {
  if (isValid) {
    return (
      <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />

        <Badge
          variant="outline"
          className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700">
          Valid JSON
        </Badge>
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        variant="destructive"
        className="border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/20">
        <AlertCircle className="h-5 w-5" />

        <AlertDescription className="flex flex-col gap-2">
          <Badge
            variant="outline"
            className="w-fit bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700">
            Invalid JSON
          </Badge>

          <span className="text-sm font-mono text-red-800 dark:text-red-200">
            {error}
          </span>
        </AlertDescription>
      </Alert>
    );
  }

  return null;
}
