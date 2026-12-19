# KAIZEN Labs

Public site for https://kaizen-agency.vercel.app/. Vite builds studio/ and copies media/ into dist/. The original src/, public/, legacy/ and groq-agentic-rag/ are outside the production build. Keep them out of deployment.

Use Node 24 or 26 and npm ci, npm run lint, npm run build, npm run preview. Run npm audit before release. Vercel serves / and rewrites /pricing to the app. Review the Vercel preview before merging to main.

Contact links open visitors’ email and WhatsApp apps. Visitors send their own messages. No server receives or stores the brief. The public recipient is in studio/KaizenArchitecture.tsx and the WhatsApp number in studio/contact.ts. Do not put API keys or private credentials in frontend code.

For rollback, promote the last verified safe deployment. Do not restore the retired chat integration without removing historical credentials and rotating the key.
