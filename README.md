# Muthuvel K — Portfolio

Single-page developer portfolio (blueprint / technical-drawing theme).

## Files
- `index.html` — structure/content
- `style.css` — styling
- `script.js` — scroll-reveal animation + footer year

## Run locally in VS Code
1. Open this folder in VS Code: `File → Open Folder`
2. Install the **Live Server** extension (search in Extensions panel)
3. Right-click `index.html` → **Open with Live Server**

## Publish it live (GitHub Pages — free, public URL)
See the step-by-step guide from Claude, or:
1. Create a new **public** repo on github.com (e.g. `portfolio`)
2. In VS Code terminal, inside this folder:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
3. On GitHub: repo → Settings → Pages → Source: **main branch, / (root)** → Save
4. Your site goes live at:
   `https://YOUR_USERNAME.github.io/portfolio/`
   (takes 1–2 minutes to activate)

## Updating the live site later
Whenever you edit files, just run:
```
git add .
git commit -m "update"
git push
```
GitHub Pages redeploys automatically within a minute.
