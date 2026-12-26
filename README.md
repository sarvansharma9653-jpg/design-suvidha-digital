# Design Suvidha Digital

Dedicated digital marketing, ads, GMB local SEO, video ads, and website agency website separated from `designsuvidha.com` (printing & corporate gifting store).

- **Subdomain:** `https://digital.designsuvidha.com/`
- **Parent Store:** `https://designsuvidha.com/`
- **Stack:** Clean static HTML, CSS, and vanilla JavaScript (zero build step required)

## Local Preview
```powershell
python -m http.server 8123
```
Open `http://localhost:8123`.

## Deploy to Vercel + Hostinger DNS
1. Push this folder to a new GitHub repository (e.g., `sarvansharma9653-jpg/design-suvidha-digital`).
2. Import the repo on Vercel (Framework Preset: **Other**, Build Command: blank, Output Directory: `.`).
3. Add **`digital.designsuvidha.com`** under **Project Settings → Domains**.
4. In **Hostinger hPanel → Domains → designsuvidha.com → DNS**, add:
   - **Type:** `CNAME`
   - **Name:** `digital`
   - **Target:** `cname.vercel-dns.com` (or the exact value shown by Vercel)
   - **TTL:** `300`
