export interface HealthStatus {
  status: 'ok';
  timestamp: string;
  uptime: number;
  environment: string;
}

export class HealthService {
  getStatus(environment: string): HealthStatus {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment,
    };
  }
}
