# 🚀 GitHub Deployment Guide

## Current Status

✅ **Git repository initialized**  
✅ **All files committed**  
✅ **Ready to push to GitHub**

---

## 📋 Option 1: Quick Deployment (Recommended)

### Step 1: Create Repository on GitHub

1. Go to [https://github.com/new](https://github.com/new)
2. Set repository name: `dm4biz-homepage` (or your preferred name)
3. Description: `Dailymotion for Business - Homepage with 3 Creative Directions`
4. Choose: **Public** (for GitHub Pages) or **Private**
5. ❌ **DO NOT** initialize with README (we already have one)
6. Click **Create repository**

### Step 2: Push Your Code

After creating the repository, GitHub will show you commands. Use these:

```bash
cd "/Users/m.mora/Documents/Apps/DM4BIZ - Sonet 4.5"
git remote add origin git@github.com:miqmora/dm4biz-homepage.git
git branch -M main
git push -u origin main
```

**OR use the deployment script:**

```bash
cd "/Users/m.mora/Documents/Apps/DM4BIZ - Sonet 4.5"
./deploy-to-github.sh
```

---

## 📋 Option 2: Manual Step-by-Step

### 1. Create Repository on GitHub

Visit: [https://github.com/new](https://github.com/new)

**Repository Settings:**
- **Owner:** miqmora
- **Repository name:** dm4biz-homepage
- **Description:** Dailymotion for Business - Homepage with 3 Creative Directions
- **Visibility:** Public (recommended for GitHub Pages)
- **Initialize:** Leave all checkboxes UNCHECKED

Click **Create repository**

### 2. Copy Your Repository URL

After creation, you'll see a URL like:
- **HTTPS:** `https://github.com/miqmora/dm4biz-homepage.git`
- **SSH:** `git@github.com:miqmora/dm4biz-homepage.git`

### 3. Add Remote and Push

```bash
cd "/Users/m.mora/Documents/Apps/DM4BIZ - Sonet 4.5"

# Add GitHub as remote (use YOUR repository URL)
git remote add origin git@github.com:miqmora/dm4biz-homepage.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Verify Upload

Visit: `https://github.com/miqmora/dm4biz-homepage`

You should see all 12 files:
- index.html
- hero-mockups.html
- wireframes.html
- styles.css
- design-tokens.css
- script.js
- README.md
- QUICKSTART.md
- content-guidelines.md
- performance-optimization.md
- accessibility-audit.md
- .gitignore

---

## 🌐 Enable GitHub Pages (Live Website)

Once your code is on GitHub, you can host it for free with GitHub Pages:

### Steps:

1. Go to your repository: `https://github.com/miqmora/dm4biz-homepage`
2. Click **Settings** (top navigation)
3. Click **Pages** (left sidebar)
4. Under **Source**, select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**
6. Wait 1-2 minutes for deployment

### Your Live Website:

```
https://miqmora.github.io/dm4biz-homepage/
```

**Direct Links:**
- Homepage: `https://miqmora.github.io/dm4biz-homepage/`
- Hero Mockups: `https://miqmora.github.io/dm4biz-homepage/hero-mockups.html`
- Wireframes: `https://miqmora.github.io/dm4biz-homepage/wireframes.html`

---

## 🔐 Authentication Issues?

### If you see "Permission denied" or authentication errors:

#### Using SSH (Recommended):

1. **Check if you have SSH keys:**
   ```bash
   ls -la ~/.ssh/
   ```

2. **If no keys exist, generate one:**
   ```bash
   ssh-keygen -t ed25519 -C "your-email@dailymotion.com"
   ```

3. **Add SSH key to GitHub:**
   ```bash
   # Copy your public key
   cat ~/.ssh/id_ed25519.pub
   ```
   - Go to [https://github.com/settings/keys](https://github.com/settings/keys)
   - Click **New SSH key**
   - Paste your key and save

4. **Test connection:**
   ```bash
   ssh -T git@github.com
   ```

#### Using HTTPS (Alternative):

If SSH doesn't work, use HTTPS:

```bash
git remote remove origin
git remote add origin https://github.com/miqmora/dm4biz-homepage.git
git push -u origin main
```

You'll be prompted for GitHub username and **Personal Access Token** (not password).

**Create a token:**
1. Go to [https://github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token (classic)**
3. Select scope: `repo` (full control of private repositories)
4. Generate and copy the token
5. Use it as your password when pushing

---

## 📊 Repository Structure

Your GitHub repository will contain:

```
dm4biz-homepage/
├── index.html                    # Main homepage
├── hero-mockups.html            # Three hero variations
├── wireframes.html              # Low-fidelity wireframes
├── styles.css                   # Complete stylesheet
├── design-tokens.css            # Design system tokens
├── script.js                    # JavaScript interactions
├── README.md                    # Project documentation
├── QUICKSTART.md               # Quick start guide
├── DEPLOYMENT.md               # This file
├── content-guidelines.md       # Content & tone of voice
├── performance-optimization.md # Performance guide
├── accessibility-audit.md      # Accessibility checklist
├── deploy-to-github.sh        # Deployment script
└── .gitignore                 # Git ignore rules
```

---

## 🎨 Custom Domain (Optional)

To use a custom domain like `dm4biz.dailymotion.com`:

1. **In your repository settings (Pages section):**
   - Add custom domain: `dm4biz.dailymotion.com`

2. **Configure DNS (with your DNS provider):**
   ```
   Type: CNAME
   Name: dm4biz
   Value: miqmora.github.io
   ```

3. **Wait for DNS propagation** (can take up to 24 hours)

4. **Enable HTTPS** (checkbox in GitHub Pages settings)

---

## 🔄 Future Updates

To update your live website after making changes:

```bash
cd "/Users/m.mora/Documents/Apps/DM4BIZ - Sonet 4.5"

# Make your changes to files...

# Stage changes
git add .

# Commit changes
git commit -m "Description of your changes"

# Push to GitHub
git push origin main
```

GitHub Pages will automatically rebuild your site within 1-2 minutes.

---

## 🐛 Troubleshooting

### Push rejected / branch diverged

```bash
git pull origin main --rebase
git push origin main
```

### Need to rename repository?

In GitHub:
1. Go to repository **Settings**
2. Change repository name
3. Update local remote:
   ```bash
   git remote set-url origin git@github.com:miqmora/NEW-NAME.git
   ```

### Want to delete and start over?

```bash
# Remove remote
git remote remove origin

# Follow setup steps again
```

---

## 📧 Support

If you encounter issues:

1. **GitHub Issues:** Create an issue in your repository
2. **GitHub Docs:** [https://docs.github.com/en/pages](https://docs.github.com/en/pages)
3. **Git Help:** `git help <command>`

---

## ✅ Checklist

- [ ] Create repository on GitHub
- [ ] Copy repository URL
- [ ] Add remote: `git remote add origin <URL>`
- [ ] Push code: `git push -u origin main`
- [ ] Verify files appear on GitHub
- [ ] Enable GitHub Pages (Settings → Pages)
- [ ] Wait 1-2 minutes for deployment
- [ ] Visit live site
- [ ] Share URL with stakeholders

---

## 🎉 Success!

Once deployed, you'll have:

✅ **Version-controlled code** on GitHub  
✅ **Live website** via GitHub Pages  
✅ **Shareable URLs** for stakeholder review  
✅ **Automatic deployment** on future updates  

**Next Steps:**
- Share the live URL with your team
- Review the three creative directions
- Gather feedback and iterate
- Check the QUICKSTART.md for role-specific guides

---

**Repository:** [https://github.com/miqmora/dm4biz-homepage](https://github.com/miqmora/dm4biz-homepage)  
**Live Site:** [https://miqmora.github.io/dm4biz-homepage/](https://miqmora.github.io/dm4biz-homepage/)  
**Created:** November 24, 2025  
**Designer:** Miquel Mora [@miqmora](https://github.com/miqmora)

