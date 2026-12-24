// Photos that ship with the site. Saved content refers to them as "builtin:name",
// because their real addresses change with every build.
import c1 from "@/assets/c1.webp";
import c2 from "@/assets/c2.webp";
import caro1 from "@/assets/caro1.webp";
import caro2 from "@/assets/caro2.webp";
import caro3 from "@/assets/caro3.webp";
import caro4 from "@/assets/caro4.webp";
import img1 from "@/assets/img1.webp";
import img2 from "@/assets/img2.webp";
import img3 from "@/assets/img3.webp";
import img4 from "@/assets/img4.webp";
// Mock-ups and a stand-in camera photo, until there are real photos of the studio's work
import cups from "@/assets/services/cups.webp";
import frames from "@/assets/services/frames.webp";
import passport from "@/assets/services/passport.webp";
import prints from "@/assets/services/prints.webp";

import store from "@/assets/photo-frames.webp";

import icon from "@/assets/icon.png";
import share from "@/assets/share.jpg";
import logo from "../../../public/logoW.webp";

export const builtins = Object.fromEntries(
  Object.entries({ c1, c2, caro1, caro2, caro3, caro4, img1, img2, img3, img4, cups, frames, passport, prints, store, icon, logo, share }).map(([name, image]) => [name, image.src])
);
