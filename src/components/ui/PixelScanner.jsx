import { useEffect, useRef } from 'react';

export default function PixelScanner({ image }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!image) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = image;

        let frameId;
        let scanLine = 0;
        let direction = 1;
        const width = canvas.width;
        const height = canvas.height;

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            const animate = () => {
                // Draw base image slightly dimmed
                ctx.globalAlpha = 1;
                ctx.drawImage(img, 0, 0, width, height);
                ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
                ctx.fillRect(0, 0, width, height);

                // Draw scan line
                ctx.beginPath();
                ctx.moveTo(0, scanLine);
                ctx.lineTo(width, scanLine);
                ctx.strokeStyle = '#00ffcc';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Draw scan area gradient
                const gradient = ctx.createLinearGradient(0, scanLine - 50, 0, scanLine);
                gradient.addColorStop(0, 'rgba(0, 255, 204, 0)');
                gradient.addColorStop(1, 'rgba(0, 255, 204, 0.2)');
                ctx.fillStyle = gradient;
                ctx.fillRect(0, scanLine - 50, width, 50);

                // Pixelate effect near scan line
                const pixelSize = 10;
                for (let x = 0; x < width; x += pixelSize) {
                    if (Math.random() > 0.9) {
                        ctx.fillStyle = `rgba(0, 255, 204, ${Math.random()})`;
                        ctx.fillRect(x, scanLine - 5, pixelSize, pixelSize);
                    }
                }

                // Move scan line
                scanLine += 2 * direction;
                if (scanLine > height || scanLine < 0) direction *= -1;

                frameId = requestAnimationFrame(animate);
            };
            animate();
        };

        return () => cancelAnimationFrame(frameId);
    }, [image]);

    return (
        <div className="relative w-full h-64 bg-black rounded-lg overflow-hidden border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <canvas ref={canvasRef} className="w-full h-full object-contain" />
            <div className="absolute top-2 right-2 flex items-center gap-2 bg-black/70 px-3 py-1 rounded-full border border-emerald-500/30">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-mono text-emerald-400">ANALYZING PIXELS...</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                <div className="h-full bg-emerald-500 animate-[progress_2s_ease-in-out_infinite]" style={{ width: '100%' }} />
            </div>
        </div>
    );
}
