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
// The studio's own photos
import walk from "@/assets/studio/walk.webp";
import palms from "@/assets/studio/palms.webp";
import forehead from "@/assets/studio/forehead.webp";
import steps from "@/assets/studio/steps.webp";
import pool from "@/assets/studio/pool.webp";
import embrace from "@/assets/studio/embrace.webp";
import doorway from "@/assets/studio/doorway.webp";
import temple from "@/assets/studio/temple.webp";
import stone from "@/assets/studio/stone.webp";
import seated from "@/assets/studio/seated.webp";
import glance from "@/assets/studio/glance.webp";
import redsari from "@/assets/studio/redsari.webp";
import bouquet from "@/assets/studio/bouquet.webp";
import garlands from "@/assets/studio/garlands.webp";
import lamp from "@/assets/studio/lamp.webp";
import portrait from "@/assets/studio/portrait.webp";
import evening from "@/assets/studio/evening.webp";
import beach from "@/assets/studio/beach.webp";
import garden from "@/assets/studio/garden.webp";
import laugh from "@/assets/studio/laugh.webp";
import giggle from "@/assets/studio/giggle.webp";
import smile from "@/assets/studio/smile.webp";
import swing from "@/assets/studio/swing.webp";
import crown from "@/assets/studio/crown.webp";
import pink from "@/assets/studio/pink.webp";

// Mock-ups and a stand-in camera photo, until there are real photos of the studio's work
import albums from "@/assets/services/albums.webp";
import cups from "@/assets/services/cups.webp";
import frames from "@/assets/services/frames.webp";
import passport from "@/assets/services/passport.webp";
import prints from "@/assets/services/prints.webp";

import store from "@/assets/store-hero.webp";

import icon from "@/assets/icon.png";
import share from "@/assets/share.jpg";
import logo from "../../../public/logoW.webp";

export const builtins = Object.fromEntries(
  Object.entries({ c1, c2, caro1, caro2, caro3, caro4, img1, img2, img3, img4, walk, palms, forehead, steps, pool, embrace, doorway, temple, stone, seated, glance, redsari, bouquet, garlands, lamp, portrait, evening, beach, garden, laugh, giggle, smile, swing, crown, pink, albums, cups, frames, passport, prints, store, icon, logo, share }).map(([name, image]) => [name, image.src])
);
