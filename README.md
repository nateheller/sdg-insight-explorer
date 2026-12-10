# SDG Insight Explorer

[Open the live Explorer](https://nateheller.github.io/sdg-insight-explorer/)

An interactive SDG 7 electricity-access prototype by Nate Heller, developed during an International Sibling Society data analytics internship at Bellevue College.

Explore observed electricity access from 2015–2024, change over time, recent pace relative to a 2030 benchmark, and urban–rural access differences. The interface presents validated results rather than recalculating comparison analytics. Results are descriptive, not forecasts, rankings, or causal findings.

## Data and methodology

Source: United Nations Statistics Division, Global SDG Indicators Database / UNSD SDG API. Indicator 7.1.1, series `EG_ACS_ELEC`. Data snapshot used in the October 2026 prototype. Source website: https://unstats.un.org/sdgs/.

The repository contains the HTML, CSS, JavaScript, JSON presentation contracts and validation scripts from prototype v0.6.4. It does not include the full upstream ingestion and analytical generation pipeline. Publishing the prototype does not refresh its data to the current date.

## Run locally

Use Python 3 and a current browser:

```sh
python build_pages.py
python -m http.server 8000 --directory dist
```

Open http://localhost:8000/. Opening index.html directly cannot fetch the data contracts.

## GitHub Pages

The Pages workflow validates the contracts and JavaScript, builds `dist`, then deploys it. Repository Settings > Pages uses GitHub Actions as its source. All asset URLs are relative, including under `/sdg-insight-explorer/`.

The original 83.9 MB comparison contract is losslessly packaged as a 2.1 MB gzip file. The browser decompresses the stored JSON using its built-in DecompressionStream API. No analytical values are changed and all 62,750 ordered comparisons remain available. Current Edge, Chrome, Firefox and Safari support this format. The uncompressed file stays outside version control; `build_pages.py` can regenerate the package if the original is present.

## Validation

```sh
python validate_v0_6.py
python validate_comparison_analytics.py
node --check app.js
```

## Prototype development notes

### v0.6.1: Equity Comparison + Contextual Help

Built from the approved v0.5.5 Percentage Point Fix checkpoint.

## New in v0.6.1

- Replaces the 2015/2024 equity toggle with simultaneous paired horizontal bars for Overall, Urban, and Rural access. Both endpoints remain visible at the same time on a shared 0–100% scale.
- Moves the Progress toward 2030 section helper sentence into an accessible information tooltip beside the title. It appears on hover and keyboard focus without adding a permanent box or floating paragraph.

## Carried forward from v0.6

Adds **04 · Is access shared?**, driven by the promoted SDG 7 Equity & Access Explorer Contract v0.2. The section asks whether the overall electricity-access figure tells the whole story about urban and rural access.

- Explore 251 source-backed geographies / areas alphabetically, not as a ranking.
- Compare 2015 and 2024 Overall, Urban, and Rural source observations together.
- Show the urban-rural difference in percentage points and its 2015→2024 direction.
- Show the underlying rural and urban changes so a narrowing difference is not automatically interpreted as rural improvement.
- Preserve missing values as unavailable rather than zero.
- Keep the UI descriptive and non-causal.

Existing sections are renumbered to 05 Explore the story and 06 How was this determined?

## Validation

`validate_v0_6.py` and JavaScript syntax checking pass. Most inherited validators also pass; two older validators contain documentation/section-number expectations from earlier Explorer versions and are retained as historical checks rather than current release gates.

## v0.6.2 section-header refinement

Section-level orientation text for sections 02 through 06 now uses the same accessible information-tooltip pattern. Section 01 Global overview is intentionally unchanged because its opening sentence is part of the narrative rather than interface help.

Tooltips are available on pointer hover and keyboard focus. Existing visible analytical explanations, measurement notes, cautions, and methodology remain visible.

## v0.6.3 presentation-readiness QA

No analytical data or classification logic changed.

- Cross-checked the global 2015 and 2024 values between the Explorer and promoted Equity & Access contract.
- Reconfirmed the 2030 discovery counts and the 250 eligible State vs. Progress observations.
- Re-ran the current v0.6 validator and JavaScript syntax check.
- Corrected the footer version so it matches the displayed build.
- Replaced several reader-facing implementation terms in the methodology area with plain-language equivalents while preserving the underlying architecture.
- Changed the opening phrase “pace toward 2030” to “progress toward 2030”; the precise pace units remain defined where they are actually used.
- Section 01’s “92% sounds close…” narrative remains unchanged for presentation review rather than being silently removed.


## v0.6.4 global unit clarity

Added a visible definition directly below the Global overview cards: `pp/yr = percentage points per year`, with an 80% to 81% one-year example. No analytical data or logic changed.
