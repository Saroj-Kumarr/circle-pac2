"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { FileSpreadsheet, Upload, X } from "lucide-react";
import { toast } from "sonner";

interface ImportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function ImportModal({
  open,
  onOpenChange,
  onSuccess,
}: ImportModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadError(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setUploadError(false);

    const formData = new FormData();
    formData.append("voters_file", file); // backend expects 'voters_file'

    try {
      const response = await fetch(
        "https://cpac.marketsverse.com/admin/v1/upload/voters",
        {
          method: "POST",
          body: formData,
        }
      );

      setUploading(false);

      const finalResponse = await response.json();

      console.log("Upload response:", finalResponse);
      onSuccess?.();

      if (finalResponse.success) {
        toast.success("File uploaded successfully. Processing has started.");
        // Close the modal after showing the toast
        onOpenChange(false);
        setFile(null);
      } else {
        setUploadError(true);
        const msg = await safeErrorMessage(response);
        toast.error(msg || "Upload failed. Please try again.");
      }
    } catch (error) {
      setUploading(false);
      setUploadError(true);
      toast.error("Network error while uploading. Please try again.");
    }
  };

  const resetUpload = () => {
    setFile(null);
    setUploading(false);
    setUploadError(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Import Voters</DialogTitle>
          <DialogDescription>
            Upload a CSV or Excel file with voter data.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!file && (
            <div className="border-2 border-dashed rounded-lg p-6 text-center">
              <FileSpreadsheet className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm mb-2">
                Drag and drop your file here or click to browse
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                Supports CSV, XLS, XLSX (max 10MB)
              </p>
              <Input
                id="file-upload"
                type="file"
                accept=".csv,.xls,.xlsx"
                className="hidden"
                onChange={handleFileChange}
              />
              <Button asChild variant="outline">
                <Label htmlFor="file-upload">Select File</Label>
              </Button>
            </div>
          )}

          {file && !uploadError && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-md">
                <div className="flex items-center">
                  <FileSpreadsheet className="h-5 w-5 mr-2 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={resetUpload}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {uploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Uploading...</span>
                  </div>
                  {/* Optional: give a static value or wire it to real progress if your API supports it */}
                  <Progress className="h-2" value={60} />
                </div>
              )}
            </div>
          )}

          {uploadError && (
            <Alert variant="destructive">
              <X className="h-4 w-4" />
              <AlertDescription>
                There was an error uploading your file. Please try again.
              </AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {file && !uploading && (
            <Button onClick={handleUpload}>
              <Upload className="mr-2 h-4 w-4" />
              Upload
            </Button>
          )}
          {file && uploading && (
            <Button disabled>
              <Upload className="mr-2 h-4 w-4" />
              Uploading...
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Helper: try to extract error message from API response
async function safeErrorMessage(res: Response) {
  try {
    const data = await res.json();
    return data?.message || data?.error || "";
  } catch {
    return "";
  }
}
