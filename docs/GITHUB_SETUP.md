# GitHub Setup Guide

## Local Setup (Skip if using GitHub CLI)

### Option 1: With GitHub CLI (Recommended)

```bash
# If you have GitHub CLI installed and authenticated
gh repo create GeekRemix-Starterkit --public --source=. --remote=origin

# Push initial commit
git push -u origin main
```

### Option 2: Manual GitHub Setup

1. Create a new repository on GitHub
2. Copy the HTTPS or SSH URL
3. In your local repo:

```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/GeekRemix-Starterkit.git

# Set main as default branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## First Time Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/GeekRemix-Starterkit.git
cd GeekRemix-Starterkit

# 2. Install dependencies
npm install

# 3. Verify everything works
npm run type-check
npm run lint

# 4. Start development
npm start
```

## Creating a Feature Branch

```bash
# Create and switch to a new branch
git checkout -b feature/your-feature-name

# Make your changes
# ...

# Commit
git commit -m "feat: Add your feature"

# Push to GitHub
git push origin feature/your-feature-name

# Open a pull request on GitHub
```

## Workflow

```bash
# 1. Create a feature branch
git checkout -b feature/new-component

# 2. Make changes
# (edit files, test locally)

# 3. Commit with conventional commits
git commit -m "feat: Add new component"

# 4. Push
git push origin feature/new-component

# 5. Open a PR on GitHub
# (GitHub will show the option automatically)

# 6. Wait for CI to pass
# (see .github/workflows/ci.yml)

# 7. Request review from maintainers

# 8. After approval, merge on GitHub
```

## Branch Protection (Recommended Settings)

See **GITHUB_POLICIES.md** for recommended protection rules.

## Environment Variables

```bash
# Create .env.local (never commit this)
cp .env.example .env.local

# Edit and fill in your values
# (Keep API keys out of git)
```

## Deploy to Vercel (Optional)

```bash
# Install Vercel CLI
npm install -g vercel

# Link to Vercel
vercel link

# Deploy
vercel

# Visit your deployment URL
```

## Deploy to Expo (Optional)

```bash
# Create Expo account
npm install -g eas-cli
eas auth login

# Configure
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Submit to App Store
eas submit --platform ios
```

## Common Git Commands

```bash
# Check status
git status

# View recent commits
git log --oneline -10

# Create a new branch from main
git checkout -b feature/name
git checkout main && git pull origin main

# Update your branch with latest main
git fetch origin
git rebase origin/main

# Undo last commit (haven't pushed)
git reset --soft HEAD~1

# Discard local changes
git checkout -- .

# Force push (be careful!)
git push origin -f
```

## Cleaning Up

```bash
# Delete local branch
git branch -d feature/name

# Delete remote branch
git push origin --delete feature/name

# Delete all untracked files
git clean -fd
```

## Troubleshooting

### CI/CD Pipeline Fails

1. Check `.github/workflows/ci.yml`
2. Run locally: `npm run type-check && npm run lint`
3. Fix issues and push again

### Merge Conflicts

```bash
# During a rebase or merge
# 1. Fix conflicts in your editor
# 2. Stage fixed files
git add .

# 3. Continue rebase
git rebase --continue

# Or abort if it's too messy
git rebase --abort
```

### Lost Commits

```bash
# View reflog (recent actions)
git reflog

# Recover a commit
git reset --hard <commit-hash>
```

---

See **GITHUB_POLICIES.md** for branch protection and security settings.

**Questions?** Open an issue or discussion on GitHub.
