const parseHTML = (html) =>
  new DOMParser().parseFromString(html || '', 'text/html');

// Only absolute https links are used from the HTML sent by the API
const toSafeUrl = (url) => {
  if (!url) {
    return null;
  }

  const fullUrl = url.startsWith('//') ? `https:${url}` : url;

  return fullUrl.startsWith('https://') ? fullUrl : null;
};

// `dynamicimage` links are previews (up to 1280px), `content/dam` are originals
const toOriginalUrl = (url) =>
  url && url.replace('/dynamicimage/assets/', '/content/dam/');

const getText = (html) => parseHTML(html).body.textContent
  .replace(/^\s*Explanation:\s*/, '')
  .replace(/\s*Tomorrow['’]s (picture|image):[\s\S]*$/, '')
  .replace(/\s+/g, ' ')
  .replace(/ ([.,;:!?)])/g, '$1')
  .trim();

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
