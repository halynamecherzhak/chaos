export interface Vulnerability {
  endpoint_id: string;
  CVE: string;
}

export interface Endpoint {
  endpoint_id: string;
  ip: string;
}

export interface IpVulnerabilities {
  ip: string;
  vulnerabilities: string[];
}
