// postcss.config.mjs
import presetEnv from "postcss-preset-env";
import nested from "postcss-nested";
import customProperties from "postcss-custom-properties";
import calc from "postcss-calc";
import atImport from "postcss-import";
import mediaMinmax from "postcss-media-minmax";
import flexbugsFixes from "postcss-flexbugs-fixes";
import postcssCascadeLayers from "@csstools/postcss-cascade-layers";

export default {
  plugins: [
    // empty object means default options
    atImport(), // @import support
    nested(), // nested rules
    customProperties(), // CSS variables fallback
    calc(), // calc() expressions
    mediaMinmax(), // min/max media queries
    flexbugsFixes(), // fix flexbox bugs
    presetEnv({
      // modern CSS → compatible CSS
      stage: 3,
      features: {
        "custom-properties": false, // already using postcss-custom-properties
      },
    }),
    postcssCascadeLayers(), // make layers compatible with older browsers by changing specificity
  ],
};
