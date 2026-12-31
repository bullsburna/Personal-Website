# Brian Jett · Portfolio

A React and Vite site for my work in financial analytics, software projects and life in Chicago. The homepage includes an interactive example from [Retirement Lab](https://retirement-lab.streamlit.app/).

## Development

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run lint`, `npm run build` and `npm run preview` before publishing. Serve the contents of dist at the domain root. Keep the source directory private on the web server. The build excludes the legacy résumé PDF from dist. Git history and the original public folder still contain the file.

## Updates

- Change job descriptions and education once in src/pages/Home.jsx. The portfolio and printable #resume view share them.
- Edit src/components/ProjectsSection.jsx to feature a launch. Keep prototypes labeled until a working demo is available.
- Update travel images in AboutSection and books and podcasts in CurrentlyConsumingSection. Filenames are case-sensitive.

## Reproducing the chart

The slider reads saved results, without a network request. In [Retirement Simulator](https://github.com/bullsburna/Retirement-Simulator) use Advanced mode defaults from PR 4 with bundled CPI, ages 30 to 65, $30,000 total opening assets, $80,000 salary, 70% SP500 and 30% UST10 in each account, 1,000 paths, three-year blocks and seed 42. Export annual results under Brokerage first. Save the rounded p5, p50 and p95 columns for end-of-year ages 30 through 64 as arrays of dollars in src/projection.json. The slider labels the following birthday. These are illustrative real balances.

## Review

Test the mobile menu and Escape, keyboard navigation, age slider endpoints, model notes, external links, galleries, email and résumé print preview. Check desktop and narrow screens including 320 px. CI runs lint, build and file checks.
