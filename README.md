# Chenhui Pan — Academic Homepage

A static, responsive academic site. Open `index.html` after extracting the ZIP, or deploy the files at the root of a GitHub Pages repository. No website framework is required.

## Publication covers

All 16 publication entries have individual, paper-specific previews. Fifteen robotics papers are associated with verified original paper figures or official project images (`figure-sources.csv` and `figure-sources.json`). Four matching figures are bundled locally from the supplied job talk (TNT, NeSAM, CAR, TAL). Three other entries have locally available, same-project fallback images (Verti-WM, Verti-Bench and Verti-Wheelers). Other entries use a clearly marked editorial text cover until their own verified figure loads from the original source. The ISTDM 2023 abstract has a text-only bibliographic cover because an original figure could not be obtained.

**Internet access is required for externally hosted figures and the campus map.** The environment used to prepare this version could inspect the original figures but could not download those image files. To make all available original figures local, run the optional script below on a computer with Internet access, before deploying:

```sh
python3 cache_figures.py
```

This script attempts each original source URL, checks that the returned file has an image signature, stores it in `assets/covers/`, and changes the corresponding image elements in `index.html` to use local assets. Existing fallbacks remain for unsuccessful downloads. Review the source and attribution list before publication.

## GitHub Pages

1. Create a repository named `YOUR-GITHUB-USERNAME.github.io`.
2. Upload the contents of this folder, including `.nojekyll`, `index.html`, `styles.css`, `script.js`, and `assets/`.
3. In Settings → Pages, choose Deploy from a branch, then `main` and `/ (root)`.
4. The published site will be available at `https://YOUR-GITHUB-USERNAME.github.io/` once GitHub completes deployment.

## Maintenance

- Replace `assets/profile.jpg` with a professional portrait when available.
- Update publication status, author lists and news in `index.html`; the embedded JSON block powers the site search and citation dialog.
- The five selected project cards are first- or co-first-authored robotics work (TNT, NeSAM, Verti-WM, CAR, and the ICRA 2024 Verti-Wheelers paper). The separate 2023 conference abstract remains in Publications.
- The map shows the public GMU Fairfax campus, not a private residential address.
- The public CV omits personal phone number and residential mailing location.
- Figure sources are listed in `figure-sources.csv` (publication/paper and original image URL); no picture from a different paper is used as a substitute.
