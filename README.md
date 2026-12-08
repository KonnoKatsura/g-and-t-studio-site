# G&T Studio HP

This repository is the editing and publishing location for the public website.
Keep the published URLs and filenames stable.

| Edit | Location |
| --- | --- |
| Main entrance and Forest Room | `index.html` embeds `forest-room/phase2.html`. Its room scripts, CSS and models are in `forest-room/`. |
| Studio portal | `src/main.jsx` and `src/styles.css`. Run `npm ci` once, then `npm run build` after editing. |
| Listening Room, AI Lab, Showroom, Studio Log, Shiro pages | Edit the corresponding root HTML and its referenced assets directly. |
| World Tree rooms | Edit the pages and assets in `world-tree-forest-cafe/`. |

The portal build writes only changed browser assets and their references in
`studio.html`. It does not copy the website, media, or create a distribution
directory. `npm run check:portal` checks the portal without writing output.
For a local preview run `npm run preview` and open the printed localhost URL
under `/g-and-t-studio-site/`.

GitHub Pages uses the root of `main` at `/g-and-t-studio-site/`. Publication is
a separate approved action. Do not place private previews, originals, or
credentials here. The Blender studio and Poppy Land test runtime are separate
production projects, not inputs to this website.
