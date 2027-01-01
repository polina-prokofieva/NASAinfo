const previewSizeReg = /~(small|medium|large)\./;

// Spaces and commas are separators in `srcset`
const toSrcSetUrl = (url) => url.replace(/ /g, '%20').replace(/,/g, '%2C');

const getSrcSet = (links) => links
  .filter(({ href, width }) => width && previewSizeReg.test(href))
  .map(({ href, width }) => `${toSrcSetUrl(href)} ${width}w`)
  .join(', ') || undefined;

const normalizeImage = ({ links, data }) => {
  const { href, width, height } = links[0];

  return {
    ...data[0],
    url: href,
    srcSet: getSrcSet(links),
    ratio: width && height ? width / height : 1.5
  };
};

export { normalizeImage };
