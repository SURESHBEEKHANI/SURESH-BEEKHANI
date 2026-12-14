# Velnix Solutions Website

## Deployment and DevOps Document

| Document field | Value |
|---|---|
| Document status | Deployment guide |
| System | Velnix Solutions public website |
| Hosting project | `velnixsolutions-f7456` |
| Build output | `dist/` |
| Automation | GitHub Actions on pushes to `main` |

## 1. Hosting Architecture

The site is a Vite/React single-page application. Firebase Hosting serves the production build, routes `/api/subscribe-newsletter` to a Firebase Cloud Function, and falls back to `index.html` for React Router paths. Generated SEO assets (including `rss.xml`, `sitemap.xml`, and `llms.txt`) are static files copied from `public/`.

The newsletter function writes to Firestore collection `velnix_subscribers` using the Functions runtime service account. Supabase remains in use for existing authentication, blog content, and other application integrations.

## 2. Build and Deployment

Verify locally:

```bash
npm ci
npm run build
npm ci --prefix functions
```

Vite's `build.outDir` is `dist`, and Firebase Hosting's `public` directory is also set to `dist`.

The workflow at `.github/workflows/firebase-hosting-deploy.yml` runs on every push to `main`. It installs the root and Functions dependencies, builds the site, then deploys Hosting, Cloud Functions, and Firestore rules to `velnixsolutions-f7456`. A failed install or build prevents deployment.

## 3. GitHub Secret Setup

Create these repository secrets:

| Secret | Value |
|---|---|
| `FIREBASE_WORKLOAD_IDENTITY_PROVIDER` | Full Google Workload Identity Provider resource name |
| `FIREBASE_SERVICE_ACCOUNT_EMAIL` | Email address of the dedicated Google Cloud deployment service account |

Setup:

1. In Google Cloud project `velnixsolutions-f7456`, create a Workload Identity Pool and OIDC provider for GitHub Actions (`https://token.actions.githubusercontent.com`). Map `google.subject=assertion.sub` and `attribute.repository=assertion.repository`, and restrict the provider condition to `assertion.repository == 'SURESHBEEKHANI/SURESH-BEEKHANI'`.
2. Create a dedicated Google Cloud service account for GitHub deployments. Grant it Firebase Hosting Admin, Cloud Functions Developer, Firebase Rules Admin, Service Account User on the Functions runtime identity, and required Cloud Build, Cloud Run, Eventarc, Artifact Registry, and Service Usage permissions.
3. Allow the provider's repository principal to impersonate the deployment service account with `roles/iam.workloadIdentityUser`.
4. Add `FIREBASE_WORKLOAD_IDENTITY_PROVIDER` and `FIREBASE_SERVICE_ACCOUNT_EMAIL` to **GitHub repository → Settings → Secrets and variables → Actions**. Use the full provider resource name, such as `projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/providers/PROVIDER_ID`, and the service account email.
5. Grant the Functions runtime service account Firestore access (`Cloud Datastore User`) in project `velnixsolutions-f7456`.
6. Confirm Firebase Hosting and Firestore are initialized and that Cloud Functions, Cloud Build, Cloud Run, Eventarc, Artifact Registry, and Firestore APIs are enabled. Deploying Cloud Functions requires the Firebase project to use the Blaze billing plan.

GitHub Actions authenticates with short-lived OIDC credentials. No service-account private key is created, committed, or stored in GitHub secrets. The deployed function uses its Google-managed runtime identity.

## 4. Firebase Configuration

- `.firebaserc` selects `velnixsolutions-f7456` as the default project.
- `firebase.json` publishes `dist`, deploys the `functions/` codebase on Node.js 22, associates `firestore.rules`, routes the newsletter API to `subscribeNewsletter` in `us-central1`, and sends remaining unmatched routes to `/index.html`.
- `firestore.rules` denies client access to `velnix_subscribers`; the Admin SDK function performs trusted writes.
- `functions/index.js` validates and normalizes emails, uses a hashed document ID and transaction to prevent duplicates, and writes `email`, `status`, `source`, and `subscribedAt`.

## 5. Verify Automatic Deployment

1. Push or merge a change to `main`.
2. Open the repository's **Actions** tab and confirm **Deploy to Firebase** completes successfully.
3. In Firebase Console, confirm Hosting has a new release and the `subscribeNewsletter` function is deployed.
4. Open the Hosting URL and directly load/refresh representative client routes such as `/blogs` and `/portfolio`.
5. Confirm static `/rss.xml`, `/sitemap.xml`, and `/llms.txt` return files from Hosting.
6. Submit a valid newsletter address and verify the corresponding hashed document appears in Firestore `velnix_subscribers`; verify a repeat submission reports the existing subscription.

## 6. Push Commands

After reviewing the staged changes:

```bash
git add -A
git commit -m "Migrate deployment to Firebase Hosting"
git push origin main
```

Do not add `.env` or service-account key files. GitHub Actions deploys only after the push reaches `main`.

## 7. Operational Notes

- Supabase environment variables, authentication, and existing application tables are unchanged.
- Public `VITE_*` settings are client-visible; never store service credentials under that prefix.
- Monitor the GitHub Actions run, Firebase Hosting release history, Cloud Functions logs, and Firestore access.
- Confirm production domain/DNS configuration in Firebase Console separately; repository configuration alone does not move an existing custom domain.
