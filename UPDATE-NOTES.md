# Admin redesign update

1. Unzip over the project (keeps folder structure). **Delete** `components/admin/BlogPostForm.tsx`.
2. `npx prisma generate && npm run db:push`   (new tables: AdminSession, LoginAttempt, MediaAsset, ContactReply; new columns on BlogPost, ContactMessage, AdminUser)
3. .env: keep `SESSION_SECRET` (long random string, required). For replying to contact messages add:
   RESEND_API_KEY=re_...
   MAIL_FROM="MeinKündigungsschreiben <kontakt@your-verified-domain.de>"
4. All old logins stop working (new session system) - log in once again.
5. `npx tsc --noEmit`
