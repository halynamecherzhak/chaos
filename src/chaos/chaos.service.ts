/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

import axios from "axios";

import { Endpoint, IpVulnerabilities, Vulnerability } from "./chaos.interfaces";

@Injectable()
export class ChaosService {
  private readonly baseUrl = process.env.CHAOS_BASE_URL;
  private readonly apiKey = process.env.CHAOS_API_KEY;

  async getVulnerabilities(): Promise<Vulnerability[]> {
    const token = await this.createToken();

    const isValid = await this.verifyToken(token);

    if (!isValid) {
      throw new UnauthorizedException("Chaos API token is invalid");
    }

    try {
      const response = await axios.get<Vulnerability[]>(
        `${this.baseUrl}/api/vulnerabilities`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          // @todo provide pagination params from controller
          params: {
            page: 0,
            size: 5,
          },
        },
      );

      return response.data;
    } catch (error: unknown) {
      console.error(
        error instanceof Error ? error.message : "Unknown error occurred",
      );

      throw new HttpException(
        "Chaos service unavailable",
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  async getIpWithVulnerabilities(): Promise<IpVulnerabilities[]> {
    try {
      const [vulnerabilities, endpoints] = await Promise.all([
        this.getVulnerabilities(),
        this.getEndpoints(),
      ]);

      const endpointMap = new Map<string, string>();

      for (const endpoint of endpoints) {
        const ip = Array.isArray(endpoint.ip) ? endpoint.ip[0] : endpoint.ip;
        endpointMap.set(endpoint.endpoint_id, ip);
      }

      const resultMap = new Map<string, string[]>();

      for (const vuln of vulnerabilities) {
        const ip = endpointMap.get(vuln.endpoint_id);
        if (!ip) continue;

        if (!resultMap.has(ip)) {
          resultMap.set(ip, []);
        }

        resultMap.get(ip)!.push(vuln.CVE);
      }

      return Array.from(resultMap.entries()).map(([ip, vulnerabilities]) => ({
        ip,
        vulnerabilities,
      }));
    } catch (error) {
      console.log(
        error instanceof Error ? error.message : "Unknown error occurred",
      );

      throw new HttpException(
        "Chaos service unavailable",
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  private async createToken(): Promise<string> {
    try {
      const response = await axios.post<{ token: string }>(
        `${this.baseUrl}/api/token/create`,
        {
          apiKey: this.apiKey,
        },
      );

      return response.data.token;
    } catch (error: unknown) {
      console.log(
        error instanceof Error ? error.message : "Unknown error occurred",
      );

      throw new HttpException(
        "Failed to create token",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private async verifyToken(token: string): Promise<boolean> {
    try {
      const response = await axios.post<boolean>(
        `${this.baseUrl}/api/token/verify`,
        {
          token,
        },
      );

      return response.data;
    } catch (error: unknown) {
      console.log(
        error instanceof Error ? error.message : "Unknown error occurred",
      );

      throw new HttpException(
        "Failed to verify token",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private async getEndpoints(): Promise<Endpoint[]> {
    try {
      const token = await this.createToken();

      const response = await axios.get<Endpoint[]>(
        `${this.baseUrl}/api/endpoints`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      return response.data;
    } catch (error: unknown) {
      console.log(
        error instanceof Error ? error.message : "Unknown error occurred",
      );

      throw new HttpException(
        "Failed to fetch endpoints",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
