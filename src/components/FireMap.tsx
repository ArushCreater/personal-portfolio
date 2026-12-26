"use client";

import { useEffect, useRef, useState } from "react";
import { isAustralia, loadFieldData } from "@/field/formations";

const COLS = 140, ROWS = 118;

/** Every lightning fire AfterStrike trained on, one cell per 0.3 degrees. Brighter means more fires. */
export default function FireMap() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    loadFieldData()
      .then((d) => {
        const c = ref.current?.getContext("2d");
        if (!live || !c) return;
        const fires = new Uint16Array(COLS * ROWS);
        const lonAt = (x: number) => 112.4 + (x + 0.5) * 0.3, latAt = (y: number) => -9.8 - (y + 0.5) * 0.3;
        for (let i = 0; i < d.auCount; i++) {
          const x = Math.floor((d.fires[i * 3] / 100 - 112.4) / 0.3), y = Math.floor((-9.8 - d.fires[i * 3 + 1] / 100) / 0.3);
          if (x >= 0 && y >= 0 && x < COLS && y < ROWS) fires[y * COLS + x]++;
        }
        const cell = 9;
        for (let y = 0; y < ROWS; y++)
          for (let x = 0; x < COLS; x++) {
            const n = fires[y * COLS + x];
            if (!n && !isAustralia(d, lonAt(x), latAt(y))) continue;
            const size = n ? Math.min(8, 4 + Math.ceil(Math.log2(n + 1))) : 3;
            c.fillStyle = n ? "#ff5a26" : "#5b606e";
            const o = Math.floor((cell - size) / 2);
            c.fillRect(x * cell + o, y * cell + o, size, size);
          }
      })
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, []);

  if (failed) return <p className="p-8 text-[#f3f1ea]">The map couldn’t load. Refresh to try again.</p>;
  return (
    <canvas
      ref={ref}
      width={COLS * 9}
      height={ROWS * 9}
      role="img"
      aria-label="Map of Australia showing 6,957 lightning fires, concentrated in south-west WA, eastern NSW and Tasmania"
      className="block w-full"
    />
  );
}
