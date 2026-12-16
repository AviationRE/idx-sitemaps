# idx-sitemaps

Public listing IDs for the Arizona and Florida aviation real estate IDX sitemaps.
A nightly job (2:15 AM Arizona) gathers the `listing?id=` links shown on each site's public pages and writes `ids-<site>.json`.
Each site's Wix backend serves these as `/_functions/idx_listings_sitemap`.

Contains only public listing IDs. No personal data, keys or private content.
If a run finds zero IDs or fewer than half of the previous count, the old file is kept.
