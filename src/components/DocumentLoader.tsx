import { useEffect, useRef, useState } from "react";


interface DocumentLoaderProps {
    image: HTMLImageElement
}

interface Point {
    x: number;
    y: number;
}


function drawPoint(ctx: CanvasRenderingContext2D, point: Point) {
    ctx.fillStyle = "blue";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 10, 0, 2 * Math.PI);
    ctx.fill();
}


export default function DocumentLoader({ image }: DocumentLoaderProps) {

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [LTCorner, setLTCorner] = useState<Point>();
    const [RTCorner, setRTCorner] = useState<Point>();
    const [LBCorner, setLBCorner] = useState<Point>();
    const [RBCorner, setRBCorner] = useState<Point>();

    useEffect(() => {
        const ctx = canvasRef.current?.getContext("2d");
        if (!ctx) {
            return;
        }
        const width = ctx.canvas.parentElement?.clientWidth || 500;
        const height = ctx.canvas.parentElement?.clientHeight || 500;

        if (!LTCorner) {
            setLTCorner({ x: 50, y: 50 });
            return;
        }

        if (!RTCorner) {
            setRTCorner({ x: width - 50, y: 50 });
            return;
        }

        if (!LBCorner) {
            setLBCorner({ x: 50, y: height - 50 });
            return;
        }

        if (!RBCorner) {
            setRBCorner({ x: width - 50, y: height - 50 });
            return;
        }

        console.log(LTCorner);
        console.log(RTCorner);
        console.log(LBCorner);
        console.log(RBCorner);


        const aspectRatio = image.width / image.height;

        ctx.canvas.width = width;
        ctx.canvas.height = height;

        if (width > image.width) {
            ctx.drawImage(image, 0, 0, image.width, image.width / aspectRatio);
        }
        else {
            ctx.drawImage(image, 0, 0, width, width / aspectRatio);
        }

        drawPoint(ctx, LTCorner);
        drawPoint(ctx, RTCorner);
        drawPoint(ctx, LBCorner);
        drawPoint(ctx, RBCorner);

    }, [canvasRef, LTCorner, RTCorner, LBCorner, RBCorner, image]);

    return (
        <div className="bg-white absolute top-0 left-0 w-full h-full flex flex-col p-4">
            <div className="grow">
                <canvas ref={canvasRef} className="w-full h-full"></canvas>
            </div>
            <div className="grow-0 p-2 flex justify-end items-center">
                <button className="p-3 flex justify-center items-center bg-orange-500 text-white rounded-xl text-xl font-bold">Cortar</button>
            </div>
        </div>
    );
}