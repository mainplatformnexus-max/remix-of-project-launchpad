CREATE TABLE public.desktop_account_snapshots (user_id text PRIMARY KEY, subscriptions jsonb, roles jsonb, checked_at timestamptz NOT NULL DEFAULT now(), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.desktop_account_snapshots TO service_role;
ALTER TABLE public.desktop_account_snapshots ENABLE ROW LEVEL SECURITY;
CREATE POLICY server_only_account_snapshots ON public.desktop_account_snapshots FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE TRIGGER touch_desktop_account_snapshots BEFORE UPDATE ON public.desktop_account_snapshots FOR EACH ROW EXECUTE FUNCTION public.touch_database_record();