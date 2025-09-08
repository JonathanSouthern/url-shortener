import { Injectable } from '@nestjs/common';

@Injectable()
export class ShorturlService {
  private urlMap = new Map<string, string>();
  private baseUrl = 'http://localhost:4000';

  createShortUrl(url: string) {
    const slug = Math.random().toString(36).substring(2, 8);
    this.urlMap.set(slug, url);
    return { shortUrl: `${this.baseUrl}/${slug}` };
  }

  getUrl(slug: string): string | undefined {
    return this.urlMap.get(slug);
  }
}
