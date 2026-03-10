import Fastify from "fastify";
import {
  BootstrapRequest,
  BootstrapResponse,
  ClaimRequest,
  ClaimResponse,
  DeviceStatus,
  HeartbeatRequest,
  HeartbeatResponse
} from "@widgets-cloud/shared";

const app = Fastify({ logger: true });

app.get("/health", async () => {
  return { status: "ok", service: "widgets-cloud-api" };
});

app.post<{ Body: BootstrapRequest; Reply: BootstrapResponse }>(
  "/api/v1/device/bootstrap",
  async (request) => {
    return {
      deviceId: request.body.deviceSerial,
      bootstrapToken: "dev-bootstrap-token",
      heartbeatIntervalSeconds: 30,
      status: DeviceStatus.PROVISIONING
    };
  }
);

app.post<{ Body: ClaimRequest; Reply: ClaimResponse }>(
  "/api/v1/device/claim",
  async (request) => {
    return {
      claimed: true,
      claimCode: request.body.claimCode,
      claimedAt: new Date().toISOString(),
      status: DeviceStatus.ONLINE
    };
  }
);

app.post<{ Body: HeartbeatRequest; Reply: HeartbeatResponse }>(
  "/api/v1/device/heartbeat",
  async (request) => {
    return {
      accepted: true,
      serverTime: new Date().toISOString(),
      status: request.body.status
    };
  }
);

const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "0.0.0.0";

const start = async () => {
  try {
    await app.listen({ port, host });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

void start();