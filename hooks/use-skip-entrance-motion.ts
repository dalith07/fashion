"use client";

import { useState } from "react";
import { shouldSkipEntranceMotion } from "@/lib/locale-switch";

export function useSkipEntranceMotion() {
  return useState(shouldSkipEntranceMotion)[0];
}
