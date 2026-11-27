"use client";

import { useEffect, useState } from "react";

export default function Year() {
  const [year, setYear] = useState("");
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
