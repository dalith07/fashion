"use client";

import Image from "next/image";
import { Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useUploadThing } from "@/lib/uploadthing";
import { useCallback, useState } from "react";

interface UploadCardProps {
    title: string;
    image: string | null;
    onUploadAction: (url: string) => void;
}

export default function UploadCard({
    title,
    image,
    onUploadAction,
}: UploadCardProps) {
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const { startUpload } = useUploadThing("imageUploader", {
        onClientUploadComplete: (res) => {
            setUploading(false);
            setUploadProgress(100);

            const uploadedUrl =
                res?.[0]?.ufsUrl || res?.[0]?.url;

            if (uploadedUrl) {
                onUploadAction(uploadedUrl);
            }
        },

        onUploadProgress: (progress) => {
            setUploadProgress(progress);
        },

        onUploadError: () => {
            setUploading(false);
            setUploadProgress(0);
        },
    });

    const onDrop = useCallback(
        async (acceptedFiles: File[]) => {
            if (!acceptedFiles.length) return;

            setUploading(true);
            setUploadProgress(0);

            await startUpload(
                [acceptedFiles[0]],
                {}
            );
        },
        [startUpload]
    );

    const { getRootProps, getInputProps, isDragActive } =
        useDropzone({
            onDrop,
            multiple: false,
            accept: {
                "image/*": [".png", ".jpg", ".jpeg"],
            },
        });

    return (
        <div
            {...getRootProps()}
            className="
                relative
                h-125
                rounded-[40px]
                overflow-hidden
                border border-white/10
                bg-white/5
                hover:border-white/20
                transition-all
                cursor-pointer
                flex items-center justify-center
            "
        >
            <input {...getInputProps()} />

            {image ? (
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                />
            ) : (
                <div className="text-center text-white z-10">
                    <div
                        className={`
                            w-16 h-16
                            rounded-full
                            bg-white/10
                            flex items-center justify-center
                            mx-auto
                            transition-all
                            ${isDragActive
                                ? "scale-110 bg-white/20"
                                : ""
                            }
                        `}
                    >
                        <Upload size={26} />
                    </div>

                    <h3 className="mt-5 text-2xl font-bold">
                        {title}
                    </h3>

                    <p className="text-zinc-400 mt-2">
                        Drag & Drop or Click
                    </p>
                </div>
            )}

            {uploading && (
                <div className="absolute inset-0 bg-black/30 backdrop-blur-xl flex flex-col items-center justify-center z-20">
                    <div className="w-3/4 h-4 bg-white/20 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-white transition-all duration-300"
                            style={{
                                width: `${uploadProgress}%`,
                            }}
                        />
                    </div>

                    <p className="text-white mt-4 font-bold">
                        {uploadProgress}%
                    </p>
                </div>
            )}
        </div>
    );
}