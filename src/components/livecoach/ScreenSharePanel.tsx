import React, { useState, useRef, useEffect } from 'react';

export const ScreenSharePanel: React.FC = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCapture = async () => {
    try {
      const media = await navigator.mediaDevices.getDisplayMedia({ video: true });
      setStream(media);
    } catch (err) {
      console.error('Screen capture error:', err);
    }
  };

  const stopCapture = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="screen-share-panel p-2 bg-surface-900 rounded-lg">
      {stream ? (
        <div className="flex flex-col items-center">
          <video ref={videoRef} autoPlay muted playsInline className="w-full h-auto rounded" />
          <button onClick={stopCapture} className="mt-2 px-3 py-1 bg-rose-600 text-white rounded hover:bg-rose-500">
            Stop Capture
          </button>
        </div>
      ) : (
        <button onClick={startCapture} className="px-3 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-500">
          Start Capture
        </button>
      )}
    </div>
  );
};