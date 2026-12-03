# Tasks

- [x] App download banner restyled to match the MOVIE MAX TV banner (blue + curved circle), 15s timeout kept.

- [x] Explain where to obtain a Firebase export, including any billing requirement.

- [ ] Recover movie records manually (blocked: Firebase returns 429; ZIP has no data export and original-site caches contain no uploaded movies).
- [x] Build Movie max 2.6.0 Windows installer; browser download verified with exact filename and matching bytes.

- [ ] Copy Firebase movies and episodes, then enable verified database cutover (blocked by Firebase read quota).
- [x] Configure editable database defaults and preserve Firebase login.
- [x] Add private desktop subscription/role fallback; unit tests pass and unsigned requests are rejected.
- [ ] Verify signed-in copy and desktop paid-access flow with real records (blocked by Firebase read quota and unavailable Firebase user session).
- [x] Upload installer to public R2, keep project asset copy, provide downloadable setup and update all Windows download buttons.
- [ ] Activate new account checks on the desktop's active website (blocked: luofilm.site still returns 404 for the new endpoint; updated website must be deployed there).

- [x] Create home-page-only dark floating App Download banner (`AppDownloadBanner`, 5s timeout, website only, opens `/app`)
- [x] Include all people from the 6 uploaded MTN banners cleanly (dark theme, zero blur, no MTN logos) in the home App Download banner
- [x] Highlight "Up to 4K HD" quality for desktop on the banner (and verify `/app` desktop copy matches)
- [x] Verify desktop & phone views of the home banner via Playwright screenshots, verify 5s auto-timeout and `/app` link, and commit
## Uganda Relworx / Railway
- [x] Route Uganda mobile money to Relworx and preserve other-country pawaPay.
- [x] Deliver single-file secure Railway backend covering all documented Relworx services with setup guide.
- [x] Connect dashboard live Relworx transactions, Uganda withdrawals, and product tools.
- [x] Restyle Whop checkout surround with site branding, preserving hosted card fields.
- [x] Test routing, amount limits and backend security; public payment page checked on desktop/mobile.
- [ ] Verify signed-in dashboard and Whop window (blocked: Firebase user session and live checkout session unavailable).
- [ ] Connect and verify real payments (blocked: deployed Railway URL and configured credentials required).
