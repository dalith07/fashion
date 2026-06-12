// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { Sparkles, Loader2 } from "lucide-react";
// import UploadCard from "./uploadCard";

// export default function AiTryOnSection() {
//     const [personImage, setPersonImage] =
//         useState<string | null>(null);

//     const [clothImage, setClothImage] =
//         useState<string | null>(null);

//     const [generatedImage, setGeneratedImage] =
//         useState<string | null>(null);

//     const [isGenerating, setIsGenerating] =
//         useState(false);

//     const [errorMessage, setErrorMessage] =
//         useState<string | null>(null);

//     const [timeElapsed, setTimeElapsed] = useState(0);
//     const estimated = 30 - timeElapsed;
//     // const handleGenerate = async () => {
//     //     setIsGenerating(true);

//     //     setTimeout(() => {
//     //         setGeneratedImage(personImage);
//     //         setIsGenerating(false);
//     //     }, 2500);
//     // };

//     const handleGenerate = async () => {
//         if (!personImage || !clothImage) return;

//         setIsGenerating(true);
//         setErrorMessage(null);
//         setGeneratedImage(null);
//         setTimeElapsed(0); // reset timer

//         const interval = setInterval(() => {
//             setTimeElapsed((prev) => prev + 1);
//         }, 1000);

//         try {
//             const response = await fetch("/api/try-on", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     personImage,
//                     clothImage,
//                 }),
//             });

//             const data = await response.json();

//             if (!response.ok || !data.success || !data.imageUrl) {
//                 setErrorMessage(
//                     data.message || "Failed to generate image"
//                 );
//                 return;
//             }

//             setGeneratedImage(data.imageUrl);
//         } catch (error) {
//             console.error(error);
//             setErrorMessage("Something went wrong. Please try again.");
//         } finally {
//             clearInterval(interval); // stop timer
//             setIsGenerating(false);
//         }
//     };

//     console.log("generatedImage:🙌🙌", generatedImage);

//     return (
//         <section className="py-28 px-6 bg-black">
//             <div className="text-center">
//                 <h2 className="text-5xl font-black text-white">
//                     AI Fashion Try-On
//                 </h2>

//                 <p className="text-zinc-400 mt-4">
//                     Upload your photo and clothing
//                 </p>
//             </div>

//             <div className="grid lg:grid-cols-2 gap-10 mt-16">
//                 <UploadCard
//                     title="Your Photo"
//                     image={personImage}
//                     onUploadAction={(url) =>
//                         setPersonImage(url)
//                     }
//                 />

//                 <UploadCard
//                     title="Clothing"
//                     image={clothImage}
//                     onUploadAction={(url) =>
//                         setClothImage(url)
//                     }
//                 />
//             </div>

//             {personImage &&
//                 clothImage &&
//                 !isGenerating && (
//                     <div className="flex justify-center mt-10">
//                         <button
//                             onClick={handleGenerate}
//                             className="
//                                 px-8 py-4
//                                 bg-white
//                                 text-black
//                                 rounded-xl
//                                 font-bold hover:cursor-pointer
//                                 flex items-center gap-2
//                             "
//                         >
//                             <Sparkles />
//                             Generate
//                         </button>
//                     </div>
//                 )}

//             {errorMessage && (
//                 <div className="mt-10 mx-auto max-w-xl rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-4 text-center text-red-300">
//                     {errorMessage}
//                 </div>
//             )}

//             {isGenerating && (
//                 <div className="mt-16 text-center">
//                     <Loader2
//                         size={60}
//                         className="animate-spin text-white mx-auto"
//                     />

//                     {/* <p className="text-zinc-400 mt-4">
//                         Generating... this may take up to 30 seconds
//                     </p> */}
//                     {/* 
//                     <p className="text-zinc-400 mt-4">
//                         Generating... {timeElapsed}s | ~{estimated > 0 ? estimated : 0}s left
//                     </p> */}

//                     <p className="text-zinc-400 mt-4">
//                         Generating... {timeElapsed}s elapsed
//                     </p>
//                 </div>
//             )}

//             {generatedImage && generatedImage.startsWith("http") && (
//                 <div className="mt-16">
//                     <h3 className="text-center text-white text-3xl font-bold mb-6">
//                         Result
//                     </h3>

//                     <div className="relative h-150 rounded-3xl overflow-hidden">
//                         {/* <Image
//                             src={generatedImage}
//                             alt="Result"
//                             fill
//                             className="object-cover"
//                         /> */}

//                         <Image
//                             src={generatedImage}
//                             alt="Result"
//                             width={350}
//                             height={350}
//                             className=""
//                         />
//                     </div>
//                 </div>
//             )}
//         </section>
//     );
// }

//////////////////////////////////////////////////////////////////

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, Loader2 } from "lucide-react";
import UploadCard from "./uploadCard";

export default function AiTryOnSection() {
    const [personImage, setPersonImage] =
        useState<string | null>(null);

    const [clothImage, setClothImage] =
        useState<string | null>(null);

    const [generatedImage, setGeneratedImage] =
        useState<string | null>(null);

    const [isGenerating, setIsGenerating] =
        useState(false);

    const [errorMessage, setErrorMessage] =
        useState<string | null>(null);

    const [timeElapsed, setTimeElapsed] = useState(0);

    // ✅ console.log فقط لما تتغير قيمة generatedImage
    useEffect(() => {
        console.log("generatedImage:🙌🙌", generatedImage);
    }, [generatedImage]);

    const handleGenerate = async () => {
        if (!personImage || !clothImage) return;

        setIsGenerating(true);
        setErrorMessage(null);
        setGeneratedImage(null);
        setTimeElapsed(0);

        const interval = setInterval(() => {
            setTimeElapsed((prev) => prev + 1);
        }, 1000);

        try {
            const response = await fetch("/api/try-on", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    personImage,
                    clothImage,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success || !data.imageUrl) {
                setErrorMessage(
                    data.message || "Failed to generate image"
                );
                return;
            }

            setGeneratedImage(data.imageUrl);
        } catch (error) {
            console.error(error);
            setErrorMessage("Something went wrong. Please try again.");
        } finally {
            clearInterval(interval);
            setIsGenerating(false);
        }
    };

    return (
        <section className="py-28 px-6 bg-black">
            <div className="text-center">
                <h2 className="text-5xl font-black text-white">
                    AI Fashion Try-On
                </h2>

                <p className="text-zinc-400 mt-4">
                    Upload your photo and clothing
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 mt-16">
                <UploadCard
                    title="Your Photo"
                    image={personImage}
                    onUploadAction={(url) =>
                        setPersonImage(url)
                    }
                />

                <UploadCard
                    title="Clothing"
                    image={clothImage}
                    onUploadAction={(url) =>
                        setClothImage(url)
                    }
                />
            </div>

            {personImage &&
                clothImage &&
                !isGenerating && (
                    <div className="flex justify-center mt-10">
                        <button
                            onClick={handleGenerate}
                            className="
                                px-8 py-4
                                bg-white
                                text-black
                                rounded-xl
                                font-bold hover:cursor-pointer
                                flex items-center gap-2
                            "
                        >
                            <Sparkles />
                            Generate
                        </button>
                    </div>
                )}

            {errorMessage && (
                <div className="mt-10 mx-auto max-w-xl rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-4 text-center text-red-300">
                    {errorMessage}
                </div>
            )}

            {isGenerating && (
                <div className="mt-16 text-center">
                    <Loader2
                        size={60}
                        className="animate-spin text-white mx-auto"
                    />

                    <p className="text-zinc-400 mt-4">
                        Generating... {timeElapsed}s elapsed
                    </p>
                </div>
            )}

            {generatedImage && generatedImage.startsWith("http") && (
                <div className="mt-16">
                    <h3 className="text-center text-white text-3xl font-bold mb-6">
                        Result
                    </h3>

                    <div className="relative h-150 rounded-3xl overflow-hidden">
                        <Image
                            src={generatedImage}
                            alt="Result"
                            width={350}
                            height={350}
                            className=""
                        />
                    </div>
                </div>
            )}
        </section>
    );
}