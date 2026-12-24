# Md Sultan Shahriar — Resume Website

A responsive, bilingual (English/Finnish) professional profile built with plain HTML, CSS and JavaScript. No framework, paid service, build step or database is required. It is designed for free GitHub Pages hosting.

## Files

- `index.html` — all website content and page structure
- `style.css` — layout, colours, responsive design and print styling
- `script.js` — language switcher, mobile navigation and current year
- `assets/profile-photo.webp` — profile photo
- `assets/Md-Sultan-Shahriar-CV-English.pdf` — English CV
- `assets/Md-Sultan-Shahriar-CV-Finnish.pdf` — Finnish CV
- `assets/Md-Sultan-Shahriar-CV-Bilingual.pdf` — bilingual CV
- `assets/favicon.svg` — browser tab icon

## Publish on GitHub Pages (free)

1. Download and extract this ZIP file on your computer.
2. Open the extracted `shahriar_resume_website` folder.
3. Open your GitHub repository: `https://github.com/shahriarshibly/shahriarshibly.github.io`.
4. Choose **Add file → Upload files**.
5. Upload the *contents* of `shahriar_resume_website` (the `index.html`, `style.css`, `script.js`, `README.md` and `assets` folder). Do not upload the outer ZIP as the website itself.
6. Commit the changes to the repository's `main` branch.
7. In **Settings → Pages**, confirm that GitHub Pages deploys from the `main` branch and `/ (root)`.
8. Wait for deployment, then open `https://shahriarshibly.github.io/` and hard-refresh the browser.

If the repository already contains these files, upload the replacements and allow GitHub to overwrite the old versions. Keep the `assets` folder structure intact; the CV and photo paths depend on it.

## Edit the website

- Change page text in `index.html`.
- For bilingual text, update both `data-en="..."` and `data-fi="..."` attributes.
- Change colours, spacing and typography in `style.css` (the main palette is defined under `:root`).
- Change language-switching or mobile-menu behaviour in `script.js`.
- Replace a CV by uploading a new PDF with the same filename into `assets`, or update the relevant links in `index.html` and `script.js`.
- Replace the portrait by putting a new image at `assets/profile-photo.webp` (or change the image path in `index.html`).

## Notes

- The site does not display a home address.
- The website is static and does not collect visitor data or use tracking scripts.
- Google Fonts are an optional external font service; the page falls back to system fonts if they are unavailable.
- Review the published CV PDFs and all contact links after uploading.
