import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Res,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { ShorturlService } from './shorturl.service';

@Controller('url')
export class ShorturlController {
  constructor(private readonly shorturlService: ShorturlService) {}

  @Post('create')
  async createShortUrl(@Body('url') url: string) {
    return this.shorturlService.createShortUrl(url);
  }
}

@Controller(':slug')
export class RedirectController {
  constructor(private readonly shorturlService: ShorturlService) {}

  @Get()
  async redirect(@Param('slug') slug: string, @Res() res: Response) {
    const url = this.shorturlService.getUrl(slug);
    if (url) {
      return res.redirect(url);
    }
    return res.status(HttpStatus.NOT_FOUND).send('Not found');
  }
}
