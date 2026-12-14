import {
  AbsoluteFill,
  OffthreadVideo,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import cues from "../capture-cues.json";

const FPS = 30;
const DESKTOP_SECONDS = 103.36;
const MOBILE_SECONDS = 6.24;
const CLOSING_SECONDS = 5;

const DesktopShowcase = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const cue = [...cues.cues]
    .reverse()
    .find((item) => seconds >= item.start);

  return (
    <AbsoluteFill style={{ background: "#101d2d" }}>
      <OffthreadVideo
        src={staticFile("captures/desktop-showcase.webm")}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
      {cue && seconds - cue.start < 2.6 ? (
        <AbsoluteFill
          style={{
            justifyContent: "flex-start",
            alignItems: "flex-start",
            padding: 42,
          }}
        >
          <div
            style={{
              direction: /[\u0600-\u06FF]/.test(cue.label) ? "rtl" : "ltr",
              background: "rgba(16,29,45,0.94)",
              color: "#ffffff",
              borderLeft: /[\u0600-\u06FF]/.test(cue.label)
                ? "0"
                : "6px solid #c8102e",
              borderRight: /[\u0600-\u06FF]/.test(cue.label)
                ? "6px solid #c8102e"
                : "0",
              borderRadius: 8,
              boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
              padding: "15px 22px",
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {cue.label}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const MobileShowcase = () => {
  return (
    <AbsoluteFill
      style={{
        background: "#e8edf3",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <OffthreadVideo
        src={staticFile("captures/mobile-navigation.webm")}
        style={{
          width: "55%",
          height: "96%",
          objectFit: "contain",
          borderRadius: 18,
          boxShadow: "0 24px 70px rgba(16,29,45,0.24)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 54,
          color: "#101d2d",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 800 }}>Mobile navigation</div>
        <div style={{ marginTop: 12, color: "#526176", fontSize: 26 }}>
          Responsive menu · Arabic-ready layout
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Closing = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = Math.min(1, frame / (fps * 0.7));
  return (
    <AbsoluteFill
      style={{
        background: "#101d2d",
        color: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div style={{ opacity: progress, transform: `translateY(${20 - progress * 20}px)` }}>
        <div style={{ color: "#c8102e", fontSize: 30, letterSpacing: 5 }}>QAAF</div>
        <div style={{ marginTop: 18, fontSize: 58, fontWeight: 800 }}>
          Documents Clearing Services
        </div>
        <div style={{ marginTop: 22, color: "#d4dce4", fontSize: 28 }}>
          qaafdocuments.vercel.app
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const QaafWebsiteDemo = () => {
  return (
    <AbsoluteFill style={{ background: "#101d2d" }}>
      <Series>
        <Series.Sequence durationInFrames={Math.round(DESKTOP_SECONDS * FPS)}>
          <DesktopShowcase />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(MOBILE_SECONDS * FPS)}>
          <MobileShowcase />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(CLOSING_SECONDS * FPS)}>
          <Closing />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
