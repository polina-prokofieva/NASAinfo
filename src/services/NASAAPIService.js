import { normalizePicture } from '../utils/apodUtils';
import { normalizeArticle } from '../utils/articleUtils';

export default class NASAAPIService {
  _apiPicture = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic/';
  _apiImages = 'https://images-api.nasa.gov/search?media_type=image&page=1';
  // 2827 is the "Technology Transfer & Spinoffs" category
  _apiTransfer = 'https://www.nasa.gov/wp-json/wp/v2/posts?categories=2827&per_page=20' +
    '&_embed=wp:featuredmedia,wp:term&_fields=id,title,content,link,_links,_embedded';

  getResource = async (url) => {
    const result = await fetch(url);

    if (!result.ok) {
      throw new Error(`Could not fetch ${url}, received ${result.status}`);
    }

    return await result.json();
  }

  // Without a date returns the latest published picture
  getPictureOfTheDay = async (date) => {
    const picture = date ?
      await this.getResource(`${this._apiPicture}${date}`) :
      (await this.getResource(`${this._apiPicture}?per_page=1`))[0];

    return normalizePicture(picture);
  }

  getTransfer = async () => {
    const articles = await this.getResource(this._apiTransfer);

    return { results: articles.map(normalizeArticle) };
  }

  getImages = async () => {
    return this.getResource(this._apiImages);
  }
}
