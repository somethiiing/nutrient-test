"use client";

import { Instance } from "@nutrient-sdk/viewer";
import React, {
  useEffect,
  ReactElement,
  useState,
  useRef,
} from "react";

const src = "/pdf-pptx.pdf";

export default function NutrientViewer(): ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const [nutrient, setNutrient] = useState<Instance | null>(null);

  useEffect(() => {
    if (!containerRef) return;
    const container = containerRef.current;

    const { NutrientViewer } = window;
    if (!container || !NutrientViewer) return;
    let instance;

    (async () => {
      try {
        instance = await NutrientViewer.load({
          container,
          document: src,
          // document: "https://www.nutrient.io/downloads/nutrient-web-demo.pdf",
          initialViewState: new NutrientViewer.ViewState({ readOnly: true }),
          inlineWorkers: false
        });
        setNutrient(instance);
      } catch (error) {
        console.error(
          "Error loading NutrientViewer or creating highlight annotation:",
          error,
        );
      }
    })();

    return () => {
      NutrientViewer?.unload(container);
    };
  }, [containerRef]);

  return (
      <div suppressHydrationWarning={true} ref={containerRef} style={{ height: "100dvh", width: "100%" }} />
  );
}
