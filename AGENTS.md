# Project conventions

- Keep donation bank details in one browser-safe data module shared by the donation page and its tests, so transfers always use the same account information.
- Use the standalone `/donate` route to list human stories and `/donate/$person` pages (opened in a new tab) so each person can be linked directly.
- Configure external donation destinations in the browser-safe donation data module and disable options without a verified URL to avoid misdirected payments.