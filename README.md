# Earnback

Working prototype of a loan app, gig market and professional network in one. A borrower takes a loan, chooses what data to share, gets matched gigs, and part of each payout repays the loan. Borrower, lender and employer views. Mongolian and English.

This is a plain static site: `index.html`, `style.css`, `app.js`. No build step, no backend. All data is simulated and saved only in the visitor's own browser.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `earnback`).
2. Upload these files to the root of the repository: `index.html`, `style.css`, `app.js`, `favicon.svg`, `.nojekyll`, `README.md`.
   - On the repository page choose **Add file > Upload files**, drag the files in, then **Commit changes**.
3. Open **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/earnback/`.

To try it locally first, run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Notes

- Fonts load from Google Fonts. If the host is blocked, the site falls back to system fonts.
- The loan rate, sample lender portfolio, credential checks and hash-chain ledger are simulated. No real money, blockchain or KYC is involved.
- Use "Reset demo" in the page footer to clear saved demo data.
