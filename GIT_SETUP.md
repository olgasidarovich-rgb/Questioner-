# Git Setup Instructions

## Step 1: Install Git

Download and install Git from: https://git-scm.com/download/win

After installation, restart your terminal/PowerShell.

## Step 2: Push to GitHub

Once Git is installed, run these commands in your terminal from the project directory:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: React survey modal application"

# Add remote repository
git remote add origin https://github.com/olgasidarovich-rgb/Questioner-.git

# Push to GitHub (you'll be prompted for credentials)
git push -u origin main
```

**Note:** If the default branch is `master` instead of `main`, use:
```bash
git push -u origin master
```

## Alternative: Using GitHub Desktop

You can also use GitHub Desktop (https://desktop.github.com/) which provides a GUI for Git operations.

