import type { CalculatorInput, CalculatorOutput } from '../calculator/types';

/** RF-18 a RF-21 — geração determinística de docker-compose.yml */
export function generateCompose(input: CalculatorInput, output: CalculatorOutput): string {
  const memoryMb = Math.ceil(output.ramMb);
  const cpus = output.cpuCores.toFixed(2);

  const dbService = input.includeDatabase
    ? `
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: changeme
      POSTGRES_DB: app
    volumes:
      - db_data:/var/lib/postgresql/data
    deploy:
      resources:
        limits:
          cpus: "1.0"
          memory: 512M
`
    : '';

  const dependsOn = input.includeDatabase ? '    depends_on:\n      - db\n' : '';
  const volumes = input.includeDatabase ? '\nvolumes:\n  db_data:\n' : '';

  return `version: "3.8"
services:
  app:
    image: myapp:latest
    ports:
      - "3000:3000"
${dependsOn}    restart: unless-stopped
    deploy:
      resources:
        limits:
          cpus: "${cpus}"
          memory: ${memoryMb}M
${dbService}${volumes}`.trimStart();
}
