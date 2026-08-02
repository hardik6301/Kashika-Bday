"use client";

import { cn } from "@/lib/utils";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { featuredPhotos, wallPhotos } from "@/data/photos";
import { useIsMobile } from "@/hooks/useMedia";

export const INFINITE_IMAGE_FIELD_IMAGES: string[] = [
  ...wallPhotos.map((p) => p.src),
  ...featuredPhotos.map((p) => p.src),
].slice(0, 16);

export interface InfiniteImageFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  className?: string;
  images?: string[];
  imageWidth?: number;
  imageHeight?: number;
  gap?: number;
  maxSpeed?: number;
  smoothing?: number;
  borderRadius?: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const clampedR = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + clampedR, y);
  ctx.lineTo(x + w - clampedR, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + clampedR);
  ctx.lineTo(x + w, y + h - clampedR);
  ctx.quadraticCurveTo(x + w, y + h, x + w - clampedR, y + h);
  ctx.lineTo(x + clampedR, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - clampedR);
  ctx.lineTo(x, y + clampedR);
  ctx.quadraticCurveTo(x, y, x + clampedR, y);
  ctx.closePath();
}

export function InfiniteImageField({
  className,
  images = INFINITE_IMAGE_FIELD_IMAGES,
  imageWidth,
  imageHeight,
  gap,
  maxSpeed,
  smoothing = 0.08,
  borderRadius = 16,
  ...rest
}: InfiniteImageFieldProps) {
  const mobile = useIsMobile();
  const dims = useMemo(
    () => ({
      imageWidth: imageWidth ?? (mobile ? 120 : 170),
      imageHeight: imageHeight ?? (mobile ? 160 : 230),
      gap: gap ?? (mobile ? 14 : 22),
      maxSpeed: maxSpeed ?? (mobile ? 3.2 : 4.2),
      imageCount: mobile ? 10 : 16,
    }),
    [imageWidth, imageHeight, gap, maxSpeed, mobile]
  );

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImagesRef = useRef<HTMLImageElement[]>([]);
  const dimsRef = useRef({ w: 0, h: 0 });
  const camRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const isInsideRef = useRef(false);
  const rafRef = useRef<number>(0);
  const dprRef = useRef(1);
  const shownImages = useMemo(
    () => images.slice(0, dims.imageCount),
    [images, dims.imageCount]
  );

  useEffect(() => {
    const imgs = shownImages.map((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      return img;
    });
    loadedImagesRef.current = imgs;
  }, [shownImages]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w: W, h: H } = dimsRef.current;
    if (W === 0 || H === 0) {
      rafRef.current = requestAnimationFrame(draw);
      return;
    }

    const dpr = dprRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { imageWidth: iw, imageHeight: ih, gap: g, maxSpeed: speed } = dims;
    const cellW = iw + g;
    const cellH = ih + g;
    const imgs = loadedImagesRef.current;
    const numImages = Math.max(imgs.length, 1);

    const tx = isInsideRef.current
      ? (mouseRef.current.x - 0.5) * 2 * speed
      : 0.28;
    const ty = isInsideRef.current
      ? (mouseRef.current.y - 0.5) * 2 * speed
      : 0.16;

    velRef.current.x += (tx - velRef.current.x) * smoothing;
    velRef.current.y += (ty - velRef.current.y) * smoothing;
    camRef.current.x += velRef.current.x;
    camRef.current.y += velRef.current.y;

    const camX = camRef.current.x;
    const camY = camRef.current.y;

    ctx.clearRect(0, 0, W, H);

    const colMin = Math.floor((camX - W / 2) / cellW) - 1;
    const colMax = Math.ceil((camX + W / 2) / cellW) + 1;
    const rowMin = Math.floor((camY - H / 2) / cellH) - 1;
    const rowMax = Math.ceil((camY + H / 2) / cellH) + 1;

    for (let row = rowMin; row <= rowMax; row++) {
      for (let col = colMin; col <= colMax; col++) {
        const sx = col * cellW - camX + W / 2 - iw / 2;
        const sy = row * cellH - camY + H / 2 - ih / 2;
        const imgIdx =
          Math.abs(col * 7 + row * 13 + ((col * row * 3) | 0)) % numImages;
        const img = imgs[imgIdx];

        ctx.save();
        drawRoundedRect(ctx, sx, sy, iw, ih, borderRadius);
        ctx.clip();

        if (img && img.complete && img.naturalWidth > 0) {
          ctx.drawImage(img, sx, sy, iw, ih);
        } else {
          ctx.fillStyle = "rgba(232,90,107,0.12)";
          ctx.fillRect(sx, sy, iw, ih);
        }
        ctx.restore();

        ctx.save();
        drawRoundedRect(ctx, sx, sy, iw, ih, borderRadius);
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
    }

    rafRef.current = requestAnimationFrame(draw);
  }, [dims, smoothing, borderRadius]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75);
      dprRef.current = dpr;
      dimsRef.current = { w: rect.width, h: rect.height };
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const setFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (clientX - rect.left) / Math.max(rect.width, 1),
        y: (clientY - rect.top) / Math.max(rect.height, 1),
      };
    };

    const onMove = (e: MouseEvent) => {
      isInsideRef.current = true;
      setFromClient(e.clientX, e.clientY);
    };
    const onEnter = () => {
      isInsideRef.current = true;
    };
    const onLeave = () => {
      isInsideRef.current = false;
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      isInsideRef.current = true;
      setFromClient(t.clientX, t.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      setFromClient(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      isInsideRef.current = false;
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseenter", onEnter);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseenter", onEnter);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, [draw, mobile]);

  return (
    <div
      {...rest}
      className={cn("relative h-full w-full touch-none overflow-hidden", className)}
    >
      <canvas ref={canvasRef} className="block h-full w-full bg-transparent" />
    </div>
  );
}

export default InfiniteImageField;
