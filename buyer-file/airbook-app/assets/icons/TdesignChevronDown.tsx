import React from "react";

import Svg, { Path } from "react-native-svg";

export function TdesignChevronDown({ color }: { color: string }) {
  return (
    <Svg width="20px" height="20px" viewBox="0 0 24 24">
      <Path
        fill={color}
        d="m17.5 8.086l-5.5 5.5l-5.5-5.5L5.086 9.5L12 16.414L18.914 9.5z"
      ></Path>
    </Svg>
  );
}
export default TdesignChevronDown;
