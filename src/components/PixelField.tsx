"use client";

import { useEffect, useRef } from "react";
import { startField, type Field } from "@/field/engine";

let field: Field | null = null;

/** Lets the project list tell the pixels what to draw. */
export const showGlyph = (slug: string) => field?.setGlyph(slug);

export default function PixelField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    try {
      field = startField(ref.current!, () => root.setAttribute("data-field", "on"));
    } catch (e) {
      // Without WebGL2 the sections fall back to flat colour and stay readable.
      console.warn("Pixel field off:", e);
    }
    return () => {
      field?.destroy();
      field = null;
      root.removeAttribute("data-field");
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="field" />;
}
