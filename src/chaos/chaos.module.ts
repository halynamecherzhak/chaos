import { Module } from "@nestjs/common";

import { ChaosController } from "./chaos.controller";
import { ChaosService } from "./chaos.service";

@Module({
  imports: [],
  controllers: [ChaosController],
  providers: [ChaosService],
})
export class ChaosModule {}
