# Automatic podcast syncing

Upload and publish episodes through your existing Spotify for Creators podcast account as usual. The site reads your existing public RSS feed at https://anchor.fm/s/52ca5e98/podcast/rss. No separate upload to this website is needed.

GitHub checks the feed at minute 17 of every hour (UTC). New or updated published episodes are imported, checked, saved in the repository, and deployed to https://prasannadasari.com/podcasts/. Scheduled runs skip the full build when the catalogue is unchanged. Normal website pushes and the workflow's **Run workflow** button also sync the feed.

The importer preserves episode URLs when dates are corrected, keeps omitted episodes, skips future-dated and blocked feed entries, and imports no local draft recordings. Existing pages are not automatically removed when the host removes an episode; remove those explicitly from the site when desired. Audio and artwork remain on the podcast host. Descriptions are converted to inert text. Failed feed downloads or validation stop publication, leaving the existing live site available.

The deployment workflow uses GitHub's temporary repository token to save only podcast content and the public catalogue fingerprint after all content/build checks pass. Checkout does not persist credentials. Concurrent changes to the branch cause the push to fail safely and prevent a stale deployment. No personal access token or new account is required.

Feed checks are scheduled, not instantaneous: GitHub may delay scheduled runs. GitHub can disable scheduled workflows in a public repository after 60 days with no repository activity. If this happens, enable the deployment workflow again in the repository's Actions tab. New sync commits count as repository activity.

Local checks (Python 3.12+ and existing Node tooling):

```sh
python scripts/test_sync_podcasts.py
python scripts/sync-podcasts.py
npm run test:publication-safety
npm run validate:content
npm run build
npm run verify:dist
```

`public/podcasts/feed-state.json` contains the public feed URL, imported episode count, and catalogue digest. It contains no credentials or owner contact information.
