# NASAinfo

A small React app that shows pictures and stories from NASA's public APIs.

**[Open the site](https://polina-prokofieva.github.io/NASAinfo/)**

## About the project

This is an old pet project. I wrote it by hand in 2020–2021 while working with React, Redux and public APIs.

By 2027 it could no longer be installed on a current Node version, and two of its three pages were broken because NASA had shut down or moved the APIs. In January 2027 I brought it back to life with the help of [Claude](https://claude.ai): the main bugs were fixed and the dependencies were updated.

The project is complete, and no further development is planned.

## Pages

- **Home**: the Astronomy Picture of the Day. You can go back day by day to June 1995. Some days have a video instead of a picture.
- **Gallery**: 100 images from the NASA Image and Video Library. Hover over an image to read about it.
- **Transfer**: the latest stories about NASA technologies used on Earth. More of them appear as you scroll.

## Built with

- React 19 and React Router 7
- Sass with CSS Modules
- Vite
- GitHub Pages

## Data sources

No API key is needed.

| Page | API |
|---|---|
| Home | [APOD on science.nasa.gov](https://science.nasa.gov/wp-json/wp/v2/apod-basic/?per_page=1) |
| Gallery | [NASA Image and Video Library](https://images.nasa.gov/) |
| Transfer | [Technology Transfer & Spinoffs articles on nasa.gov](https://www.nasa.gov/wp-json/wp/v2/posts?categories=2827) |

## Running locally

You need Node.js 22.12 or newer.

```
npm install
npm start
```

Then open http://localhost:3000/NASAinfo/.

Other commands:

- `npm run build` builds the site into the `build` folder
- `npm run preview` serves the built site locally
- `npm run deploy` builds the site and publishes it to GitHub Pages

## Credits

Images and texts come from NASA and the authors credited there. Some Astronomy Pictures of the Day are copyrighted by their authors.

Background image of Jupiter: NASA/JPL-Caltech/SwRI/MSSS, processing by Kevin Gill.

This project is not affiliated with NASA.
