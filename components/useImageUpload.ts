/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useCallback } from "react";
import { useUploadThing } from "@/lib/uploadthing";
import { toast } from "sonner";

export function useImageUpload(maxImages = 4) {
  const [images, setImages] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const { startUpload } = useUploadThing("imageUploader", {
    onClientUploadComplete: (res) => {
      if (!res) return;

      setImages((prev) =>
        prev.map((img) => {
          const uploaded = res.find((r) => r.name === img.file.name);

          return uploaded
            ? {
                ...img,
                uploaded: true,
                url: uploaded.url,
              }
            : img;
        }),
      );

      setUploading(false);
      setProgress(0);
    },

    onUploadError: (error) => {
      toast.error(error.message);
      setUploading(false);
      setProgress(0);
    },

    onUploadProgress: setProgress,
  });

  const addImages = useCallback(
    async (files: File[]) => {
      const remaining = maxImages - images.length;

      if (remaining <= 0) {
        toast.error("Max images reached");
        return;
      }

      const selected = files.slice(0, remaining);

      const newImages = selected.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        uploaded: false,
      }));

      setImages((prev) => [...prev, ...newImages]);
      setUploading(true);

      await startUpload(selected, {});
    },
    [images.length, maxImages, startUpload],
  );

  return {
    images,
    setImages,
    uploading,
    progress,
    addImages,
  };
}
