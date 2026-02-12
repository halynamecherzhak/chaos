import { Controller, Get } from "@nestjs/common";

import { ChaosService } from "./chaos.service";
import { IpVulnerabilities, Vulnerability } from "./chaos.interfaces";

@Controller("chaos")
export class ChaosController {
  constructor(private readonly chaosService: ChaosService) {}

  @Get("/vulnerabilities")
  getVulnerabilities(): Promise<Vulnerability[]> {
    return this.chaosService.getVulnerabilities();
  }

  @Get("vulnerabilities-by-ip")
  getByIp(): Promise<IpVulnerabilities[]> {
    return this.chaosService.getIpWithVulnerabilities();
  }
}
