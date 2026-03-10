create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists sites (
  id uuid primary key default gen_random_uuid(),
  owner_profile_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists devices (
  id uuid primary key default gen_random_uuid(),
  device_serial text not null unique,
  site_id uuid references sites(id) on delete set null,
  status text not null default 'unclaimed',
  adapter_type text not null,
  firmware_version text,
  claimed_at timestamptz,
  last_heartbeat_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists device_claims (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references devices(id) on delete cascade,
  profile_id uuid not null references profiles(id) on delete cascade,
  site_id uuid not null references sites(id) on delete cascade,
  claim_code text not null,
  claimed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique(device_id, claim_code)
);

create table if not exists device_heartbeats (
  id bigserial primary key,
  device_id uuid not null references devices(id) on delete cascade,
  status text not null,
  firmware_version text,
  ip_address inet,
  payload jsonb,
  received_at timestamptz not null default now()
);

create index if not exists idx_devices_status on devices(status);
create index if not exists idx_device_heartbeats_device_id_received_at
  on device_heartbeats(device_id, received_at desc);