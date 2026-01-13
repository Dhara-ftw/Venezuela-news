# Steps to Deploy Website to GitHub Pages

## 1. Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `venezuela-news`
3. Public repository
4. Don't initialize with README
5. Click "Create repository"

## 2. Initialize Git in Website Folder

```bash
cd website
git init
git add -A
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/venezuela-news.git
git push -u origin main
```

**Replace `YOUR-USERNAME` with your GitHub username!**

## 3. Enable GitHub Pages

1. Go to repository Settings
2. Click "Pages" in sidebar
3. Source: **Deploy from a branch**
4. Branch: **main** / **(root)**
5. Click "Save"

## 4. Wait 2-3 Minutes

GitHub will deploy your site automatically.

## 5. Get Your URL

Your site will be live at:
```
https://YOUR-USERNAME.github.io/venezuela-news/
```

## 6. Update base_url in Code

Edit `execution/website_generator.py`:

```python
def __init__(self, base_url="https://YOUR-USERNAME.github.io/venezuela-news"):
```

Replace `YOUR-USERNAME` with your actual GitHub username.

## 7. Test Your Website

Visit the URL and you should see your news site!

## Auto-Deployment

Once set up, every time you run:
```python
generator.deploy()
```

It will automatically:
1. `git add` all changes
2. `git commit` 
3. `git push`
4. GitHub auto-deploys in ~1 minute

---

## Custom Domain (Optional)

If you want `tusitio.com` instead of `github.io`:

1. Buy domain (Namecheap, GoDaddy, etc.)
2. Add file `website/CNAME` with:
   ```
   tusitio.com
   ```
3. In your DNS settings, add CNAME record:
   ```
   CNAME @ YOUR-USERNAME.github.io
   ```
4. Push to GitHub
5. Wait for DNS propagation (up to 24 hours)

---

**That's it! Your news website is live!** 🎉
