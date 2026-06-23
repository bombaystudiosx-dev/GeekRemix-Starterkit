# GitHub Policies & Protection

This document outlines recommended GitHub settings to protect your repository while keeping it flexible.

## Philosophy

- **Protect the main branch** from accidental merges
- **Require CI/CD checks** to ensure quality
- **Allow owner/admin to bypass** for emergencies
- **Don't block collaboration** with restrictive rules
- **No forced signed commits** (optional)
- **No external service requirements** (all checks are local)

## Recommended Main Branch Protection

Navigate to **Settings → Branches → Add rule** for `main`:

### ✅ Do Enable

- [x] **Require a pull request before merging**
  - Minimum reviewers: 1 (you can review your own)
  - Dismiss stale pull request approvals: No
  - Require review from code owners: No (unless you add CODEOWNERS)
  - Restrict who can dismiss reviews: No

- [x] **Require status checks to pass before merging**
  - Require branches to be up to date: Yes
  - Status checks: `build`, `lint`, `type-check` (from CI)

- [x] **Require code review**
  - Minimum reviewers: 1
  - Require latest commit review: No

- [x] **Allow auto-merge**
  - This lets you auto-merge once checks pass

- [x] **Require conversation resolution before merging**
  - Comments must be resolved before merge

### ❌ Don't Enable (Too Restrictive)

- [ ] **Require signed commits** (developers hate this)
- [ ] **Require deployment to pass before merging** (unnecessary for this repo)
- [ ] **Require code owner review** (unless you have CODEOWNERS file)
- [ ] **Restrict force pushes** (allow admins to force if needed)
- [ ] **Require status checks from external services** (we only use GitHub Actions)

### ⚙️ Admin Bypass (Keep Enabled)

- [x] **Allow force pushes → Restrict to admins**
  - Only you can force push to main
  - Use for emergency fixes (revert, hotfix)

- [x] **Allow dismissal of stale reviews → Keep unchecked**
  - Don't auto-dismiss old reviews

## CI/CD Workflow

The CI workflow (`.github/workflows/ci.yml`) runs on:
- Every push to `main` or `develop`
- Every pull request to `main` or `develop`

It checks:
1. **Dependencies**: Install and cache
2. **Type Check**: `npm run type-check`
3. **Lint**: `npm run lint` (if script exists)
4. **Build**: `npm run build:web` (if script exists, non-blocking)

**No external secrets required** - all checks are local.

## Security Settings

Navigate to **Settings → Security & Analysis**:

### ✅ Enable

- [x] **Dependabot alerts**
  - Notifies you of vulnerable dependencies

- [x] **Dependabot security updates**
  - Auto-creates PRs to fix vulnerabilities

- [x] **Secret scanning**
  - Scans for accidentally committed secrets
  - (Free on public repos)

- [x] **Push protection**
  - Blocks commits with secrets

### Environment Variables

**Never** store secrets in:
- `app.json`
- `package.json`
- `.env` (always in `.gitignore`)

**Instead** use:
- `.env.local` (never commit)
- `.env.example` (template only)
- GitHub Secrets for CI/CD (if you deploy)

## CODEOWNERS (Optional)

Only add if you want to require review from specific people:

```
# .github/CODEOWNERS
# Everyone must review PRs
* @username

# Only certain people review certain files
/src/theme/ @thememaintainer
/src/components/ @componentsmaintainer
```

**Recommendation**: Skip CODEOWNERS for now. Add later if needed.

## Issue & PR Templates

GitHub automatically uses templates from `.github/ISSUE_TEMPLATE/`:
- `bug_report.md` - For bug reports
- `feature_request.md` - For feature requests
- `pull_request_template.md` - For PRs

These are already set up. Users will see them when opening issues/PRs.

## Discussions (Optional)

Enable **Discussions** for conversations:
- Questions and answers
- Ideas and feedback
- Show & tell
- General discussions

This keeps issues focused on bugs and features.

**Recommended**: Enable discussions.

## Actions Permissions

Settings → Actions → General:

- [x] Allow all actions and reusable workflows
  - (You're using standard GitHub Actions, this is safe)

## Webhook Security

If you use webhooks (deployments, etc.):
- Always use HTTPS
- Verify webhook signatures
- Use GitHub Secrets for webhook URLs

## Deploy Keys (If Deploying)

If deploying to a server:
1. Generate a deploy key: `ssh-keygen -t ed25519`
2. Add public key to your server
3. Add private key to GitHub Secrets: **Settings → Secrets**
4. Use in CI/CD workflow

Example:
```yaml
- name: Deploy
  env:
    DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}
  run: |
    # Use $DEPLOY_KEY to authenticate
```

## Release Notes

Create releases on **Releases** page:
1. Click "Create a new release"
2. Choose a version tag (e.g., `v0.1.0`)
3. Add release notes describing changes
4. Publish release

This creates a GitHub Release and email to watchers.

## Recommended GitHub Labels

Add custom labels for issues/PRs:

```
bug          - Red - Something isn't working
enhancement  - Green - New feature or request
documentation - Blue - Improvements or additions to documentation
good first issue - Light green - Good for newcomers
help wanted  - Cyan - Extra attention is needed
question     - Purple - Further information is requested
```

GitHub creates some automatically. Add these in **Issues → Labels**.

## Collaboration Settings

Settings → Collaborators:

- Add collaborators only as needed
- Use **Outside collaborators** for external contributors
- Set permissions:
  - **Pull access**: View only
  - **Push access**: Can commit
  - **Admin access**: Can merge and manage settings

## Archive Old Branches

Regularly delete merged branches:

```bash
# Delete merged branches locally
git fetch origin
git branch --merged origin/main | grep -v "main" | xargs git branch -d

# Delete on GitHub
# Use GitHub UI or gh CLI
```

## Enforcement Summary

| Rule | Enforced | Why |
|------|----------|-----|
| PR required before merge | Yes | Prevents accidents |
| CI checks pass | Yes | Ensures quality |
| Minimum 1 review | Yes | Catches issues |
| Signed commits | No | Too restrictive |
| Deployment check | No | Unnecessary |
| CODEOWNERS review | No | Start simple |
| Force push blocked | No (admin bypass) | Allow emergencies |

---

## Questions?

See **GITHUB_SETUP.md** for workflow guidance or open a discussion on GitHub.

Remember: **These are recommendations**. Adjust to your team's needs.
