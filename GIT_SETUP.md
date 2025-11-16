# Git Repository Setup Guide

Follow these steps to connect your IRCTC API project to a remote repository (GitHub/GitLab).

## Step 1: Verify Git is Initialized ✅

Git is already initialized in your project. You can verify by running:
```bash
git status
```

## Step 2: Stage All Files

Add all project files to the staging area:
```bash
git add .
```

This will add all files except those listed in `.gitignore` (like `node_modules/` and `.env`).

## Step 3: Create Initial Commit

Create your first commit:
```bash
git commit -m "Initial commit: IRCTC API project"
```

## Step 4: Create Remote Repository

### Option A: GitHub
1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: `irctc-api` (or your preferred name)
4. Description: "IRCTC-like train booking API"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

### Option B: GitLab
1. Go to [GitLab.com](https://gitlab.com) and sign in
2. Click **"New project"** → **"Create blank project"**
3. Project name: `irctc-api`
4. Choose visibility level
5. **DO NOT** initialize with README
6. Click **"Create project"**

## Step 5: Connect to Remote Repository

After creating the repository, you'll see instructions. Use these commands:

### For GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/irctc-api.git
```

### For GitLab:
```bash
git remote add origin https://gitlab.com/YOUR_USERNAME/irctc-api.git
```

**Replace `YOUR_USERNAME` with your actual GitHub/GitLab username.**

## Step 6: Verify Remote Connection

Check that the remote was added:
```bash
git remote -v
```

You should see your repository URL listed.

## Step 7: Push to Remote Repository

Push your code to the remote repository:
```bash
git branch -M main
git push -u origin main
```

**Note:** If your default branch is `master` instead of `main`, use:
```bash
git push -u origin master
```

## Step 8: Verify on GitHub/GitLab

Refresh your repository page on GitHub/GitLab. You should see all your files!

---

## Quick Command Summary

```bash
# 1. Stage files
git add .

# 2. Create commit
git commit -m "Initial commit: IRCTC API project"

# 3. Add remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/irctc-api.git

# 4. Push to remote
git branch -M main
git push -u origin main
```

## Troubleshooting

### If you get "remote origin already exists":
```bash
git remote remove origin
git remote add origin YOUR_REPO_URL
```

### If you get authentication errors:
- For HTTPS: Use a Personal Access Token instead of password
- For SSH: Set up SSH keys in your GitHub/GitLab account

### If you need to change remote URL:
```bash
git remote set-url origin NEW_REPO_URL
```

---

## Future Commits

After the initial setup, use these commands for future changes:

```bash
# Check status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to remote
git push
```

