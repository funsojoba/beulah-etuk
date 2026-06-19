# Beulah Etuk — Personal Brand Website

Premium personal brand website for Beulah Etuk — Global Health Professional, Pharmacist, Researcher, Health Economist.

**Live at:** https://beulahentuk.com

---

## Pages

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/about` | Long-form biography & expertise |
| `/insights` | Thought leadership / blog |
| `/insights/:slug` | Article detail pages |
| `/research` | Research & publications |
| `/speaking` | Speaking topics & booking |
| `/media` | Press, podcasts, media kit |
| `/contact` | Multi-form contact page |
| `/sitemap.xml` | SEO sitemap |
| `/robots.txt` | Robots file |
| `/api/health` | Health check endpoint |
| `/api/contact` | Contact form POST |
| `/api/newsletter` | Newsletter signup POST |

---

## Local Development

```bash
# 1. Clone & install
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your SMTP credentials

# 3. Start
node server.js

# With auto-reload:
npm install -g nodemon
nodemon server.js
```

Server runs at **http://localhost:3000**

---

## Environment Variables

Copy `.env.example` to `.env` and fill in:

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 3000) |
| `NODE_ENV` | `production` or `development` |
| `SITE_URL` | Full URL, e.g. `https://beulahentuk.com` |
| `SMTP_HOST` | SMTP server (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | SMTP port (usually `587`) |
| `SMTP_USER` | SMTP username / email |
| `SMTP_PASS` | SMTP password or app password |
| `CONTACT_EMAIL` | Where contact forms are sent |

If no SMTP is configured, form submissions are logged to the console.

---

## Deployment

### Render (Recommended — Free tier)

1. Push to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Environment:** `Node`
5. Add environment variables from `.env`
6. Deploy

### Railway

1. Push to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add environment variables
4. Railway auto-detects Node and deploys

### Heroku

```bash
heroku create beulah-etuk
heroku config:set NODE_ENV=production SITE_URL=https://beulah-etuk.herokuapp.com
# Set all other env vars...
git push heroku main
```

### VPS (Ubuntu)

```bash
# Install Node 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone project
git clone <repo> /var/www/beulah-etuk
cd /var/www/beulah-etuk
npm install --production
cp .env.example .env && nano .env

# PM2 process manager
npm install -g pm2
pm2 start server.js --name beulah-etuk
pm2 startup
pm2 save

# Nginx reverse proxy
# proxy_pass http://localhost:3000;
```

---

## Adding Content

### New article

In `views/article.js`, add a new entry to `ARTICLE_CONTENT`:

```js
'your-article-slug': {
  category: 'Global Health',
  title: 'Your Article Title',
  date: 'June 2025',
  readTime: '7 min',
  intro: 'Opening paragraph...',
  body: `<p>Full article HTML...</p>`
}
```

Then add a card in `views/insights.js` `ARTICLES` array with the same slug.

### Email Configuration (Gmail)

1. Enable 2-factor auth on Google account
2. Go to Google Account → Security → App Passwords
3. Generate app password for "Mail"
4. Set `SMTP_USER=yourname@gmail.com` and `SMTP_PASS=the-app-password`

---

## Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Rendering:** Server-side HTML (no framework, no build step)
- **Email:** Nodemailer (SMTP)
- **Security:** Helmet, express-rate-limit, sanitize-html, validator
- **Fonts:** Google Fonts (Playfair Display + Inter)
- **Deployment:** Any Node.js host (Render, Railway, Heroku, VPS)
