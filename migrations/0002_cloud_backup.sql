create table if not exists cloud_backup (
  id text primary key,
  created_at timestamptz not null default now(),
  iv text not null,
  salt text not null,
  payload text not null
);
