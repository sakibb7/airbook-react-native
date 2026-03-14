import React from "react";

import Svg, { Path } from "react-native-svg";

export function MaterialSymbolsAdd({ color }: { color: string }) {
  return (
    <Svg width="16px" height="16px" viewBox="0 0 24 24">
      <Path fill={color} d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z"></Path>
    </Svg>
  );
}
export default MaterialSymbolsAdd;
