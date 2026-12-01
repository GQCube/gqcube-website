# GQCube website

The public website for GQCube, a company that creates, develops, owns, improves, and grows products that solve real problems. The first product is Cube Streaks.

## Pages

- `/` introduces GQCube and features Cube Streaks.
- `/cube-streaks/` is the public Coming Soon page. It uses two independent gradients and respects the visitor’s reduced-motion preference.
- Hostinger reads `.htaccess` to redirect the legacy `/products/` address to `/cube-streaks/`.

## Preview and review

The site uses static HTML and CSS with local assets and fonts. A build step is unnecessary. Serve the repository root over HTTP, for example with `python -m http.server 8080`, and open `http://localhost:8080/`. Use Apache or LiteSpeed to test the actual redirect rule. A simple local file server can preview the two content pages.

Before merging, open each page directly at desktop and phone widths. Check the homepage links, the approach disclosures, keyboard focus, both teaser gradients, and reduced-motion mode. Keep the teaser text at **Coming Soon!** until the product launch content is ready. Font licenses are in `assets/fonts/`.

## Publishing

Review changes in a pull request before merging to `main`. Hostinger automatically deploys `GQCube/gqcube-website` from `main` to `public_html` for `gqcube.com`.

After merging, open **Websites → gqcube.com → Deployments** in hPanel. Confirm the latest deployment completed and its commit matches the merge. Verify `https://gqcube.com/`, `https://www.gqcube.com/`, `https://gqcube.com/cube-streaks/`, and the permanent redirect from `https://gqcube.com/products/`.

To roll back a published website change, revert its commit through a pull request to `main`, then verify the Git deployment and live pages. Use the site backup in hPanel if the first release changes hosting files that were outside the Git repository.
