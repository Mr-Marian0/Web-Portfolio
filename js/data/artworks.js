/*
  ARTWORK LIST. This is the file to edit when adding your art.

  1. Drop the image into the folder that matches what it is:
       image/art/sketches/       rough drawings, studies, gesture work
       image/art/illustration/   finished colored pieces, anime, characters
       image/art/posters/        posters and layouts with text
       image/art/logos/          logos, brand marks, icons
     (jpg, png, webp, or svg all work)

  2. Add a line below:
       src       path to the image. The folder sets its gallery filter.
       title     shown in the gallery caption and the viewer
       medium    the app you used: "Procreate", "Photoshop", "Ibis Paint"...
       featured  true = also shown in the art carousel inside the Skills section

  3. Run  python tools/optimize-images.py  to make the fast web copies
     (image/web/). Skip it and the site still works, just slower on phones.

  The entries below point at placeholder SVGs. Swap each src for your real file.
  Any image size or orientation works. The gallery keeps the original proportions.
*/
const list = [
  // sketches
  { src: "image/art/sketches/art-01.svg", title: "Figure study", medium: "Digital sketch", featured: true },
  { src: "image/art/sketches/art-02.svg", title: "Perspective study", medium: "Digital sketch", featured: true },
  { src: "image/art/sketches/art-06.svg", title: "Gesture sketches", medium: "Digital sketch" },
  { src: "image/art/sketches/art-09.svg", title: "Storyboard", medium: "Thumbnails" },

  // illustration
  { src: "image/art/illustration/chainsaw_man.png", title: "Anime illustration", medium: "Krita" },
  { src: "image/art/illustration/JJK.png", title: "Anime illustration", medium: "Krita" },
  { src: "image/art/illustration/king2.png", title: "Anime illustration", medium: "Krita" },
  { src: "image/art/illustration/LEE.png", title: "Anime illustration", medium: "Krita" },
  { src: "image/art/illustration/Naoya.png", title: "Random illustration", medium: "Krita" },

  // posters
  { src: "image/art/posters/house.png", title: "Open House Poster", medium: "Canva", featured: true },
  { src: "image/art/posters/maki.png", title: "Anime poster", medium: "Krita, Canva", featured: true },
  { src: "image/art/posters/opm.png", title: "Anime poster", medium: "Krita, Canva", featured: true },
  { src: "image/art/posters/sukuna.png", title: "Anime poster", medium: "Krita, Canva", featured: true },

  // logos
  { src: "image/art/logos/art-05.svg", title: "Logo exploration", medium: "Vector", featured: true },
  { src: "image/art/logos/art-07.svg", title: "Icon set", medium: "Vector" },
];

export const artCategories = [
  { key: "all", label: "All work" },
  { key: "sketches", label: "Sketches" },
  { key: "illustration", label: "Illustration" },
  { key: "posters", label: "Posters" },
  { key: "logos", label: "Logos" },
];

// The folder name right after image/art/ becomes the category.
export const artworks = list.map((art) => ({
  ...art,
  category: art.category || art.src.split("/")[2],
}));
