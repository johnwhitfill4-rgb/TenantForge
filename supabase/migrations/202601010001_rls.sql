-- Enable row-level security and tenant isolation by organization_id.
alter table "Organization" enable row level security;
alter table "Application" enable row level security;
alter table "Lease" enable row level security;
alter table "AuditLog" enable row level security;

create policy organization_isolation_application on "Application"
for all using (organization_id::text = auth.jwt()->>'org_id');

create policy organization_isolation_lease on "Lease"
for all using (organization_id::text = auth.jwt()->>'org_id');

create policy organization_isolation_audit on "AuditLog"
for all using (organization_id::text = auth.jwt()->>'org_id');
