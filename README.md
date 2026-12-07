# Lumen

A small React frontend used as the demonstration target for the AIDLC manager. It is a separate project from the AIDLC agent system.

The page has a header, navigation, a hero, three feature cards, an about section, and a footer. The first agent task should change only the hero heading and the hero button.

## Run locally

```powershell
cd c:\Users\Pravallika\Documents\aidlc-demo-website
npm install
npm run dev
```

Open the URL Vite prints, usually `http://127.0.0.1:5173`.

```powershell
npm test
npm run build
```

`npm test` checks that the hero, header, and footer markers are still in `src/App.jsx`. `npm run build` writes the static site to `dist/`.

## GitHub

Create an empty repository in your GitHub account, then from this folder:

```powershell
git init
git add .
git commit -m "Add the Lumen demonstration frontend"
git branch -M main
git remote add origin https://github.com/<your-account>/<your-repo>.git
git push -u origin main
```

Put that repository URL in the AIDLC `.env` value `DEFAULT_REPOSITORY_URL`. Do not copy this website into the AIDLC project.
