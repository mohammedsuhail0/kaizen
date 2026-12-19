# KAIZEN Labs

Public site for https://kaizen-agency.vercel.app/. Vite builds studio/ and copies media/ into dist/. The original src/, public/, legacy/ and groq-agentic-rag/ are outside the production build. Keep them out of deployment.

Use Node 24 or 26 and npm ci, npm run lint, npm run build, npm run preview. Run npm audit before release. Vercel serves / and rewrites /pricing to the app. Review the Vercel preview before merging to main.

The production form posts to api/brief.js. Set KAIZEN_GMAIL_APP_PASSWORD as a sensitive production variable in Vercel and redeploy after rotation. Gmail delivers the brief to a fixed inbox. The submitter is the reply-to address. No brief database is used. WhatsApp and fallback email drafts are sent by the visitor. Never put private credentials in client code.

For rollback, promote the last verified safe deployment. Do not restore the retired chat integration without removing historical credentials and rotating the key.
