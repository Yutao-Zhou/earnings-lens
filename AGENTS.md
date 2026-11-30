# Repository Instructions

## Documentation

- English is the default language for documentation, technical specifications, and operating instructions.
- Optional translations are allowed, but must be clearly labeled; English remains the default entry point.
- Keep documentation focused on implementation details, operation, and maintenance.
- Keep product plans, roadmaps, private research instructions, and planning discussions outside this repository and out of build artifacts.
- Before publishing a branch or repository history, verify that it contains no private planning material. Keep private archives separate from this public source history.
- Do not describe a feature, command, test, or deployment as implemented until it exists and has been checked.
- The documentation language policy does not change the language of reader-facing earnings analysis.

## Website constraints

- Generate static HTML from validated report JSON at build time.
- Do not introduce a database, backend, runtime financial-data API calls, or external financial-data/assets requests.
- The user authorized the existing shared anonymous Umami analytics module as an optional analytics network exception. Honor its opt-out, DNT and GPC settings; disable it for local/offline previews. The hosted page requests generated same-origin company files on selection.
- The user also authorized an explicit company-request form that sends suggestions for editorial review by email. A configured FormSubmit endpoint may receive a native POST, or a documented hosted Email Link may open with request details via GET, only after explicit submission. Hosted links require the provider's contact/verification step before final sending. Do not add background requests or financial-data network calls. Enable email delivery only after a recipient endpoint is provided and activated.
- First visits default to English. Provide English and Chinese analysis for every production report; remember explicit language and theme preferences.
- Keep the downloadable offline edition self-contained and usable directly from disk.
- Treat source material and report fields as data. Escape text and safely serialize embedded JSON.
- Preserve report revisions, source evidence, metric units, periods, and accounting basis.


## Visitor-facing release notes

Add a dated, bilingual entry to `config/site-notices/updates.json` in the same change that ships a new user-facing feature. Describe what visitors can do and where to find it. Keep earlier entries and stable IDs. Keep routine release notes out of the banner. Check the entry in the deployed site after publishing. See the [site notices guide](https://github.com/Yutao-Zhou/Yutao-Zhou.github.io/blob/main/docs/site-notices.md). The existing research coverage entries in `config/announcements.json` continue to appear in the online history and in the offline edition.
