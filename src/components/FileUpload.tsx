import { FileText, RefreshCw, Trash2, UploadCloud } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";

import { Button } from "@/components/ui/button";
import { formatFileSize, getFileTypeLabel, RESUME_ACCEPT } from "@/lib/applicationValidation";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  id: string;
  file: File | null;
  error?: string | undefined;
  disabled?: boolean;
  describedBy?: string;
  /** Receives the chosen file, or null when the visitor removes it. */
  onSelect: (file: File | null) => void;
}

export function FileUpload({ id, file, error, disabled, describedBy, onSelect }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const openPicker = () => inputRef.current?.click();

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const dropped = event.dataTransfer.files[0];
    if (dropped) onSelect(dropped);
  };

  return (
    <div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={RESUME_ACCEPT}
        disabled={disabled}
        className="sr-only"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => {
          const chosen = event.target.files?.[0];
          // Clear the input so choosing the same file again still fires a change.
          event.target.value = "";
          if (chosen) onSelect(chosen);
        }}
      />

      {file ? (
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-foreground" title={file.name}>
              {file.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {formatFileSize(file.size)} · {getFileTypeLabel(file)}
            </p>
          </div>
          <div className="col-span-2 flex gap-2 sm:col-span-1">
            <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={openPicker}>
              <RefreshCw aria-hidden="true" />
              Replace
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onSelect(null)}
            >
              <Trash2 aria-hidden="true" />
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex flex-col items-center rounded-xl border-2 border-dashed px-6 py-9 text-center transition-colors",
            dragging ? "border-primary bg-accent" : "border-input bg-background",
            error && !dragging && "border-destructive/60",
            disabled && "opacity-60",
          )}
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <UploadCloud className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-4 font-medium text-foreground">Drag and drop your resume here</p>
          <p className="mt-1 text-sm text-muted-foreground">PDF or TXT, up to 5 MB</p>
          <Button
            type="button"
            variant="outline"
            className="mt-5 rounded-lg"
            disabled={disabled}
            onClick={openPicker}
          >
            Browse files
          </Button>
        </div>
      )}
    </div>
  );
}
