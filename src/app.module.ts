import { Module } from "@nestjs/common";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ChaosModule } from "./chaos/chaos.module";

@Module({
  imports: [ChaosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
