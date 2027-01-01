import { parseHTML, normalizeSpaces, htmlToText, toSafeUrl } from './htmlUtils';

const maxTextLength = 1000;
const defaultCategory = 'Spinoffs';

// Categories which say nothing about the subject of the article
const commonCategories = [
  'General',
  'Missions',
  'Partner With Us',
  'Science & Research',
  'Spinoffs',
  'Technology',
  'Technology Transfer',
  'Technology Transfer & Spinoffs'
];
const organizationReg = /(Directorate|Center|Laboratory|Facility|Program|Division)$/;

const serviceTextReg = /^\d+ min read$/i;

// First paragraphs of the article, without cutting them in the middle
const getText = (html) => {
  const paragraphs = [...parseHTML(html).querySelectorAll('p')]
    .filter(p => !p.closest('figure, aside, blockquote'))
    .map(p => normalizeSpaces(p.textContent))
    .filter(text => text && !serviceTextReg.test(text));

  let result = '';

  for (const text of paragraphs) {
    if (result && result.length + text.length > maxTextLength) {
      break;
    }

    result = result ? `${result} ${text}` : text;
  }

  return result;
};

const getCategory = (terms) => terms
  .flat()
  .filter(term => term?.taxonomy === 'category')
  .map(({ name }) => htmlToText(name))
  .find(name => !commonCategories.includes(name) && !organizationReg.test(name))
  || defaultCategory;

// Originals may be up to 7000px wide, so a smaller copy is preferred
const getImage = (media) => toSafeUrl(
  media?.media_details?.sizes?.large?.source_url || media?.source_url
);

const normalizeArticle = ({ id, title, content, link, _embedded = {} }) => ({
  id,
  title: htmlToText(title?.rendered),
  text: getText(content?.rendered),
  category: getCategory(_embedded['wp:term'] || []),
  image: getImage(_embedded['wp:featuredmedia']?.[0]),
  link: toSafeUrl(link)
});

export { normalizeArticle };
