# Shaik Aliya - Portfolio

React + Vite portfolio with custom CSS and Lucide icons.

## Run locally
Needs Node.js 20 or newer (https://nodejs.org).

    npm install
    npm run dev

Open the address shown (usually http://localhost:5173).
`npm run build` creates the production site in `dist/`; `npm run preview` serves it.

## Edit your content
Everything is in `src/data/portfolio.js`.

## Add your photo
1. Save a square photo (about 800x800) as `public/profile.jpg`.
2. In `src/data/portfolio.js` set `photo: 'profile.jpg'`.

## Resume
`public/resume.pdf` is already your resume. Replace that file to update it.
Note: it contains your phone number and anyone visiting the site can download it.

## Contact form
By default it opens the visitor's email app. To receive messages directly,
create a form at https://formspree.io and paste its URL into `formEndpoint`.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. At https://vercel.com choose Add New > Project and import the repository.
3. Keep the Vite preset (build `npm run build`, output `dist`) and click Deploy.

## Deploy on GitHub Pages
1. Create an empty repository named `portfolio` on GitHub.
2. In this folder run:

        git init
        git add .
        git commit -m "Add portfolio"
        git branch -M main
        git remote add origin https://github.com/Aliya77582/portfolio.git
        git push -u origin main

3. In the repository: Settings > Pages > Source: **GitHub Actions**.
4. Open the Actions tab and run "Deploy to GitHub Pages" (or re-run it if the first push failed).
5. The site appears at https://aliya77582.github.io/portfolio/

`.github` is a hidden folder. If you upload through the browser instead of git, make sure it is included.
