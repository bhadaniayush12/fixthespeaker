# Batch F Audit Report: Remove English Template Device Pages

**Branch**: `batch-f` (branched from `batch-e`)
**Date**: 2026-11-03
**Author**: Dev

## 1. Summary of Changes

- **Pages built before Batch F**: 552
- **Pages built after Batch F**: 448
- **English template device pages removed**: 104
- **English device pages retained**: 54 (18 sitemap / indexable pages + 36 pages with GSC impressions > 0)
- **Sitemap URL count**: 56 (100% identical to Batch D and Batch E, 0 noindexed URLs)
- **Internal links to removed URLs**: 0 (all device directories, dropdowns, related cards, and navigation links cleaned)
- **Redirects added**: 104 permanent 301 redirects appended to `public/_redirects` to the closest English device hubs; 0 redirected to a homepage
- **Visible counts updated**: Updated "158 devices" / "150+ models" counts to the real count of 54 remaining models across English templates and directories

## 2. Policy & Compliance Verification

- `npm run build`: Passed with 0 errors (448 pages built in ~1s).
- `scripts/check-sitemap.mjs`: Passed with 56 URLs, none noindexed.
- `npm test` (`scripts/test-compliance.mjs`): Passed with 0 errors (all checks pass).
- Kept pages retain unchanged canonical, hreflang, indexing, and meta tags.
- 30 randomly sampled removed English URLs were verified to return 301 redirects to their mapped English device hubs.

## 3. Redirect Mapping Strategy

Per the specification:
- **iPhone / iPad / MacBook** → `/fix-iphone-speaker`
- **Samsung phones, Galaxy Buds, Galaxy Watch** → `/eject-water-samsung-galaxy`
- **AirPods** → `/clean-airpods-speaker`
- **Apple Watch** → `/fix-apple-watch-speaker`
- **Pixel Buds** → `/clean-pixel-buds-pro-2-speaker`
- **All other Android devices and wearables** → `/fix-android-speaker`
- **Homepage redirects**: 0 (none redirect to a homepage)

## 4. Complete List of Removed English Device Pages and 301 Targets (104 URLs)

| Removed English URL | 301 Target URL |
| :--- | :--- |
| `/clean-airpods-2-speaker` | `/clean-airpods-speaker` |
| `/clean-airpods-3-speaker` | `/clean-airpods-speaker` |
| `/clean-airpods-4-speaker` | `/clean-airpods-speaker` |
| `/clean-airpods-max-speaker` | `/clean-airpods-speaker` |
| `/clean-airpods-pro-speaker` | `/clean-airpods-speaker` |
| `/clean-galaxy-buds-2-pro-speaker` | `/eject-water-samsung-galaxy` |
| `/clean-galaxy-buds-3-pro-speaker` | `/eject-water-samsung-galaxy` |
| `/clean-galaxy-buds-fe-speaker` | `/eject-water-samsung-galaxy` |
| `/clean-oneplus-buds-pro-3-speaker` | `/fix-android-speaker` |
| `/clean-pixel-buds-pro-speaker` | `/clean-pixel-buds-pro-2-speaker` |
| `/eject-water-apple-watch-se` | `/fix-apple-watch-speaker` |
| `/eject-water-apple-watch-series-6` | `/fix-apple-watch-speaker` |
| `/eject-water-apple-watch-series-9` | `/fix-apple-watch-speaker` |
| `/eject-water-galaxy-watch-7` | `/eject-water-samsung-galaxy` |
| `/eject-water-galaxy-watch-ultra` | `/eject-water-samsung-galaxy` |
| `/eject-water-pixel-watch-2` | `/fix-android-speaker` |
| `/eject-water-samsung-galaxy-s20` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s21-ultra` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s22` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s22-plus` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s23` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s23-fe` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s23-plus` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s23-ultra` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s24` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s24-fe` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s24-plus` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s25-plus` | `/eject-water-samsung-galaxy` |
| `/eject-water-samsung-galaxy-s25-ultra` | `/eject-water-samsung-galaxy` |
| `/fix-ipad-air-speaker` | `/fix-iphone-speaker` |
| `/fix-ipad-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-11-pro-max-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-11-pro-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-11-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-12-mini-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-12-pro-max-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-13-mini-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-13-pro-max-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-13-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-14-plus-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-14-pro-max-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-14-pro-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-14-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-15-plus-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-15-pro-max-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-16-plus-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-16-pro-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-16-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-17-air-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-17-pro-max-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-17-pro-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-17-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-xr-speaker` | `/fix-iphone-speaker` |
| `/fix-iphone-xs-speaker` | `/fix-iphone-speaker` |
| `/fix-macbook-air-speaker` | `/fix-iphone-speaker` |
| `/fix-motorola-edge-50-fusion-speaker` | `/fix-android-speaker` |
| `/fix-motorola-edge-50-pro-speaker` | `/fix-android-speaker` |
| `/fix-oneplus-10-pro-speaker` | `/fix-android-speaker` |
| `/fix-oneplus-12-speaker` | `/fix-android-speaker` |
| `/fix-oneplus-12r-speaker` | `/fix-android-speaker` |
| `/fix-oneplus-13-speaker` | `/fix-android-speaker` |
| `/fix-oneplus-nord-4-speaker` | `/fix-android-speaker` |
| `/fix-oneplus-nord-ce-4-speaker` | `/fix-android-speaker` |
| `/fix-oppo-find-x7-ultra-speaker` | `/fix-android-speaker` |
| `/fix-oppo-reno-11-pro-speaker` | `/fix-android-speaker` |
| `/fix-pixel-6-speaker` | `/fix-android-speaker` |
| `/fix-pixel-6a-speaker` | `/fix-android-speaker` |
| `/fix-pixel-8-speaker` | `/fix-android-speaker` |
| `/fix-pixel-8a-speaker` | `/fix-android-speaker` |
| `/fix-pixel-9-pro-fold-speaker` | `/fix-android-speaker` |
| `/fix-pixel-9-pro-speaker` | `/fix-android-speaker` |
| `/fix-pixel-9-pro-xl-speaker` | `/fix-android-speaker` |
| `/fix-pixel-9-speaker` | `/fix-android-speaker` |
| `/fix-poco-f6-pro-speaker` | `/fix-android-speaker` |
| `/fix-poco-f6-speaker` | `/fix-android-speaker` |
| `/fix-poco-m6-pro-speaker` | `/fix-android-speaker` |
| `/fix-poco-x6-pro-speaker` | `/fix-android-speaker` |
| `/fix-poco-x6-speaker` | `/fix-android-speaker` |
| `/fix-realme-12-pro-speaker` | `/fix-android-speaker` |
| `/fix-realme-gt-6-speaker` | `/fix-android-speaker` |
| `/fix-redmi-note-12-pro-speaker` | `/fix-android-speaker` |
| `/fix-redmi-note-12-speaker` | `/fix-android-speaker` |
| `/fix-redmi-note-13-pro-plus-speaker` | `/fix-android-speaker` |
| `/fix-redmi-note-13-pro-speaker` | `/fix-android-speaker` |
| `/fix-samsung-galaxy-a14-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-a15-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-a34-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-a35-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-a54-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-a55-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-m34-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-m54-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-z-flip-4-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-z-flip-5-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-z-flip-6-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-samsung-galaxy-z-fold-4-speaker` | `/eject-water-samsung-galaxy` |
| `/fix-vivo-v30-pro-speaker` | `/fix-android-speaker` |
| `/fix-vivo-v30-speaker` | `/fix-android-speaker` |
| `/fix-vivo-x100-ultra-speaker` | `/fix-android-speaker` |
| `/fix-vivo-y200-speaker` | `/fix-android-speaker` |
| `/fix-xiaomi-12-pro-speaker` | `/fix-android-speaker` |
| `/fix-xiaomi-13-pro-speaker` | `/fix-android-speaker` |
| `/fix-xiaomi-13t-pro-speaker` | `/fix-android-speaker` |
| `/fix-xiaomi-14-ultra-speaker` | `/fix-android-speaker` |
