"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import type { Locale } from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn, ScrollParallax } from "@/components/MotionPrimitives";
import { ArrowRight } from "lucide-react";

interface Props {
  locale: Locale;
  dict: Dictionary;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const COPY = {
  en: {
    srHeading: "Build the business you want to become.",
    scrollHint: "Scroll ↓",
    skip: "Skip intro ↓",
    hudBrand: "KartagoTech",
    scenes: [
      { r: 0, lab: "The problem", l: ["Your business is working.", "But is it working smarter?"] },
      { r: 1, lab: "The discovery", l: ["There’s a smarter way to work."] },
      { r: 1, lab: "The transformation", l: ["Technology changes how businesses operate."] },
      { r: 1, lab: "Collaboration", l: ["Connect your people.", "Simplify your operations."] },
      { r: 1, lab: "Every industry", l: ["Every business has different challenges.", "We build solutions for them."] },
    ],
    brand: {
      eyebrow: "Technology partner for every industry",
      headline: "Build the business you want to become.",
      sup: "We engineer custom software, AI solutions and intelligent automation that help businesses move forward.",
      cta1: "Let’s build what’s next. →",
      cta2: "Explore our work ↗",
      list: [
        "Custom software development",
        "Web and mobile applications",
        "AI solutions and integrations",
        "Business process automation",
        "Connected digital systems",
      ],
      industries: "For retail, hospitality, healthcare, logistics, education and beyond.",
    },
    contact: {
      headline: "Let’s build what’s next.",
      body: "Tell us about your operational challenges or upcoming digital product. We review every inquiry carefully and respond directly.",
    },
  },
  fr: {
    srHeading: "Construisez l'entreprise que vous voulez devenir.",
    scrollHint: "Défiler ↓",
    skip: "Passer l’intro ↓",
    hudBrand: "KartagoTech",
    scenes: [
      { r: 0, lab: "Le problème", l: ["Votre entreprise fonctionne.", "Mais travaille-t-elle plus intelligemment ?"] },
      { r: 1, lab: "La découverte", l: ["Il existe une façon plus intelligente de travailler."] },
      { r: 1, lab: "La transformation", l: ["La technologie transforme le fonctionnement des entreprises."] },
      { r: 1, lab: "Collaboration", l: ["Connectez vos équipes.", "Simplifiez vos opérations."] },
      { r: 1, lab: "Chaque secteur", l: ["Chaque entreprise a ses propres défis.", "Nous créons les solutions adaptées."] },
    ],
    brand: {
      eyebrow: "Partenaire technologique pour chaque secteur",
      headline: "Construisez l'entreprise que vous voulez devenir.",
      sup: "Nous concevons des logiciels sur mesure, des solutions IA et de l'automatisation intelligente qui font avancer les entreprises.",
      cta1: "Construisons la suite. →",
      cta2: "Voir nos projets ↗",
      list: [
        "Développement de logiciels sur mesure",
        "Applications web et mobiles",
        "Solutions et intégrations IA",
        "Automatisation des processus métier",
        "Systèmes digitaux connectés",
      ],
      industries: "Pour le retail, l'hôtellerie, la santé, la logistique, l'éducation et au-delà.",
    },
    contact: {
      headline: "Construisons la suite.",
      body: "Parlez-nous de vos enjeux opérationnels ou de votre prochain projet digital. Nous étudions chaque demande et répondons directement.",
    },
  },
} as const;

// Weights proportional to the 5 stitched clips (~29.19s total):
// Clip 01 (~7.54s fly-in), Clips 02-04 (~4.53s each), Clip 05 (~8.04s), plus Brand reveal (140).
const WEIGHTS = [222, 134, 134, 134, 236, 140];
const TOTAL_W = WEIGHTS.reduce((a, b) => a + b, 0);
const ST: number[] = [];
const EN: number[] = [];
{
  let acc = 0;
  WEIGHTS.forEach((w) => {
    ST.push(acc / TOTAL_W);
    acc += w;
    EN.push(acc / TOTAL_W);
  });
}

export function ThreeScrollWorldHomepage({ locale, dict }: Props) {
  const copy = locale === "fr" ? COPY.fr : COPY.en;
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadBarRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const hudFillRef = useRef<HTMLDivElement>(null);
  const hudDotRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const txtRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const jumpTo = (i: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = runway.offsetHeight - window.innerHeight;
    const br = 5;
    const f = i < br ? ST[i] + 0.3 * (EN[i] - ST[i]) : ST[i] + 0.85 * (EN[i] - ST[i]);
    window.scrollTo({
      top: window.scrollY + runway.getBoundingClientRect().top + s * f,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    const cv = canvasRef.current;
    if (!runway || !stage || !cv) return;

    // Always start at scene one: no browser scroll restoration inside the runway
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const lowBandwidth = Boolean(conn?.saveData) || /(^|-)2g$/.test(conn?.effectiveType ?? "");
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const isMobileViewport = () => coarse || window.innerWidth <= 860;
    const N = 5;
    const BR = 5;

    // Optional pre-rendered Blender camera-flight video (/videos/world-flight.mp4).
    // When present, it loads as a Blob URL for deterministic frame seeking and
    // automatically replaces the Three.js fallback once the first frame paints.
    let videoActive = false;
    let videoReady = false;
    let videoUrl: string | null = null;
    let userPrimed = false;
    let latestTargetT = 0;
    const vid = videoRef.current;
    const posterEl = posterRef.current;
    const loadBarEl = loadBarRef.current;

    const primeVideo = () => {
      if (!vid || !isMobileViewport()) return;
      try {
        const pr = vid.play();
        if (pr && pr.then) {
          pr.then(() => {
            try {
              vid.pause();
            } catch {
              // ignore
            }
          }).catch(() => {});
        }
      } catch {
        // ignore
      }
    };

    const onFirstGesture = () => {
      if (userPrimed) return;
      userPrimed = true;
      primeVideo();
    };
    window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
    window.addEventListener("touchstart", onFirstGesture, { once: true, passive: true });

    let cancelled = false;
    let abortFetch: () => void = () => {};
    let lastSeekMs = 0; // debounce: only issue a seek if enough wall-time has passed
    if (!reduce && !lowBandwidth && vid) {
      const srcUrl = isMobileViewport()
        ? "/videos/world-flight-mobile.mp4"
        : "/videos/world-flight.mp4";

      const readBlobWithProgress = async (res: Response): Promise<Blob> => {
        const total = Number(res.headers.get("Content-Length") || 0);
        if (!res.body || !total) return res.blob();
        const reader = res.body.getReader();
        const chunks: BlobPart[] = [];
        let loaded = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (cancelled) {
            reader.cancel().catch(() => {});
            throw new Error("cancelled");
          }
          if (value) {
            chunks.push(value);
            loaded += value.byteLength;
            if (loadBarEl) {
              loadBarEl.style.transform = `scaleX(${Math.min(1, loaded / total).toFixed(3)})`;
            }
          }
        }
        return new Blob(chunks, { type: "video/mp4" });
      };

      const ac = new AbortController();
      const abortTimer = window.setTimeout(() => ac.abort(), 45000);
      abortFetch = () => {
        window.clearTimeout(abortTimer);
        ac.abort();
      };
      vid.addEventListener("error", () => {
        videoReady = false;
        videoActive = false;
        vid.style.opacity = "0";
        if (posterEl) posterEl.style.opacity = "0";
        if (loadBarEl) loadBarEl.style.opacity = "0";
      });
      fetch(srcUrl, { signal: ac.signal })
        .then((r) => (r.ok ? readBlobWithProgress(r) : Promise.reject(new Error("no-video"))))
        .then((blob) => {
          if (cancelled || !vid) return;
          videoUrl = URL.createObjectURL(blob);
          vid.src = videoUrl;
          vid.addEventListener(
            "loadedmetadata",
            () => {
              videoReady = true;
            },
            { once: true }
          );
          vid.addEventListener("seeked", () => {
            videoActive = true;
            vid.style.opacity = "1";
            if (posterEl) posterEl.style.opacity = "0";
            if (loadBarEl) loadBarEl.style.opacity = "0";
            const eps = isMobileViewport() ? 0.02 : 0.008;
            if (Math.abs(vid.currentTime - latestTargetT) > eps) {
              try {
                vid.currentTime = latestTargetT;
              } catch {
                // ignore
              }
            }
          });
          vid.addEventListener(
            "loadeddata",
            () => {
              videoReady = true;
              videoActive = true;
              vid.style.opacity = "1";
              if (posterEl) posterEl.style.opacity = "0";
              if (loadBarEl) loadBarEl.style.opacity = "0";
              try {
                vid.pause();
              } catch {
                // ignore
              }
              if (userPrimed) primeVideo();
            },
            { once: true }
          );
        })
        .catch(() => {
          // No pre-rendered video; fall back to live Three.js world
          if (posterEl) posterEl.style.opacity = "0";
          if (loadBarEl) loadBarEl.style.opacity = "0";
        });
    } else if (posterEl && !reduce) {
      posterEl.style.opacity = "0";
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2));
    } catch {
      renderer = null;
      stage.style.background = "linear-gradient(160deg,#142B52,#111318)";
    }

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const buildWorld = (R: THREE.WebGLRenderer) => {
      const S = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 260);
      S.fog = new THREE.FogExp2(0x4b535c, 0.018);
      S.background = new THREE.Color(0x4b535c);

      // Architectural lighting rig
      const hemi = new THREE.HemisphereLight(0xeef4ff, 0x2c3440, 0.75);
      S.add(hemi);
      const sun = new THREE.DirectionalLight(0xfff1dc, 0);
      sun.position.set(18, 34, -45);
      S.add(sun);
      const rim = new THREE.DirectionalLight(0x8291ea, 0.35);
      rim.position.set(-14, 18, 12);
      S.add(rim);

      const zl = [
        [0xaac0d6, 0, 1.4],
        [0x6f9fff, -24, 2.2],
        [0xffdfb3, -55, 2.4],
        [0xffe4bc, -74, 2.5],
        [0xffe8c8, -102, 2.8],
      ].map((a) => {
        const l = new THREE.PointLight(a[0], 0, 46, 1.7);
        l.position.set(0, 7.2, a[1]);
        S.add(l);
        return l;
      });

      const Bx = track(new THREE.BoxGeometry(1, 1, 1));
      const Cy = track(new THREE.CylinderGeometry(1, 1, 1, 18));
      const Sp = track(new THREE.SphereGeometry(1, 18, 14));
      const mats: Record<string, THREE.MeshStandardMaterial> = {};

      const M = (c: number, e = 0, r = 0.65, m = 0.08, ei = 1) => {
        const k = `${c}|${e}|${r}|${m}|${ei}`;
        if (!mats[k]) {
          mats[k] = track(
            new THREE.MeshStandardMaterial({
              color: c,
              emissive: e,
              emissiveIntensity: e ? ei : 0,
              roughness: r,
              metalness: m,
            })
          );
        }
        return mats[k];
      };

      const add = (
        g: THREE.BufferGeometry,
        m: THREE.Material,
        x: number,
        y: number,
        z: number,
        sx: number,
        sy: number,
        sz: number,
        p?: THREE.Object3D
      ) => {
        const o = new THREE.Mesh(g, m);
        o.position.set(x, y, z);
        o.scale.set(sx, sy, sz);
        (p || S).add(o);
        return o;
      };

      const box = (
        w: number,
        h: number,
        d: number,
        x: number,
        y: number,
        z: number,
        c: number,
        e = 0,
        p?: THREE.Object3D,
        r = 0.65,
        m = 0.08
      ) => add(Bx, M(c, e, r, m), x, y, z, w, h, d, p);

      // Continuous architectural floor + subtle runway guide rails
      const fm = track(new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.72, metalness: 0.14 }));
      add(Bx, fm, 0, -0.1, -60, 56, 0.2, 210);
      // Subtle floor trim strips guiding eye forward
      [-11.5, 11.5].forEach((rx) => {
        box(0.08, 0.02, 170, rx, 0.01, -55, 0x8291ea, 0x2b3975, undefined, 0.3, 0.4);
      });

      // Architectural ceiling/portal ribs framing the journey
      [-8, -16, -34, -44, -66, -84].forEach((rz, idx) => {
        const ribCol = idx < 2 ? 0x545960 : 0x263246;
        box(0.35, 8.2, 0.45, -12, 4.1, rz, ribCol, 0, undefined, 0.4, 0.35);
        box(0.35, 8.2, 0.45, 12, 4.1, rz, ribCol, 0, undefined, 0.4, 0.35);
        box(24.4, 0.35, 0.45, 0, 8.1, rz, ribCol, 0, undefined, 0.4, 0.35);
      });

      // High-res CanvasTexture UI dashboards
      const dash = (k: number) => {
        const c = document.createElement("canvas");
        c.width = 640;
        c.height = 360;
        const x = c.getContext("2d")!;
        const grad = x.createLinearGradient(0, 0, 0, 360);
        grad.addColorStop(0, "#0b1528");
        grad.addColorStop(1, "#111f3a");
        x.fillStyle = grad;
        x.fillRect(0, 0, 640, 360);

        // Top window bar
        x.fillStyle = "#17294d";
        x.fillRect(0, 0, 640, 32);
        x.fillStyle = "#8291EA";
        x.fillRect(0, 30, 640, 2);
        ["#ff6b6b", "#ffcf7a", "#7bd88f"].forEach((dot, i) => {
          x.fillStyle = dot;
          x.beginPath();
          x.arc(20 + i * 16, 16, 4, 0, Math.PI * 2);
          x.fill();
        });

        // KPI cards
        ["#245BDB", "#8291EA", "#3aa6b9", "#7bd88f"].forEach((q, i) => {
          x.fillStyle = "rgba(255,255,255,0.05)";
          x.fillRect(20 + i * 152, 48, 140, 62);
          x.fillStyle = q;
          x.fillRect(20 + i * 152, 48, 140, 4);
          x.fillStyle = "rgba(255,255,255,0.85)";
          x.fillRect(32 + i * 152, 66, 56 + ((i * 17) % 30), 10);
          x.fillStyle = "rgba(255,255,255,0.3)";
          x.fillRect(32 + i * 152, 86, 84, 6);
        });

        // Subtle chart grid
        x.strokeStyle = "rgba(255,255,255,0.07)";
        x.lineWidth = 1;
        for (let gy = 140; gy <= 320; gy += 45) {
          x.beginPath();
          x.moveTo(24, gy);
          x.lineTo(616, gy);
          x.stroke();
        }

        // Bar series
        x.fillStyle = "rgba(58, 166, 185, 0.55)";
        for (let i = 0; i < 10; i++) {
          const h = 28 + ((i * 39 + k * 23) % 95);
          x.fillRect(32 + i * 58, 332 - h, 30, h);
        }

        // Trend line
        x.strokeStyle = "#ffcf7a";
        x.lineWidth = 4;
        x.beginPath();
        [0.78, 0.68, 0.72, 0.5, 0.54, 0.34, 0.38, 0.16].forEach((v, i) => {
          const px = 44 + i * 78;
          const py = 135 + (v + k * 0.04) * 165;
          if (i) x.lineTo(px, py);
          else x.moveTo(px, py);
        });
        x.stroke();

        const t = track(new THREE.CanvasTexture(c));
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      };

      const DT = [dash(0), dash(1), dash(2)];

      const screen = (
        w: number,
        h: number,
        x: number,
        y: number,
        z: number,
        ry: number,
        tx: THREE.Texture
      ) => {
        const g = new THREE.Group();
        g.position.set(x, y, z);
        g.rotation.y = ry;
        S.add(g);
        add(Bx, M(0x161c26, 0, 0.25, 0.7), 0, 0, 0, w + 0.18, h + 0.18, 0.12, g);
        const s = new THREE.Mesh(
          track(new THREE.PlaneGeometry(w, h)),
          track(new THREE.MeshBasicMaterial({ map: tx }))
        );
        s.position.z = 0.07;
        g.add(s);
        return g;
      };

      const loader = new THREE.TextureLoader();
      const loadPersonTex = (path: string) => {
        const t = track(loader.load(path));
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      };
      const PTEX = {
        stressed: loadPersonTex("/images/people/stressed-worker.png"),
        presenter: loadPersonTex("/images/people/presenter.png"),
        worker1: loadPersonTex("/images/people/worker-1.png"),
        worker2: loadPersonTex("/images/people/worker-2.png"),
        collab: loadPersonTex("/images/people/collaborator.png"),
      };
      const shadowGeo = track(new THREE.CircleGeometry(0.42, 20));
      const shadowMat = track(
        new THREE.MeshBasicMaterial({ color: 0x090c12, transparent: true, opacity: 0.34, depthWrite: false })
      );
      const billboards: THREE.Object3D[] = [];

      function realPerson(
        tex: THREE.Texture,
        x: number,
        z: number,
        o: {
          y?: number;
          height?: number;
          aspect?: number;
          flipX?: boolean;
          shadow?: boolean;
          billboard?: boolean;
        } = {}
      ) {
        const g = new THREE.Group();
        g.position.set(x, o.y || 0, z);
        S.add(g);

        const h = o.height || 1.82;
        const w = h * (o.aspect || 0.72);
        const geo = track(new THREE.PlaneGeometry(w, h));
        if (o.flipX) {
          geo.scale(-1, 1, 1);
        }
        const mat = track(
          new THREE.MeshStandardMaterial({
            map: tex,
            transparent: true,
            alphaTest: 0.14,
            side: THREE.DoubleSide,
            roughness: 0.82,
            metalness: 0.02,
          })
        );
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = h / 2;
        g.add(mesh);

        if (o.shadow !== false) {
          const sh = new THREE.Mesh(shadowGeo, shadowMat);
          sh.rotation.x = -Math.PI / 2;
          sh.position.y = 0.015;
          g.add(sh);
        }

        if (o.billboard !== false) {
          billboards.push(g);
        }
        return g;
      }

      const desk = (x: number, z: number, w = 2.4, wood = 0x8d6c4c) => {
        box(w, 0.08, 1.15, x, 0.95, z, wood, 0, undefined, 0.48, 0.08);
        [
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ].forEach((q) =>
          box(0.08, 0.9, 0.08, x + q[0] * (w / 2 - 0.12), 0.47, z + q[1] * 0.46, 0x252b34, 0, undefined, 0.35, 0.6)
        );
      };
      const chair = (x: number, z: number) => {
        box(0.68, 0.09, 0.68, x, 0.54, z, 0x232830, 0, undefined, 0.6, 0.15);
        box(0.66, 0.78, 0.09, x, 0.94, z + 0.33, 0x232830, 0, undefined, 0.6, 0.15);
        add(Cy, M(0x3a404a, 0, 0.3, 0.75), x, 0.27, z, 0.05, 0.5, 0.05);
      };

      // Zone 1: the manual office (cool, cluttered, fluorescent overhead)
      [
        [-11, -3],
        [3, 11],
      ].forEach((a) => box(8, 6.2, 0.3, (a[0] + a[1]) / 2, 3.1, -6, 0x797e85, 0, undefined, 0.85, 0.05));
      // Overhead fluorescent light bar
      box(5.5, 0.12, 0.5, 0, 6.2, 0.2, 0xdce7f5, 0x9ab8d9, undefined, 0.2, 0.1);
      for (let i = 0; i < 16; i++) {
        box(
          0.4,
          0.4,
          0.02,
          -9.5 + (i % 8) * 0.9,
          3 + Math.floor(i / 8) * 0.7,
          -5.82,
          i % 3 ? 0xf2d95c : 0xf29bb4,
          0,
          undefined,
          0.9,
          0
        );
      }
      desk(0, 1.2, 3.6, 0x7b634b);
      chair(0, -0.9);
      box(0.85, 0.05, 0.55, 0, 1.02, 1.1, 0x20242b, 0, undefined, 0.35, 0.5);
      box(0.85, 0.52, 0.05, 0, 1.3, 0.85, 0x20242b, 0, undefined, 0.35, 0.5).rotation.x = -0.2;
      [-1.5, -1.1, 1.1, 1.5, -0.6, 0.7].forEach((x, i) =>
        box(
          0.5,
          0.2 + ((i * 37) % 7) * 0.12,
          0.4,
          x,
          1 + 0.1 + ((i * 37) % 7) * 0.06,
          1.1 + ((i % 2) - 0.5) * 0.3,
          0xeae7df,
          0,
          undefined,
          0.92,
          0
        )
      );
      for (let i = 0; i < 18; i++) {
        const m = box(
          0.55,
          0.02,
          0.4,
          -4 + ((i * 53) % 80) / 10,
          0.02,
          2 + ((i * 29) % 40) / 10,
          0xeae7df,
          0,
          undefined,
          0.92,
          0
        );
        m.rotation.y = i;
      }
      // Filing cabinets with drawer seams
      [-7.2, -6, 6].forEach((cx) => {
        box(1, 2.1, 0.85, cx, 1.05, -4.8, 0x5c636b, 0, undefined, 0.45, 0.5);
        [0.5, 1.05, 1.6].forEach((dy) => box(0.88, 0.04, 0.04, cx, dy, -4.36, 0x2b3036));
      });
      const phoneM = track(
        new THREE.MeshStandardMaterial({ color: 0xaa2222, emissive: 0xff3b30, roughness: 0.3, metalness: 0.2 })
      );
      add(Bx, M(0x15181c, 0, 0.35, 0.4), 2.1, 1.03, 1.2, 0.35, 0.1, 0.6);
      add(Sp, phoneM, 2.1, 1.15, 1.2, 0.1, 0.1, 0.1);
      realPerson(PTEX.stressed, 0, -0.15, { y: 0.48, height: 1.48, aspect: 0.72, shadow: false });

      // Zone 2: the dashboard command wall
      box(0.25, 4.6, 0.25, 6.5, 2.3, -24, 0x1a2333, 0, undefined, 0.3, 0.8);
      screen(8.2, 4.6, 6.4, 3.0, -24, -1.22, DT[0]);
      realPerson(PTEX.presenter, 1.1, -24, { height: 1.88, aspect: 0.74 });

      // Zone 3: a connected team
      const pulses: Array<{ c: THREE.QuadraticBezierCurve3; pm: THREE.Mesh; o: number }> = [];
      const tubeM = track(
        new THREE.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: 0 })
      );
      const pulseMat = track(new THREE.MeshBasicMaterial({ color: 0xfff3d0 }));

      const link = (
        a: [number, number, number],
        b: [number, number, number],
        lift: number,
        mat: THREE.Material
      ) => {
        const c = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(...a),
          new THREE.Vector3((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + lift, (a[2] + b[2]) / 2),
          new THREE.Vector3(...b)
        );
        const t = new THREE.Mesh(track(new THREE.TubeGeometry(c, 24, 0.045, 6, false)), mat);
        S.add(t);
        const pm = new THREE.Mesh(Sp, pulseMat);
        pm.scale.setScalar(0.14);
        S.add(pm);
        pulses.push({ c, pm, o: Math.random() });
        return t;
      };

      // Central overhead data hub
      add(Cy, M(0x1f2d47, 0, 0.3, 0.8), 0, 6.2, -57, 0.7, 0.25, 0.7);
      add(Sp, track(new THREE.MeshBasicMaterial({ color: 0xffcf7a })), 0, 5.95, -57, 0.45, 0.45, 0.45);
      (
        [
          [-5.3, -60],
          [-1.8, -60],
          [1.8, -60],
          [5.3, -60],
          [-7, -54],
          [-3.5, -54],
          [0, -54],
          [3.5, -54],
          [7, -54],
        ] as Array<[number, number]>
      ).forEach((q, i) => {
        desk(q[0], q[1], 2.4, 0x9b7a58);
        chair(q[0], q[1] + 1.6);
        realPerson(i % 2 === 0 ? PTEX.worker1 : PTEX.worker2, q[0], q[1] + 1.35, {
          y: 0.56,
          height: 1.35,
          aspect: 0.75,
          flipX: i % 3 === 0,
          shadow: false,
        });
        screen(1.35, 0.82, q[0], 1.65, q[1] - 0.1, 0, DT[i % 3]);
        link([q[0], 2.2, q[1]], [0, 5.95, -57], 3, tubeM);
      });
      realPerson(PTEX.collab, 0, -48, { height: 1.88, aspect: 0.68 });

      // Zone 4: collaboration
      add(Cy, M(0xb48c5c, 0, 0.42, 0.1), 0, 0.95, -74, 2.25, 0.12, 2.25);
      add(Cy, M(0x28303b, 0, 0.35, 0.7), 0, 0.48, -74, 0.34, 0.92, 0.34);
      // Warm pendant lamp above conference table
      add(Cy, M(0x1f2530, 0, 0.3, 0.8), 0, 5.2, -74, 0.04, 2.2, 0.04);
      add(Cy, M(0xffdfb3, 0xffe4bc, 0.2, 0.1, 0.6), 0, 4.05, -74, 0.75, 0.16, 0.75);
      screen(4.6, 2.6, 0, 2.65, -79.2, 0, DT[1]);
      (
        [
          [0.85, 0xf2f2f2, 0x2a1a12],
          [0.2, 0x3a6a55, 0x1a1a1a],
          [-0.4, 0x20242b, 0x4a2a1a],
          [-0.95, 0xd9c3a0, 0x2a1a12],
          [1.5, 0x2f7fb5, 0x3a2a1a],
        ] as Array<[number, number, number]>
      ).forEach((a, i) => {
        const an = Math.PI * (a[0] + 0.15);
        const x = 3.05 * Math.cos(an);
        const z = -74 + 3.05 * Math.sin(an);
        realPerson(i % 2 === 0 ? PTEX.collab : PTEX.presenter, x, z, {
          height: 1.82 + (i % 2) * 0.06,
          aspect: i % 2 === 0 ? 0.68 : 0.74,
          flipX: i >= 2,
        });
        box(0.5, 0.03, 0.35, x * 0.6, 1.03, -74 + (z + 74) * 0.6, 0x7bd88f, 0x1f5936, undefined, 0.3, 0.2);
      });

      // Zone 5: a district of different industries
      const nodes: Array<[number, number, number]> = [];
      const nm = track(new THREE.MeshBasicMaterial({ color: 0x8291ea }));
      const tubeM2 = track(
        new THREE.MeshBasicMaterial({ color: 0x8291ea, transparent: true, opacity: 0 })
      );
      const bld = (x: number, w: number, h: number, c: number) => {
        box(w, h, 5.2, x, h / 2, -106, c, 0, undefined, 0.55, 0.12);
        box(w + 0.35, 0.3, 5.5, x, h + 0.15, -106, 0xdfe3e8, 0, undefined, 0.4, 0.3);
      };
      // Retail
      bld(-10.5, 6, 4.1, 0xd9c3a0);
      for (let i = 0; i < 7; i++) {
        box(0.86, 0.5, 1.4, -13 + i * 0.86, 3, -103.1, i % 2 ? 0xffffff : 0x2f7fb5);
      }
      box(2.2, 0.75, 0.12, -10.5, 4.5, -103.3, 0xff9f43, 0xff7a1a);

      // Hospitality / Glass
      bld(-3.5, 6, 3.7, 0xcfe3ee);
      box(5, 2, 0.12, -3.5, 1.6, -103.3, 0x9fd0ea, 0x2b5a74, undefined, 0.15, 0.4);
      [-1, 0, 1].forEach((k) => box(1.3, 0.12, 0.5, -3.5 + k * 1.6, 1.2 + (k + 1) * 0.3, -102.9, 0x6a7077));

      // Healthcare
      bld(3.5, 6, 4.3, 0xf4f6f8);
      box(0.5, 1.8, 0.12, 3.5, 2.6, -103.3, 0x3aa68a, 0x1a6a55);
      box(1.8, 0.5, 0.12, 3.5, 2.6, -103.3, 0x3aa68a, 0x1a6a55);

      // Logistics
      bld(10.5, 6, 3.1, 0xb8bec6);
      box(2.4, 2.2, 0.12, 10.5, 1.1, -103.3, 0x7d858e);
      [0, 1, 2, 3].forEach((k) => box(0.9, 0.9, 0.9, 8.4 + k * 1.1, 0.45, -101.8, 0xb08a5a));

      [-10.5, -3.5, 3.5, 10.5].forEach((x, i) => {
        const h = [4.1, 3.7, 4.3, 3.1][i];
        add(Sp, nm, x, h + 1.35, -106, 0.35, 0.35, 0.35);
        box(0.06, 1, 0.06, x, h + 0.7, -106, 0xdfe3e8);
        nodes.push([x, h + 1.35, -106]);
      });

      // KartagoTech Beacon Spire
      box(1.2, 11.4, 1.2, 0, 5.7, -114, 0x182742, 0x0d1a30, undefined, 0.25, 0.7);
      box(1.5, 0.25, 1.5, 0, 10.8, -114, 0x8291ea, 0x4252a8);
      add(Sp, track(new THREE.MeshBasicMaterial({ color: 0xffcf7a })), 0, 11.7, -114, 0.85, 0.85, 0.85);
      nodes.forEach((n) => link(n, [0, 11.7, -114], 5, tubeM2));
      for (let i = 0; i < 3; i++) link(nodes[i], nodes[i + 1], 3, tubeM2);
      realPerson(PTEX.collab, 0, -96, { height: 1.88, aspect: 0.68, flipX: true });

      // Smooth continuous Catmull-Rom camera path & lookAt path
      const camCurve = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(4.2, 2.1, 8.5),
          new THREE.Vector3(-1.4, 1.85, -15.5),
          new THREE.Vector3(5.2, 2.55, -38.5),
          new THREE.Vector3(-5.6, 2.35, -62.5),
          new THREE.Vector3(0.4, 3.1, -85),
          new THREE.Vector3(0, 16, -92),
          new THREE.Vector3(0, 34, -79),
        ],
        false,
        "catmullrom",
        0.45
      );
      const lookCurve = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 1.25, 0),
          new THREE.Vector3(3.2, 2.0, -24),
          new THREE.Vector3(0, 1.8, -50),
          new THREE.Vector3(0, 1.3, -73),
          new THREE.Vector3(0, 2.0, -100),
          new THREE.Vector3(0, 4.5, -107),
          new THREE.Vector3(0, 1.5, -107),
        ],
        false,
        "catmullrom",
        0.45
      );
      const camPosTmp = new THREE.Vector3();
      const lookPosTmp = new THREE.Vector3();

      const kf = (a: Array<[number, number]>, p: number) => {
        for (let i = 1; i < a.length; i++) {
          if (p <= a[i][0]) {
            const t = (p - a[i - 1][0]) / (a[i][0] - a[i - 1][0]);
            const c0 = a[i - 1][1];
            const c1 = a[i][1];
            const ch = (s: number) => Math.round(lerp((c0 >> s) & 255, (c1 >> s) & 255, t));
            return (ch(16) << 16) | (ch(8) << 8) | ch(0);
          }
        }
        return a[a.length - 1][1];
      };

      const BG: Array<[number, number]> = [
        [0, 0x4b535c],
        [0.2, 0x5c6874],
        [0.4, 0x8aa7c2],
        [0.6, 0xdec8a4],
        [0.78, 0x93b6d8],
        [0.88, 0x0b1626],
        [1, 0x0a1424],
      ];
      const FL: Array<[number, number]> = [
        [0, 0x3b4048],
        [0.3, 0x4c535b],
        [0.5, 0x998b74],
        [0.8, 0xaa9a7d],
        [1, 0x161e2b],
      ];

      return {
        resize(w: number, h: number) {
          R.setSize(w, h, false);
          cam.aspect = w / Math.max(1, h);
          cam.fov = w < h ? 64 : 50;
          cam.updateProjectionMatrix();
        },
        update(p: number, _seg: number, _loc: number, tm: number) {
          const u = clamp(p, 0, 1);
          camCurve.getPoint(u, camPosTmp);
          lookCurve.getPoint(u, lookPosTmp);
          // Subtle organic breathing motion
          camPosTmp.x += Math.sin(tm * 0.45) * 0.08 * (1 - u * 0.5);
          camPosTmp.y += Math.cos(tm * 0.6) * 0.05 * (1 - u * 0.5);
          cam.position.copy(camPosTmp);
          cam.lookAt(lookPosTmp);
          billboards.forEach((b) => {
            b.rotation.y = Math.atan2(cam.position.x - b.position.x, cam.position.z - b.position.z);
          });

          const warm = ease(clamp((p - 0.3) / 0.3));
          const bgHex = kf(BG, p);
          (S.background as THREE.Color).setHex(bgHex);
          if (S.fog) S.fog.color.setHex(bgHex);
          fm.color.setHex(kf(FL, p));
          hemi.intensity = 0.6 + 0.55 * warm;
          sun.intensity = ease(clamp((p - 0.52) / 0.22)) * (1 - ease(clamp((p - 0.82) / 0.08))) * 1.15;

          zl[0].intensity =
            (1.4 - 0.8 * warm) * (0.88 + 0.12 * Math.sin(tm * 17 + Math.sin(tm * 3) * 4));
          zl[1].intensity = 2.0 * ease(clamp((p - 0.1) / 0.15));
          zl[2].intensity = 2.4 * warm;
          zl[3].intensity = 2.5 * warm;
          zl[4].intensity = 2.8 * ease(clamp((p - 0.6) / 0.2));

          phoneM.emissiveIntensity = (0.35 + 0.75 * Math.abs(Math.sin(tm * 6))) * (1 - warm);
          const n3 = ease(clamp((p - 0.36) / 0.18));
          const n5 = ease(clamp((p - 0.64) / 0.16));
          tubeM.opacity = n3 * 0.92;
          tubeM2.opacity = n5 * 0.92;
          pulses.forEach((q, i) => {
            const on = i < 9 ? n3 : n5;
            q.pm.visible = on > 0.7;
            if (on > 0.7) q.pm.position.copy(q.c.getPoint((tm * 0.22 + q.o) % 1));
          });
          R.render(S, cam);
        },
      };
    };

    const W3 = renderer ? buildWorld(renderer) : null;
    const fit = () => {
      if (W3) W3.resize(stage.clientWidth, stage.clientHeight);
    };
    window.addEventListener("resize", fit);
    fit();

    const raw = () => {
      const s = runway.offsetHeight - window.innerHeight;
      return s <= 0 ? 0 : clamp(-runway.getBoundingClientRect().top / s);
    };
    const at = (p: number) => {
      for (let i = 0; i < EN.length; i++) if (p < EN[i]) return i;
      return BR;
    };

    let sm = -1;
    let lastSeg = -1;
    let inView = true;
    let raf = 0;
    const t0 = performance.now();

    const tick = () => {
      raf = 0;
      const tg = raw();
      sm = sm < 0 ? tg : sm + (tg - sm) * (reduce ? 1 : 0.12);
      if (Math.abs(tg - sm) < 0.0003) sm = tg;
      const p = sm;
      const seg = at(p);
      const loc = clamp((p - ST[seg]) / (EN[seg] - ST[seg]));

      if (seg !== lastSeg) {
        lastSeg = seg;
        btnRefs.current.forEach((b, i) => {
          if (b) b.dataset.a = String(i === seg);
        });
      }

      if (videoReady && vid) {
        const dur = vid.duration || 1;
        latestTargetT = clamp(p, 0, 0.999) * dur;
        const eps = isMobileViewport() ? 0.02 : 0.008;
        // Debounce: on mobile limit seeks to every 50ms; on desktop every 16ms (every frame is fine)
        const nowMs = performance.now();
        const debounceMs = isMobileViewport() ? 50 : 16;
        if (
          !vid.seeking &&
          Math.abs(vid.currentTime - latestTargetT) > eps &&
          nowMs - lastSeekMs >= debounceMs
        ) {
          lastSeekMs = nowMs;
          try {
            vid.currentTime = latestTargetT;
          } catch {
            // ignore seek error
          }
        }
      }

      if (W3 && !videoActive) W3.update(p, seg, loc, reduce ? 0 : (performance.now() - t0) / 1000);

      for (let i = 0; i < N; i++) {
        const l = clamp((p - ST[i]) / (EN[i] - ST[i]));
        const o = ease(clamp((l - 0.5) / 0.12));
        const is = i ? 0.06 : -0.2;
        const container = txtRefs.current[i];
        if (!container) continue;
        container.querySelectorAll<HTMLElement>("[data-r]").forEach((e, k) => {
          const t = ease(clamp((l - (is + k * 0.03)) / 0.1));
          const dep = k ? 120 + k * 220 : 90;
          const y = (0.32 - l) * dep + (1 - t) * 14;
          e.style.opacity = (t * (1 - o)).toFixed(3);
          e.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        });
      }

      const bl = clamp((p - ST[BR]) / (EN[BR] - ST[BR]));
      const bt = ease(clamp(bl / 0.45));
      if (veilRef.current) veilRef.current.style.opacity = (bt * 0.76).toFixed(3);

      const brandEl = brandRef.current;
      if (brandEl) {
        brandEl.querySelectorAll<HTMLElement>("[data-r]").forEach((e, k) => {
          const q = ease(clamp((bl - (0.3 + k * 0.04)) / 0.12));
          e.style.opacity = q.toFixed(3);
          e.style.transform = `translate3d(0,${((1 - q) * 16).toFixed(1)}px,0)`;
        });
        brandEl.style.pointerEvents = bl > 0.45 ? "auto" : "none";
        brandEl.setAttribute("aria-hidden", bl > 0.4 ? "false" : "true");
      }

      if (hudFillRef.current) hudFillRef.current.style.width = `${(p * 100).toFixed(2)}%`;
      if (hudDotRef.current) hudDotRef.current.style.left = `${(p * 100).toFixed(2)}%`;
      if (hintRef.current) hintRef.current.style.opacity = String(clamp(1 - p * 25));

      if (inView) raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !raf) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "100px" }
    );
    observer.observe(runway);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      abortFetch();
      window.history.scrollRestoration = prevRestoration;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
          // ignore
        }
      });
      if (renderer) renderer.dispose();
    };
  }, []);

  const hudLabels = [...copy.scenes.map((s) => s.lab), copy.hudBrand];

  return (
    <div className="bg-[#111318] text-white">
      <h1 className="sr-only">{copy.srHeading}</h1>
      <a
        href="#after-story"
        className="sr-only focus:not-sr-only focus:fixed focus:top-24 focus:left-5 focus:z-[300] focus:bg-[#8291EA] focus:text-[#111318] focus:px-4 focus:py-2 focus:text-sm"
      >
        {copy.skip.replace(" ↓", "")}
      </a>

      {/* ── 3D SCROLL WORLD RUNWAY ────────────────────────────────────────── */}
      <div
        ref={runwayRef}
        className="relative h-[1000svh] max-[860px]:h-[650svh]"
      >
        <div
          ref={stageRef}
          className="sticky top-20 h-[calc(100svh-5rem)] overflow-hidden bg-[#111318]"
        >
          {/* Three.js Canvas (live fallback if video is unavailable) */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block"
            aria-hidden="true"
          />

          {/* Instant Opening Frame (prevents pop-in while video downloads) */}
          <div
            ref={posterRef}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
          >
            <Image
              src="/videos/world-poster.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Pre-rendered Camera-Flight Video Layer */}
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 pointer-events-none"
          />

          {/* Subtle Hairline Video Load Progress */}
          <div
            ref={loadBarRef}
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] z-30 origin-left scale-x-0 bg-[#8291EA]/80 transition-opacity duration-500 pointer-events-none"
          />

          {/* Unified Cinema Vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[8] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 52%, rgba(11, 22, 38, 0.45) 100%)",
            }}
          />

          {/* Brand transition veil */}
          <div
            ref={veilRef}
            className="absolute inset-0 z-[9] pointer-events-none opacity-0"
            style={{
              background: "linear-gradient(135deg, #142B52, #111318 60%)",
            }}
          />

          {/* Bottom legibility gradient */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[66%] z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(11,16,28,0.92), rgba(14,20,34,0.44) 55%, transparent)",
            }}
          />

          {/* 5 Story Chapter Overlays */}
          {copy.scenes.map((s, i) => (
            <div
              key={s.lab}
              ref={(el) => {
                txtRefs.current[i] = el;
              }}
              className={`absolute left-0 right-0 bottom-0 z-20 pointer-events-none px-5 sm:px-8 lg:px-12 pb-[clamp(84px,13vh,120px)] flex ${
                s.r ? "justify-end text-right" : ""
              }`}
            >
              <div className="max-w-[42rem]">
                <p
                  data-r
                  className="opacity-0 font-mono text-[11px] font-medium tracking-[0.24em] uppercase text-[#8291EA] mb-3"
                >
                  0{i + 1} / 05 — {s.lab}
                </p>
                <h2 className="font-display font-medium text-[clamp(1.9rem,4.8vw,4.2rem)] leading-[1.04] tracking-[-0.02em]">
                  {s.l.map((line, li) => (
                    <span
                      key={line}
                      data-r
                      className={`block opacity-0 ${li > 0 ? "text-[#A9B4F7]" : ""}`}
                    >
                      {line}
                    </span>
                  ))}
                </h2>
              </div>
            </div>
          ))}

          {/* Final Brand Reveal Overlay */}
          <div
            ref={brandRef}
            aria-hidden="true"
            className="absolute inset-0 z-20 flex items-center pointer-events-none px-5 sm:px-8 lg:px-12 pb-14 sm:pb-12"
          >
            <div className="max-w-[1360px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <div
                  data-r
                  className="opacity-0 font-display font-semibold text-[clamp(15px,2.4vw,26px)] tracking-[0.28em] sm:tracking-[0.34em]"
                >
                  KARTAGOTECH <b className="text-[#8291EA] font-semibold">AGENCY</b>
                </div>
                <p
                  data-r
                  className="opacity-0 mt-2.5 sm:mt-5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.24em] uppercase text-[#8291EA]"
                >
                  {copy.brand.eyebrow}
                </p>
                <h2
                  data-r
                  className="opacity-0 mt-2 sm:mt-3 font-display font-medium text-[clamp(1.5rem,5vw,4.4rem)] leading-[1.02] sm:leading-none uppercase tracking-[-0.02em]"
                >
                  {copy.brand.headline}
                </h2>
                <p
                  data-r
                  className="opacity-0 mt-2.5 sm:mt-4 max-w-[36rem] text-white/75 text-sm sm:text-lg leading-snug sm:leading-normal"
                >
                  {copy.brand.sup}
                </p>
                <div data-r className="opacity-0 flex flex-wrap gap-2.5 sm:gap-3 mt-4 sm:mt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 bg-[#8291EA] text-[#111318] font-medium text-xs sm:text-sm tracking-[0.02em] hover:bg-[#6e7fe3] transition-colors"
                  >
                    {copy.brand.cta1}
                  </a>
                  <Link
                    href={getLocalizedPath("/work", locale)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 border border-white/40 text-white font-medium text-xs sm:text-sm tracking-[0.02em] hover:border-white transition-colors"
                  >
                    {copy.brand.cta2}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ol className="list-none p-0 border-t border-white/20">
                  {copy.brand.list.map((item, idx) => (
                    <li
                      key={item}
                      data-r
                      className="opacity-0 flex gap-3 sm:gap-4 items-baseline py-1.5 sm:py-2.5 border-b border-white/15 text-[13px] sm:text-[15px]"
                    >
                      <i className="not-italic font-mono font-medium text-[10px] tracking-[0.18em] text-[#8291EA]">
                        0{idx + 1}
                      </i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
                <p
                  data-r
                  className="opacity-0 hidden lg:block mt-3.5 text-sm text-white/60"
                >
                  {copy.brand.industries}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Timeline HUD */}
          <nav
            aria-label="Story chapters"
            className="absolute left-5 right-5 sm:left-8 sm:right-8 lg:left-12 lg:right-12 bottom-[18px] h-[30px] z-40"
          >
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-white/30">
              <div ref={hudFillRef} className="h-[1px] bg-[#8291EA] w-0" />
            </div>
            <div
              ref={hudDotRef}
              className="absolute top-1/2 w-[9px] h-[9px] -mt-[4.5px] -ml-[4.5px] rounded-full bg-white pointer-events-none"
              style={{ boxShadow: "0 0 0 4px rgba(130,145,234,0.45)" }}
            />
            {hudLabels.map((lab, i) => (
              <button
                key={lab}
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                type="button"
                aria-label={lab}
                data-a={i === 0 ? "true" : "false"}
                onClick={() => jumpTo(i)}
                style={{ left: `${((ST[i] + EN[i]) / 2) * 100}%` }}
                className="group absolute top-1/2 w-6 h-6 -mt-3 -ml-3 flex items-center justify-center cursor-pointer"
              >
                <em className="hidden min-[900px]:block not-italic absolute bottom-[22px] left-1/2 -translate-x-1/2 whitespace-nowrap font-mono font-medium text-[10px] tracking-[0.16em] uppercase text-white/55 group-data-[a=true]:text-white">
                  {lab}
                </em>
                <i className="w-[7px] h-[7px] bg-white/55 group-data-[a=true]:bg-[#8291EA]" />
              </button>
            ))}
          </nav>

          {/* Skip intro (pointer users): jumps past the runway */}
          <a
            href="#after-story"
            className="absolute right-5 sm:right-8 lg:right-12 top-6 z-40 font-mono font-medium text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-white border border-white/25 hover:border-white/60 px-3 py-1.5 transition-colors"
          >
            {copy.skip}
          </a>

          {/* Scroll Hint */}
          <div
            ref={hintRef}
            aria-hidden="true"
            className="absolute left-5 sm:left-8 lg:left-12 top-6 z-30 font-mono font-medium text-[10px] tracking-[0.24em] uppercase text-white/65 motion-reduce:hidden"
          >
            {copy.scrollHint}
          </div>
        </div>
      </div>

      {/* ── CHAPTER 02 BRIDGE: the screen from the last scene opens into Services ── */}
      <section
        id="after-story"
        aria-label={dict.chapters.toServices.label}
        className="relative bg-[#0B1018] border-t border-white/10 py-20 sm:py-28 overflow-hidden scroll-mt-20"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8291EA] mb-4">
              {dict.chapters.toServices.label}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.08] text-white mb-5">
              {dict.servicesPage.title}
            </h2>
            <p className="text-white/65 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              {dict.servicesPage.subtitle}
            </p>
            <Link
              href={getLocalizedPath("/services", locale)}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#8291EA] text-[#0B1018] font-medium text-sm tracking-wide hover:bg-[#6e7fe3] transition-colors"
            >
              <span>{dict.chapters.toServices.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>

          {/* CSS monitor: the same screen frame the Services page opens from */}
          <div className="lg:col-span-7" aria-hidden="true">
            <ScrollParallax offset={18}>
              <div className="border border-[#8291EA]/35 bg-[#111520] p-3 sm:p-4">
                <div className="aspect-[16/10] bg-[#0B1018] border border-white/10 p-4 sm:p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-[#8291EA]" />
                  </div>
                  <div className="grid grid-cols-4 gap-2 sm:gap-3">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="h-12 sm:h-16 border border-white/10 bg-white/[0.03] border-t-2 border-t-[#8291EA]/70" />
                    ))}
                  </div>
                  <div className="flex-1 grid grid-cols-3 gap-2 sm:gap-3">
                    <div className="col-span-2 border border-white/10 bg-white/[0.02]" />
                    <div className="border border-white/10 bg-white/[0.02]" />
                  </div>
                </div>
              </div>
            </ScrollParallax>
          </div>
        </div>
      </section>

      {/* ── CONTACT FINALE ────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#111318] border-t border-white/10"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.04] tracking-[-0.02em] text-white mb-6">
              {copy.contact.headline}
            </h2>
            <p className="text-white/75 max-w-[36rem] text-base leading-relaxed">
              {copy.contact.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={getLocalizedPath("/work", locale)}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-sm font-medium hover:border-white transition-colors"
              >
                {copy.brand.cta2}
              </Link>
              <Link
                href={getLocalizedPath("/services", locale)}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-sm font-medium hover:border-white transition-colors"
              >
                {dict.home.services.exploreServices}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F7F6F2] text-[#142B52] p-6 sm:p-10 rounded-xl">
            <ContactForm dict={dict.contactPage.form} />
          </div>
        </div>
      </section>
    </div>
  );
}
