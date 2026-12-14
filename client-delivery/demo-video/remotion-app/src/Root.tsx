import { Composition } from "remotion";
import { QaafWebsiteDemo } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QaafWebsiteDemo"
        component={QaafWebsiteDemo}
        durationInFrames={3438}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
