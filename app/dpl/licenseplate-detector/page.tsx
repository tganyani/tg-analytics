// components/AIPredictionVideo.tsx
"use client";

import { useState } from "react";


export default function AIPredictionVideo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-3">Zimbabwe vehicle license plate detection</h2>

      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center text-white">
            Loading video...
          </div>
        )}

         
          <video
            className="w-full h-full"
            controls
            onLoadedData={() => setLoading(false)}
          >
            <source src="/zimplate-detector.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        
      </div>

      <p className="mt-3 text-sm text-gray-500">
        This demo shows a computer vision model detecting and reading Zimbabwe vehicle license plates in real time.
      </p>
    </div>
  );
}