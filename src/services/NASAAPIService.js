import { normalizePicture } from '../utils/apodUtils';

export default class NASAAPIService {
  _apiPicture = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic/';
  _apiImages = 'https://images-api.nasa.gov/search?media_type=image&page=1';
  _apiTransfer = 'https://api.nasa.gov/techtransfer/patent/';
  _apiKey = 'Z1FMxuzDUZu2v1JXYMHQSg40SzLpgua05AfFeELa';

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
    return this.getResource(`${this._apiTransfer}?api_key=${this._apiKey}`);
  }

  getImages = async () => {
    return this.getResource(this._apiImages);
  }
}
