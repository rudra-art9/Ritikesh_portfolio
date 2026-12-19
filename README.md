# Artist portfolio

An original, responsive artist portfolio built with React, Vite, Tailwind CSS, React Router, and Lucide. Includes three pages, a year-filtered collection, an accessible native-dialog artwork viewer with arrow-key browsing and Escape to close, and mobile navigation.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite. To build and check the production version:

```sh
npm run build
npm run preview
```

## Add your paintings

1. Put JPG, JPEG, WebP, or AVIF files in `public/images/artworks/`.
2. Edit `src/data/artworks.js`. Change `image` to a root-relative path such as `/images/artworks/my-painting.webp`. Update `title`, `year`, `medium`, `alt`, `aspectRatio`, `orientation`, and `featured`.
3. Use the image's exact width / height for `aspectRatio`, for example `1200 / 1600`. The gallery and viewer use `object-fit: contain`; artwork is never cropped or stretched.
4. Set `featured: true` for the eight works you want on the homepage. Additional works appear in the complete collection. Year filters are generated automatically from your artwork data.

The collection uses 30 JPG artworks (`1.jpg` through `30.jpg`) in `public/images/artworks/`, with the first eight featured on the homepage. Each entry records the image’s actual dimensions to preserve its proportions. Artwork titles currently use neutral numbered labels; years and media are blank until supplied. The artist portrait illustration and artist statements remain placeholders.

## Add artist information

Edit `src/data/artist.js` to set the name, biography, education, location, medium, statement, email, and full Instagram URL. Empty contact values show “coming soon”; configured values automatically become `mailto:` and external profile links. No real qualifications or contact details are invented.

Replace the illustration with a real portrait under `public/images/artist/` and update `portrait`. Update its alt text and placeholder captions in `src/components/ArtistIntro.jsx` and `src/pages/Artist.jsx`. Adjust the page title in `src/App.jsx` and metadata in `index.html`. Site colours, typography, and responsive rules are in `src/index.css`.

## GitHub and Vercel

1. Create a GitHub repository and push these files (exclude `node_modules` and `dist`, already covered by `.gitignore`).
2. In Vercel, choose **Add New → Project**, then import the repository.
3. Select **Vite**. Use `npm run build` as the build command and `dist` as the output directory. No environment variables are required.
4. Deploy. The included `vercel.json` sends extensionless routes to `index.html` so `/painting` and `/artist` work on refresh. Future pushes to your production branch automatically redeploy.

The reference was [Katie Scott's portfolio](https://katie-scott.com/), used for artwork-first simplicity and minimal navigation. This implementation uses its own layout, identity, and temporary illustrations.

## Accessibility and motion

Images have descriptive alternatives and reserved aspect ratios. Below-the-fold works load lazily. Navigation has active states and a keyboard-operated mobile toggle. The artwork dialog traps focus natively and restores the selected artwork's focus on closing. Reduced-motion settings disable animation and smooth scrolling.
