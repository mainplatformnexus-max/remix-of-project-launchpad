CREATE POLICY server_only_subscriptions ON public.firebase_subscriptions FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY server_only_roles ON public.firebase_user_roles FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY server_only_migration_status ON public.database_migrations FOR ALL TO service_role USING (true) WITH CHECK (true);