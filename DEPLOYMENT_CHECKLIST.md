# SpendLog — Deploy & Test

The app is a **Node.js web service**, NOT a ZIP that can execute on PHP-only/static hosting.

1. Extract `SpendLog_Audited_Deployment_Package.zip` and open the `SpendLog_Complete` directory.
2. Open folder in VS Code; `npm install`.
3. Create MongoDB Atlas database and read/write database user; copy Atlas connection URI to `.env` as `MONGODB_URI`.
4. Run `npm start`; go to http://localhost:3000.
5. Test Add → refresh → Edit → Delete. Test category, daily, monthly reports with inclusive date bounds.
6. Push source to GitHub (do not upload `.env` or `node_modules`).
7. Create Render Node Web Service from GitHub, or use `render.yaml` as a starting blueprint if the target plan is offered. Set MongoDB URI in Render's **Environment** section. Confirm your account's hosting plan availability.
8. Test hosted URL `/api/v1/health` and the full app. Use demo expenses only.

If the server does not boot, review Render logs and Atlas IP access/database credentials. The Atlas database must be reachable from Render. Do not expose secrets in support screenshots.

Optional demonstration entries: run `npm run seed -- --confirm` *locally, pointed at the intended database* only if you want to add sample data to an empty collection.

Remember: The public site has shared data and no accounts. Anyone can edit or delete demo entries.

## Audit sign-off (November 27, 2026)

- Source inspected, validation and report logic tests pass; code syntax checks pass.
- API/UI dependencies are declared in `package.json`, but npm package installation could not be completed in the offline audit environment.
- **Not verified:** actual MongoDB Atlas connection, real CRUD against Atlas, live Render deployment, and browser end-to-end workflows. These require your deployment credentials and live infrastructure.
- Do not enable the optional seed without explicitly understanding it modifies the shared database. For instructor demonstration, enter safe, ordinary expenses through the application.
- Before presenting, visit `/api/v1/health`, create an expense, refresh to check persistence, edit it, delete it, and reconcile all three date-filtered reports.
