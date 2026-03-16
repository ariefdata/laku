import { ArtifactFamily } from "./artifacts";
import { Theme } from "./archetypes";

export const themeArtifactMap: Record<Theme, ArtifactFamily> = {
  ground: "anchor",
  fire: "signal",
  flow: "flow",
  air: "balance",
  void: "flow"
};
