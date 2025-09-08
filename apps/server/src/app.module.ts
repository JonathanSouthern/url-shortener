import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ShorturlController, RedirectController } from './shorturl.controller';
import { ShorturlService } from './shorturl.service';

@Module({
  imports: [],
  controllers: [AppController, ShorturlController, RedirectController],
  providers: [AppService, ShorturlService],
})
export class AppModule {}
