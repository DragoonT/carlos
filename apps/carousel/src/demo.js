/**
 * @file The demo the app opens before carlOS serves `Pictures/Carousels`: one carousel of three
 * slides whose photos are Studio's own default photos (`@carlos/studio/templates/defaults`), and
 * the library items the stand-in picker answers with.
 */

import { newCarousel, slideOf } from "./lib/carousels.js";

/** @typedef {import("./lib/carousels.js").LibrarySource} LibrarySource */

/** @type {Array<{ library: string, url: string, name: string, kind: "image", ext: string, width: number, height: number }>} */
export const demoPhotos = [
  { library: "demo-city", url: "/demo/city.jpg", name: "city.jpg", kind: "image", ext: "jpg", width: 520, height: 650 },
  { library: "demo-nature", url: "/demo/nature.jpg", name: "nature.jpg", kind: "image", ext: "jpg", width: 433, height: 650 },
  { library: "demo-beach", url: "/demo/beach.jpg", name: "beach.jpg", kind: "image", ext: "jpg", width: 487, height: 650 },
];

/** The three demo photos as slides, the first the cover. */
export const demoSlides = () => demoPhotos.map((photo, index) => slideOf(photo, index === 0));

/** The demo carousel, at `Pictures/Carousels/demo`. */
export const demoCarousel = () => {
  const carousel = newCarousel("A walk through the city", { slug: "demo" });
  carousel.shape = "4:5";
  carousel.caption = "Three stops on a slow Saturday: the old town, the park, then the water.";
  carousel.slides = demoSlides();
  return carousel;
};

export default { carousel: [demoCarousel()] };
