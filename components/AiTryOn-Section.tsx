"use client";

import { useState } from "react";
import Image from "next/image";
import {
    Upload,
    Sparkles,
    Loader2,
} from "lucide-react";



export default function AiTryOnSection() {
    const [personImage, setPersonImage] =
        useState<string | null>(null);

    const [clothImage, setClothImage] =
        useState<string | null>(null);

    const [generatedImage, setGeneratedImage] =
        useState<string | null>(null);

    const [isGenerating, setIsGenerating] =
        useState(false);

    const handleUpload = (
        file: File,
        type: "person" | "cloth"
    ) => {
        const imageUrl = URL.createObjectURL(file);

        if (type === "person") {
            setPersonImage(imageUrl);
        } else {
            setClothImage(imageUrl);
        }
    };

    const handleGenerate = async () => {
        setIsGenerating(true);

        // simulation
        setTimeout(() => {
            setGeneratedImage(personImage);
            setIsGenerating(false);
        }, 3000);
    };

    return (
        <section className="relative overflow-hidden py-28 px-6 bg-black">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-125 h-125 bg-purple-600/20 blur-[180px]" />
            <div className="absolute bottom-0 right-0 w-125 h-125 bg-blue-600/20 blur-[180px]" />

            <div className="relative max-w-7xl mx-auto">

                {/* Title */}
                <div className="text-center">

                    <h2 className="text-5xl md:text-6xl font-black text-white">
                        AI Fashion Generator
                    </h2>

                    <p className="mt-5 text-zinc-400 max-w-2xl mx-auto">
                        Upload your photo and clothing image.
                        Our AI will generate a realistic fashion result.
                    </p>

                </div>

                {/* Upload Cards */}
                <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 mt-20">

                    {/* Person */}
                    <UploadCard
                        title="Your Photo"
                        image={personImage}
                        onUpload={(file) =>
                            handleUpload(file, "person")
                        }
                    />

                    {/* Plus */}
                    <div className="hidden lg:flex items-center justify-center">

                        <div className="w-20 h-20 rounded-full border border-white/10 bg-white/5 text-white text-4xl font-bold flex items-center justify-center">
                            +
                        </div>

                    </div>

                    {/* Cloth */}
                    <UploadCard
                        title="Your Clothes"
                        image={clothImage}
                        onUpload={(file) =>
                            handleUpload(file, "cloth")
                        }
                    />

                </div>

                {/* Generate Button */}
                {personImage &&
                    clothImage &&
                    !generatedImage &&
                    !isGenerating && (
                        <div className="flex justify-center mt-12">

                            <button
                                onClick={handleGenerate}
                                className="
                  h-16
                  px-10
                  rounded-2xl
                  bg-white
                  text-black
                  font-bold
                  text-lg
                  flex
                  items-center
                  gap-3
                  hover:scale-105
                  transition-all
                  cursor-pointer
                "
                            >
                                <Sparkles size={22} />
                                Generate Outfit
                            </button>

                        </div>
                    )}

                {/* Loading */}
                {isGenerating && (
                    <div className="mt-20">

                        <div className="
              rounded-[40px]
              border
              border-white/10
              bg-white/3
              backdrop-blur-xl
              h-125
              flex
              flex-col
              items-center
              justify-center
            ">

                            <Loader2
                                size={70}
                                className="animate-spin text-white"
                            />

                            <h3 className="mt-8 text-4xl font-black text-white">
                                Generating...
                            </h3>

                            <p className="mt-3 text-zinc-400">
                                AI is creating your fashion photo
                            </p>

                        </div>

                    </div>
                )}

                {/* Result */}
                {generatedImage && (
                    <div className="mt-24">

                        <h3 className="text-center text-4xl font-black text-white mb-10">
                            Generated Result
                        </h3>

                        <div className="max-w-4xl mx-auto">

                            <div className="
                relative
                h-175
                rounded-[40px]
                overflow-hidden
                border
                border-white/10
              ">

                                <Image
                                    src={generatedImage}
                                    alt="Generated"
                                    fill
                                    className="object-cover"
                                />

                            </div>

                        </div>

                    </div>
                )}

            </div>
        </section>
    );
}

interface UploadCardProps {
    title: string;
    image: string | null;
    onUpload: (file: File) => void;
}

function UploadCard({
    title,
    image,
    onUpload,
}: UploadCardProps) {
    return (
        <label className="group block cursor-pointer">

            <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (file) {
                        onUpload(file);
                    }
                }}
            />

            <div
                className="
          h-105
          rounded-[40px]
          border
          border-white/10
          bg-white/3
          backdrop-blur-xl
          overflow-hidden
          transition-all
          hover:border-white/20
        "
            >

                {image ? (
                    <div className="relative w-full h-full">

                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                        />

                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center">

                        <div className="
              w-20
              h-20
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              text-white
            ">
                            <Upload size={30} />
                        </div>

                        <h3 className="mt-6 text-3xl font-bold text-white">
                            {title}
                        </h3>

                        <p className="mt-2 text-zinc-500">
                            Click to upload
                        </p>
                    </div>
                )}
            </div>
        </label>
    );
}