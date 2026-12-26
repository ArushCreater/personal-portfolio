import type { CSSProperties, ReactNode } from "react";
import { PALETTES } from "@/field/palettes";
import type { SceneName } from "@/field/shaders";

interface SceneProps {
  scene: SceneName;
  id?: string;
  /** Which side the words sit on, on wide screens. */
  side?: "left" | "right";
  /** Screens of scrolling the shape stays for. */
  hold?: number;
  label: string;
  /** Small live readout. Sits above the words on wide screens, pinned with the shape on phones. */
  readout?: ReactNode;
  children: ReactNode;
}

/** One stop on the page: a shape made by the pixel field, and the words beside it. */
export default function Scene({ scene, id, side = "left", hold = 1.7, label, readout, children }: SceneProps) {
  const p = PALETTES[scene];
  return (
    <section
      id={id}
      aria-label={label}
      data-scene={scene}
      data-theme={p.dark ? "dark" : "light"}
      className="scene"
      style={{ "--scene-bg": p.bg, "--scene-text": p.text, "--scene-accent": p.accent, "--hold": hold } as CSSProperties}
    >
      <div className="scene-pin" data-side={side}>
        <div data-hold className="scene-hold">
          <div className="scene-top">
            <div data-stage className="scene-stage" />
            {readout && <div className="readout only-phone">{readout}</div>}
          </div>
        </div>
        <div className="scene-words">
          {readout && <div className="readout only-wide">{readout}</div>}
          {children}
        </div>
      </div>
    </section>
  );
}
