const parseHTML = (html) =>
  new DOMParser().parseFromString(html || '', 'text/html');

const normalizeSpaces = (text) => text.replace(/\s+/g, ' ').trim();

const htmlToText = (html) => normalizeSpaces(parseHTML(html).body.textContent);

// Only absolute https links are used from the data sent by the API
const toSafeUrl = (url) => {
  if (!url) {
    return null;
  }

  const fullUrl = url.startsWith('//') ? `https:${url}` : url;

  return fullUrl.startsWith('https://') ? fullUrl : null;
};

export { parseHTML, normalizeSpaces, htmlToText, toSafeUrl };
