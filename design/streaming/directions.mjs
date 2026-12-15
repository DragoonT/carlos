// The streaming canvas: Streaming, carlOS's app for films from open providers (the Internet
// Archive's public-domain films, YouTube's open movies, Blender Studio, PeerTube, NASA), in the two
// concepts kept from five: Metro and Mustache. Each concept is its own file; common.mjs holds the
// films, their art, the providers and the pieces both draw with (the player, the keyboard, the
// resume bar).
import { B } from "./common.mjs";
import metro from "./metro.mjs";
import mustache from "./mustache.mjs";

export default (tokensCss) => {
  const b = B(tokensCss);
  return {
    title: "carlOS · Streaming",
    bands: [metro(b), mustache(b)],
  };
};
