import { Injectable } from '@nestjs/common';

export interface PixabayImage {
  id: number;
  pageURL: string;
  type: string;
  tags: string;
  previewURL: string;
  previewWidth: number;
  previewHeight: number;
  webformatURL: string;
  webformatWidth: number;
  webformatHeight: number;
  largeImageURL: string;
  imageWidth: number;
  imageHeight: number;
  imageSize: number;
  views: number;
  downloads: number;
  collections: number;
  likes: number;
  comments: number;
  user_id: number;
  user: string;
  userImageURL: string;
}

export interface PixabayResponse {
  total: number;
  totalHits: number;
  hits: PixabayImage[];
}

@Injectable()
export class ApiService {
  async getImages(
    search: string,
    page?: number,
    orientation?: 'all' | 'horizontal' | 'vertical',
  ) {
    try {
      const apiURL = process.env.PIXABAY_URL;
      const apiKey = process.env.API_KEY;

      // Boilerplate code that will be used in upcoming features
      const pageQ = page || 1;
      const orientationQ = orientation || 'all';
      const query = search || '';

      const url = `${apiURL}/?key=${apiKey}&q=${query}&per_page=48&page=${pageQ}&orientation=${orientationQ}`;
      const response = await fetch(url).then(
        (res) => res.json() as Promise<PixabayResponse>,
      );

      if (response) {
        return response.hits;
      }
    } catch (error) {
      throw new Error(`service not available: ${error}`);
    }
  }
}
