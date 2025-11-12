"use client";

import { useState } from "react";

import NutrientViewer from "./NutrientViewer";

export default function PageClient() {
  const [showNutrient, setShowNutrient] = useState(false);

  return (
    <div>
      {!showNutrient && <button onClick={() => setShowNutrient(true)}>Show Nutrient</button>}
      {showNutrient && <NutrientViewer />}
    </div>
  )
}