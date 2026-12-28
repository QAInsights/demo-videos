import { registerRoot, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { RemotionRoot } from "./Root";

for (const family of ["Inter", "Geist", "IBMPlexMono"]) {
  void loadFont({ family, url: staticFile("fonts/" + family + ".ttf") });
}
void loadFont({
  family: "Bricolage",
  url: staticFile("fonts/Bricolage700.ttf"),
  weight: "700",
});
void loadFont({
  family: "Bricolage",
  url: staticFile("fonts/Bricolage600.ttf"),
  weight: "600",
});
registerRoot(RemotionRoot);
