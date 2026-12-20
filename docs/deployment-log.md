# Amplify deployment log (skill-use evidence)

- Skill: aws-amplify (Agent Toolkit for AWS), Gen 3 route
- Date: 2026-12-20 00:41 Asia/Shanghai
- Region: ap-southeast-2, environment: preview (production not deployed)
- Commands: `aws amplifygen3 app list` (credentials check) → `aws amplifygen3 create --name quotashelf` (detected Vite, generated amplify.jsonc: install `npm ci`, build `npm run build`, output `dist`) → `aws amplifygen3 deploy` (preview default)
- Local verification before deploy: `npm ci`, `npm run build` passed, 26 unit tests passed
- Deployment ID: eaxmowkyvw, status SUCCEEDED, built server-side in 4.7s
- Preview URL: https://preview-kgbe--quotashelf.amplify.app (verified HTTP 200, title "QuotaShelf · Deadline radar")
- Console: https://ap-southeast-2.console.aws.amazon.com/amplifygen3/apps/quotashelf/deployments/preview/eaxmowkyvw
- Plan: AWS Free plan (Basic/free tier), no paid resources created

## Production deployment

- Skill: aws-amplify (Agent Toolkit for AWS), Gen 3 route (`aws amplifygen3 deploy`)
- Date: 2026-12-20 ~01:51 Asia/Shanghai
- Region: ap-southeast-2, environment: production
- Deployment ID: a7lsah1042, status SUCCEEDED, built server-side in 5.9s
- Production URL: https://quotashelf.amplify.app (verified HTTP 200)
- Plan: AWS Free plan, zero paid resources, hosting cost $0 so far, $100 starting credits intact
