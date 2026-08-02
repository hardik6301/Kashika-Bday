"use client";

import React, {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  createContext,
  useContext,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Html, Plane, Sphere } from "@react-three/drei";
import { Heart, X } from "lucide-react";
import { galaxyPhotos } from "@/data/photos";
import { useIsMobile } from "@/hooks/useMedia";

type Card = {
  id: string;
  imageUrl: string;
  alt: string;
  title: string;
};

type CardContextType = {
  selectedCard: Card | null;
  setSelectedCard: (card: Card | null) => void;
  cards: Card[];
};

const CardContext = createContext<CardContextType | undefined>(undefined);

function useCard() {
  const ctx = useContext(CardContext);
  if (!ctx) throw new Error("useCard must be used within CardProvider");
  return ctx;
}

function CardProvider({
  children,
  cards,
}: {
  children: React.ReactNode;
  cards: Card[];
}) {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  return (
    <CardContext.Provider value={{ selectedCard, setSelectedCard, cards }}>
      {children}
    </CardContext.Provider>
  );
}

function StarfieldBackground({ mobile = false }: { mobile?: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      2000
    );
    const renderer = new THREE.WebGLRenderer({
      antialias: !mobile,
      alpha: true,
      powerPreference: mobile ? "low-power" : "default",
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.15 : 1.5));
    renderer.setClearColor(0x1a1020, 1);
    mount.appendChild(renderer.domElement);

    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = mobile ? 900 : 2200;
    const positions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;
    }
    starsGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffc0d0,
      size: 0.9,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
    camera.position.z = 10;

    let animationId = 0;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      stars.rotation.y += 0.00012;
      stars.rotation.x += 0.00005;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
    };
  }, [mobile]);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
}

function FloatingCard({
  card,
  position,
}: {
  card: Card;
  position: {
    x: number;
    y: number;
    z: number;
  };
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { setSelectedCard } = useCard();

  useFrame(({ camera }) => {
    if (groupRef.current) groupRef.current.lookAt(camera.position);
  });

  return (
    <group ref={groupRef} position={[position.x, position.y, position.z]}>
      <Plane
        args={[4.5, 6]}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedCard(card);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <meshBasicMaterial transparent opacity={0} />
      </Plane>
      <Html
        transform
        distanceFactor={10}
        position={[0, 0, 0.01]}
        style={{
          transition: "all 0.3s ease",
          transform: hovered ? "scale(1.12)" : "scale(1)",
          pointerEvents: "none",
        }}
      >
        <div
          className="h-52 w-40 select-none overflow-hidden rounded-xl bg-[#2a1824] p-2.5 shadow-2xl"
          style={{
            boxShadow: hovered
              ? "0 25px 50px rgba(232, 90, 107, 0.45)"
              : "0 15px 30px rgba(0, 0, 0, 0.55)",
            border: hovered
              ? "2px solid rgba(232, 90, 107, 0.55)"
              : "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.imageUrl}
            alt={card.alt}
            className="h-40 w-full rounded-md object-cover"
            loading="lazy"
            draggable={false}
          />
          <p className="mt-1 truncate text-center text-xs font-medium text-white">
            {card.title}
          </p>
        </div>
      </Html>
    </group>
  );
}

function CardModal() {
  const { selectedCard, setSelectedCard } = useCard();
  const [isFavorited, setIsFavorited] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  if (!selectedCard) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSelectedCard(null);
      }}
    >
      <div className="relative mx-4 w-full max-w-sm">
        <button
          type="button"
          onClick={() => setSelectedCard(null)}
          className="absolute -top-10 right-0 cursor-pointer text-white transition-colors hover:text-rose-200"
        >
          <X className="h-7 w-7" />
        </button>
        <div
          ref={cardRef}
          className="rounded-2xl bg-[#24151d] p-4 text-white shadow-2xl"
        >
          <div className="relative mb-3 w-full" style={{ aspectRatio: "3 / 4" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedCard.imageUrl}
              alt={selectedCard.alt}
              className="absolute inset-0 h-full w-full rounded-xl object-cover"
            />
          </div>
          <h3 className="mb-3 text-center font-[family-name:var(--font-script)] text-2xl">
            {selectedCard.title}
          </h3>
          <button
            type="button"
            onClick={() => setIsFavorited((v) => !v)}
            className="mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--rose)] text-white transition active:scale-95"
          >
            <Heart
              className="h-4 w-4"
              fill={isFavorited ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

function CardGalaxy() {
  const { cards } = useCard();
  const cardPositions = useMemo(() => {
    const positions: { x: number; y: number; z: number }[] = [];
    const numCards = cards.length;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numCards; i++) {
      const y = 1 - (i / Math.max(numCards - 1, 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = (2 * Math.PI * i) / goldenRatio;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      // Spread across more orbital shells so denser galaxies don't overlap
      const layerRadius = 10 + (i % 5) * 2.8;
      positions.push({
        x: x * layerRadius,
        y: y * layerRadius * 0.85,
        z: z * layerRadius,
      });
    }
    return positions;
  }, [cards]);

  return (
    <>
      <Sphere args={[2, 24, 24]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#3a1f2e" transparent opacity={0.15} wireframe />
      </Sphere>
      <Sphere args={[12, 24, 24]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#e85a6b" transparent opacity={0.05} wireframe />
      </Sphere>
      {cards.map((card, i) => (
        <FloatingCard key={card.id} card={card} position={cardPositions[i]} />
      ))}
    </>
  );
}

function buildCards(limit: number): Card[] {
  return galaxyPhotos.slice(0, limit).map((p, i) => ({
    id: String(i + 1),
    imageUrl: p.src,
    alt: p.title,
    title: p.title,
  }));
}

export default function StellarCardGallerySingle({
  className = "",
  heightClass = "h-[58vh] min-h-[360px] max-h-[520px] md:h-[70vh] md:min-h-[480px] md:max-h-[720px]",
}: {
  className?: string;
  heightClass?: string;
}) {
  const mobile = useIsMobile();
  const cards = useMemo(
    () => buildCards(mobile ? 18 : 36),
    [mobile]
  );

  return (
    <CardProvider cards={cards}>
      <div
        className={`relative w-full touch-pan-y overflow-hidden rounded-[1.25rem] border border-white/20 bg-[#1a1020] md:rounded-[1.75rem] ${heightClass} ${className}`}
      >
        <StarfieldBackground mobile={mobile} />
        <Canvas
          camera={{ position: [0, 0, mobile ? 18 : 15], fov: mobile ? 55 : 60 }}
          className="absolute inset-0 z-10"
          dpr={mobile ? [1, 1.15] : [1, 1.5]}
          performance={{ min: 0.5 }}
          gl={{
            antialias: !mobile,
            powerPreference: mobile ? "low-power" : "high-performance",
          }}
        >
          <Suspense fallback={null}>
            {!mobile && <Environment preset="night" />}
            <ambientLight intensity={mobile ? 0.65 : 0.45} />
            <pointLight position={[10, 10, 10]} intensity={0.55} color="#ffb0c0" />
            <CardGalaxy />
            <OrbitControls
              enablePan={!mobile}
              enableZoom
              enableRotate
              minDistance={mobile ? 10 : 8}
              maxDistance={mobile ? 36 : 48}
              rotateSpeed={mobile ? 0.65 : 0.5}
              zoomSpeed={1}
              target={[0, 0, 0]}
            />
          </Suspense>
        </Canvas>
        <CardModal />
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 max-w-[70%] text-white md:bottom-4 md:left-4">
          <p className="font-[family-name:var(--font-script)] text-lg md:text-xl">
            Memories in orbit
          </p>
          <p className="text-[11px] opacity-70 md:text-xs">
            {mobile
              ? "Drag to look around · Pinch zoom · Tap a photo"
              : "Drag to look around · Scroll to zoom · Tap a photo"}
          </p>
        </div>
      </div>
    </CardProvider>
  );
}
