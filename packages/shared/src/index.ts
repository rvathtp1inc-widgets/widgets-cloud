export enum DeviceStatus {
  PROVISIONING = "provisioning",
  UNCLAIMED = "unclaimed",
  ONLINE = "online",
  OFFLINE = "offline",
  DEGRADED = "degraded",
  ERROR = "error"
}

export type DeviceAdapterType = "raspberry-pi" | "docker" | "simulator";

export interface BootstrapRequest {
  deviceSerial: string;
  firmwareVersion: string;
  adapterType: DeviceAdapterType;
}

export interface BootstrapResponse {
  deviceId: string;
  bootstrapToken: string;
  heartbeatIntervalSeconds: number;
  status: DeviceStatus;
}

export interface ClaimRequest {
  deviceId: string;
  claimCode: string;
  ownerUserId: string;
  siteId: string;
}

export interface ClaimResponse {
  claimed: boolean;
  claimCode: string;
  claimedAt: string;
  status: DeviceStatus;
}

export interface HeartbeatRequest {
  deviceId: string;
  status: DeviceStatus;
  firmwareVersion: string;
  ipAddress?: string;
  meta?: Record<string, string | number | boolean>;
}

export interface HeartbeatResponse {
  accepted: boolean;
  serverTime: string;
  status: DeviceStatus;
}