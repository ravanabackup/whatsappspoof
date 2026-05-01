import { useState, useEffect } from "react";
import WhatsAppQR from "./components/WhatsAppQR";
import WhatsAppMain from "./components/WhatsAppMain";

export default function App() {
  const [phase, setPhase] = useState<"qr" | "connecting" | "main">("qr");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("connecting"), 6000);
    const t2 = setTimeout(() => setPhase("main"), 7500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "main") return <WhatsAppMain />;
  return <WhatsAppQR phase={phase} />;
}
