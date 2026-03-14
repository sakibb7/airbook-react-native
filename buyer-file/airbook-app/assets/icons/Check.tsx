import Svg, { Path } from "react-native-svg";

export function MdiCheck({ size }: { size: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#fff"
        d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"
      ></Path>
    </Svg>
  );
}
