# tajuddin-cv

Hybrid CV site for **Tajuddin Syed** — PDF-accurate + animations + dark-mode + share popup.

## Files
- `index.html` — main page
- `style.css` — styles
- `script.js` — JS logic (photo upload, PDF/DOCX export, share)
- `assets/default-profile.svg` — placeholder profile image

## Deploy to GitHub Pages
1. Create a repo on GitHub named `tajuddin-cv`.
2. Add these files and commit to `main`.
3. Push to GitHub.
4. In repository Settings → Pages → Source choose `main` branch → `/ (root)`.
5. Save. After a minute your site will be live at:
   `https://tajceng.github.io/tajuddin-cv/`

## Notes
- PDF export uses `html2pdf.js` (client-side). For perfect printed fidelity you can also use server-side rendering (Puppeteer).
- DOCX export uses `html-docx.js` — keep layouts simple for the best DOCX export.
- Replace `assets/default-profile.svg` with your own image to show on the page.
