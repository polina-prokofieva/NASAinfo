import { parseHTML, htmlToText, toSafeUrl } from './htmlUtils';

// `dynamicimage` links are previews (up to 1280px), `content/dam` are originals
const toOriginalUrl = (url) =>
  url && url.replace('/dynamicimage/assets/', '/content/dam/');

const getText = (html) => htmlToText(html)
  .replace(/^Explanation:\s*/, '')
  .replace(/\s*Tomorrow['’]s (picture|image):.*$/, '')
  .replace(/ ([.,;:!?)])/g, '$1');

// The API gives the picture itself only inside of `basic_html`:
// `url` is a link to the article, `hdurl` may be a generic thumbnail
const normalizePicture = ({
  date, title, explanation, basic_html, hdurl, permalink
}) => {
  const page = parseHTML(basic_html);
  const img = page.querySelector('img');
  const iframe = page.querySelector('iframe');
  const video = page.querySelector('video[src], video source');

  const embedUrl = toSafeUrl(iframe?.getAttribute('src'));
  const videoUrl = toSafeUrl(video?.getAttribute('src'));
  const isVideo = Boolean(embedUrl || videoUrl);
  const imageUrl = toSafeUrl(img?.getAttribute('src')) || toSafeUrl(hdurl);

  return {
    date,
    title: getText(title),
    explanation: getText(explanation),
    permalink: toSafeUrl(permalink),
    embedUrl,
    videoUrl,
    imageUrl: isVideo ? null : imageUrl,
    hdUrl: isVideo ?
      null :
      toOriginalUrl(imageUrl)
  };
};

export { normalizePicture };
