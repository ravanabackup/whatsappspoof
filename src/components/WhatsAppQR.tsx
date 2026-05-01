import { useEffect, useState } from "react";

interface Props {
  phase: "qr" | "connecting";
}

export default function WhatsAppQR({ phase }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase === "connecting") {
      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 8, 100));
      }, 80);
      return () => clearInterval(interval);
    }
  }, [phase]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f2f5]" style={{ fontFamily: "'Segoe UI', Helvetica, Arial, sans-serif" }}>
      {/* Top green bar */}
      <div className="w-full h-[220px] bg-[#00a884]" />

      {/* Main card */}
      <div className="flex-1 flex items-start justify-center" style={{ marginTop: "-130px" }}>
        <div className="bg-white w-full max-w-[1000px] mx-4 rounded-lg shadow-md overflow-hidden">
          {/* Top nav */}
          <div className="flex items-center justify-between px-8 py-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 40 40" width="40" height="40">
                <circle cx="20" cy="20" r="20" fill="#25D366" />
                <path
                  fill="#fff"
                  d="M20 6.5C12.5 6.5 6.5 12.5 6.5 20c0 2.4.65 4.65 1.78 6.58L6.5 33.5l7.13-1.76A13.44 13.44 0 0020 33.5c7.5 0 13.5-6 13.5-13.5S27.5 6.5 20 6.5zm0 24.6a11.1 11.1 0 01-5.67-1.55l-.4-.24-4.23 1.04 1.07-4.12-.26-.42A11.06 11.06 0 018.9 20c0-6.13 4.97-11.1 11.1-11.1 6.12 0 11.1 4.97 11.1 11.1 0 6.12-4.98 11.1-11.1 11.1zm6.1-8.3c-.33-.17-1.97-.97-2.28-1.08-.3-.11-.52-.17-.74.17-.22.33-.85 1.08-1.04 1.3-.19.22-.38.25-.71.08-.33-.17-1.4-.52-2.67-1.65-.99-.88-1.65-1.97-1.85-2.3-.19-.33-.02-.5.15-.67.15-.15.33-.38.5-.58.17-.19.22-.33.33-.55.11-.22.06-.42-.03-.58-.08-.17-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56-.19-.01-.42-.01-.64-.01-.22 0-.58.08-.88.42-.3.33-1.15 1.12-1.15 2.74 0 1.62 1.18 3.18 1.34 3.4.17.22 2.32 3.54 5.62 4.97.79.34 1.4.54 1.88.69.79.25 1.51.22 2.08.13.63-.09 1.97-.8 2.24-1.58.28-.77.28-1.43.19-1.57-.08-.14-.3-.22-.63-.39z"
                />
              </svg>
              <span className="text-[#41525d] text-xl font-light tracking-wide">WhatsApp</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#54656f]">
              <button className="hover:text-[#00a884] transition-colors">Download</button>
              <span>·</span>
              <button className="hover:text-[#00a884] transition-colors">Help</button>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-col md:flex-row items-center gap-0">
            {/* Left instructions */}
            <div className="flex-1 px-12 py-10 flex flex-col gap-7">
              <h1 className="text-[32px] font-light text-[#111b21] leading-tight">
                Use WhatsApp on your computer
              </h1>
              <ol className="space-y-4 text-[#3b4a54] text-[15px]">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#111b21] text-[15px] mt-0.5">1.</span>
                  <span>
                    Open WhatsApp on your phone
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#111b21] text-[15px] mt-0.5">2.</span>
                  <span>
                    Tap{" "}
                    <strong className="text-[#111b21]">Menu</strong>{" "}
                    <span className="inline-flex items-center justify-center w-5 h-5 bg-[#54656f] rounded text-white text-xs font-bold">⋮</span>{" "}
                    or{" "}
                    <strong className="text-[#111b21]">Settings</strong>{" "}
                    and select{" "}
                    <strong className="text-[#111b21]">Linked devices</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#111b21] text-[15px] mt-0.5">3.</span>
                  <span>
                    Tap on{" "}
                    <strong className="text-[#111b21]">Link a device</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#111b21] text-[15px] mt-0.5">4.</span>
                  <span>
                    Point your phone to this screen to{" "}
                    <strong className="text-[#111b21]">capture the QR code</strong>
                  </span>
                </li>
              </ol>
              <a href="#" className="text-[#00a884] text-sm font-medium hover:underline flex items-center gap-1 mt-2">
                Link with phone number instead
              </a>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px bg-gray-200 self-stretch mx-2" />

            {/* Right QR side */}
            <div className="flex flex-col items-center justify-center px-12 py-10 gap-5">
              {phase === "qr" ? (
                <>
                  <div className="relative">
                    {/* QR frame corners */}
                    <div className="relative w-[220px] h-[220px] p-3 border-2 border-[#e9edef] rounded-md bg-white">
                      {/* Corner decorations */}
                      <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#00a884] rounded-tl-md" />
                      <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#00a884] rounded-tr-md" />
                      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#00a884] rounded-bl-md" />
                      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#00a884] rounded-br-md" />
                      <img
                        src="/qrcode.png"
                        alt="QR Code"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {/* Scanning animation */}
                    <div className="absolute top-3 left-3 right-3 h-0.5 bg-[#00a884] opacity-70 animate-scan" />
                  </div>
                  <p className="text-[#8696a0] text-xs text-center max-w-[200px] leading-relaxed">
                    <span className="inline-block mr-1">🔒</span>
                    Your personal messages are end-to-end encrypted
                  </p>
                </>
              ) : (
                <div className="flex flex-col items-center gap-5 w-[220px]">
                  <div className="w-16 h-16 rounded-full border-4 border-[#00a884] border-t-transparent animate-spin" />
                  <p className="text-[#3b4a54] text-sm font-medium animate-pulse">
                    Connecting…
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-[#00a884] h-1.5 rounded-full transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 text-xs text-[#8696a0] space-x-3">
        <a href="#" className="hover:text-[#3b4a54]">Android</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">iPhone</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">Privacy Policy</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">Terms &amp; Privacy</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">Help Center</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">Cookie Policy</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">Blog</a>
        <span>·</span>
        <a href="#" className="hover:text-[#3b4a54]">© 2025 WhatsApp LLC</a>
      </div>
    </div>
  );
}
