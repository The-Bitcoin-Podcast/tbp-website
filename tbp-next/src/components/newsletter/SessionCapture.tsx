"use client";

import { useEffect } from "react";
import { captureSession } from "@/lib/member-session";

/** Picks up a sign-in token from the URL after checkout or an emailed link, on any page. */
export function SessionCapture() {
  useEffect(() => captureSession(), []);
  return null;
}
