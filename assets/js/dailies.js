/* ==========================================================================
   YOUR VIDEOS — the list behind jackyhli.com/videos/
   --------------------------------------------------------------------------
   To add something: copy a block, paste it at the TOP of the list (newest
   first), fill it in, save, and push. That's it.

   Where to put a video
   - Long videos (trailers, vlogs, recaps): upload to YouTube (public or
     unlisted) and use `url`. YouTube streams the right quality for each
     phone and connection, and the views count on your channel.
   - Short clips (reels, ads, loops under a minute): put a compressed .mp4 in
     assets/video/ and use `video`. It plays silently on loop in the grid,
     like a feed, and opens with sound when tapped. Keep each file small
     (about 2–6 MB; see NOTES.md for the export settings).
   - Stills (flyers, posters, photos): put the image in assets/img/dailies/
     and use `image`.

   Fields
   url    A YouTube, YouTube Shorts, Vimeo, Instagram or TikTok link.
          YouTube and Vimeo play on your site; Instagram and TikTok open the
          original post in a new tab.
   video  A video file on this site, e.g. "/assets/video/merch-drop.mp4".
   image  An image on this site, e.g. "/assets/img/dailies/an25-flyer.jpg".
   title  (required) What shows under the thumbnail.
   date   (optional) "YYYY-MM-DD", or just "YYYY". Shows as "Nov 2026" / "2025".
   tag    (optional) A short label like "Reel", "Vlog", "Trailer".
   credit (optional) Who it was made for, e.g. "@calvsa".
   aspect (optional) The shape: "16:9", "9:16", "1:1", "4:5". Anything
          taller than it is wide goes in the short-form strip.
   original (optional) Link to where the piece was posted (Instagram, TikTok,
          YouTube...). Shows a "View on Instagram ↗" link under the card and in
          the player, so people can see its likes and comments. YouTube and
          Vimeo `url` entries get this link automatically. For more than one,
          use a list: original: ["https://instagram...", "https://youtube..."]
          (the first one is shown first).
   alt    (optional) A description of an `image` for people using screen
          readers. For a flyer or poster, include the words on it.
   captions (optional) A captions file (.vtt) for a `video` with speech,
          e.g. "/assets/video/tahoe-retreat.vtt". Shows as subtitles.
   poster (optional) Cover image for a `video`, shown until it starts.
   preview (optional) A lighter, silent copy of a `video` for the looping
          preview in the grid. The full `video` (with sound) loads on tap.
   thumb  (optional) Cover image for an Instagram or TikTok link.
   source (optional) Overrides the small label in the thumbnail's corner.
   ========================================================================== */

const DAILIES = [
  {
    title: "Tahoe retreat recap",
    video: "/assets/video/tahoe-retreat.mp4",
    preview: "/assets/video/tahoe-retreat-loop.mp4",
    poster: "/assets/video/tahoe-retreat.jpg",
    original: "https://www.instagram.com/reel/DgTM9MrzzKL/",
    tag: "Recap vlog",
    credit: "@calvsa",
    aspect: "16:9",
  },


  // Example for a @calvsa Instagram reel:
  // {
  //   title: "VSA intern photoshoot — behind the scenes",
  //   url: "https://www.instagram.com/reel/XXXXXXXXXXX/",
  //   date: "2026-11-20",
  //   tag: "Reel",
  //   credit: "@calvsa",
  //   aspect: "9:16",
  //   thumb: "/assets/img/dailies/vsa-intern-bts.jpg",
  // },

  {
    title: "Tour de Asia — culture show trailer",
    original: ["https://www.instagram.com/p/DJovZjSud8r/", "https://www.youtube.com/watch?v=TFJGvldf1Sk"],
    url: "https://www.youtube.com/watch?v=TFJGvldf1Sk",
    date: "2025",
    tag: "Trailer",
    aspect: "16:9",
  },

  {
    title: "Asian Night blooper reel",
    url: "https://www.youtube.com/watch?v=cXcfFsXVFaA",
    tag: "Blooper reel",
    aspect: "16:9",
  },

  {
    title: "Valentine's Day sale — Recycling Committee",
    original: "https://www.instagram.com/p/DFeKOg4pCg4/",
    video: "/assets/video/valentines-sale.mp4",
    preview: "/assets/video/valentines-sale-loop.mp4",
    poster: "/assets/video/valentines-sale.jpg",
    tag: "Reel ad",
    aspect: "9:16",
  },

  {
    title: "Merch drop",
    original: "https://www.instagram.com/p/DImfPQwJ9Vy/",
    video: "/assets/video/merch-drop.mp4",
    preview: "/assets/video/merch-drop-loop.mp4",
    poster: "/assets/video/merch-drop.jpg",
    tag: "Instagram ad",
    aspect: "1:1",
  },

  {
    title: "Asian Night 2025 flyer",
    original: "https://www.instagram.com/p/DJFjMDepNML/",
    image: "/assets/img/dailies/an25-flyer.jpg",
    alt: "Poster for Asian Night 2025, \"Tour De Asia\": a collage of performers, including dancers, a lion dance and fan dancers. Live at Boston Latin School Auditorium, May 16th, 2025 at 6 PM. Performers: KKCS, BLS Desi, Golden Sparrow, BLS Dance, Fashion Show, Zebra Therapy, BLS SEAL x VSS, Serena Rosenthal, BLS Breakers, BLS Koreo, Senior Dance.",
    date: "2025",
    tag: "Design",
    aspect: "4:5",
    source: "Still",
  },

];
