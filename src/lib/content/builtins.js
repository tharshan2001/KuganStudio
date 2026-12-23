// Photos that ship with the site. Saved content refers to them as "builtin:name",
// because their real addresses change with every build.
import c1 from "@/assets/c1.jpg";
import c2 from "@/assets/c2.jpg";
import caro1 from "@/assets/caro1.jpeg";
import caro2 from "@/assets/caro2.jpeg";
import caro3 from "@/assets/caro3.jpeg";
import caro4 from "@/assets/caro4.jpeg";
import img1 from "@/assets/img1.jpeg";
import img2 from "@/assets/img2.jpeg";
import img3 from "@/assets/img3.jpeg";
import img4 from "@/assets/img4.jpeg";
// Mock-ups and a stand-in camera photo, until there are real photos of the studio's work
import cups from "@/assets/services/cups.jpg";
import frames from "@/assets/services/frames.jpg";
import passport from "@/assets/services/passport.jpg";
import prints from "@/assets/services/prints.jpg";

import store from "@/assets/photo-frames.jpg";

import icon from "@/assets/icon.png";
import share from "@/assets/share.jpg";
import logo from "../../../public/logoW.png";

export const builtins = Object.fromEntries(
  Object.entries({ c1, c2, caro1, caro2, caro3, caro4, img1, img2, img3, img4, cups, frames, passport, prints, store, icon, logo, share }).map(([name, image]) => [name, image.src])
);
