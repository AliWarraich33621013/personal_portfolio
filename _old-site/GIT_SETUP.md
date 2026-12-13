# Git Setup and Push Instructions

## Step 1: Install Git (if not already installed)

1. Download Git from: https://git-scm.com/download/win
2. Install it with default settings
3. Restart your terminal/PowerShell after installation

## Step 2: Configure Git (First time only)

```bash
git config --global user.name "Ali Haider"
git config --global user.email "aliwarraich74711@gmail.com"
```

## Step 3: Initialize and Push to GitHub

Run these commands in your terminal from the Portfolio directory:

```bash
cd "C:\Users\ALI WARRIACH\Desktop\Portfolio"

# Initialize git repository
git init

# Add remote repository
git remote add origin https://github.com/AliWarraich33621013/personal_portfolio.git

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Professional portfolio website with green minimalist theme"

# Push to GitHub (you'll be prompted for credentials)
git branch -M main
git push -u origin main
```

## Alternative: Using GitHub Desktop

1. Download GitHub Desktop from: https://desktop.github.com/
2. Sign in with your GitHub account
3. Click "File" > "Add Local Repository"
4. Select the Portfolio folder
5. Click "Publish repository" and choose the repository name: `personal_portfolio`

## Note

If you encounter authentication issues, you may need to:
- Use a Personal Access Token instead of password
- Or use GitHub Desktop which handles authentication automatically
