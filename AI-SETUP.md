# CHP national release: setup notes

## 1. Publish the website files
Upload the changed files to the GitHub repository (GitHub Pages serves lab.raas.ltd). The service worker cache was bumped (`chp-v37`), so learners get the new version automatically on their next visit.

## 2. Run the database scripts (Supabase → SQL Editor)
Run these once, in this order. Each one is safe to run again.

1. `supabase-teacher.sql`: switches on the lesson planner, quizzes and messages. Teachers currently see a warning because this script has not been run.
2. `supabase-national.sql`: adds CHP administrators, locks a student's class once they join a teacher's class (their teacher changes it), and adds the AI usage log.

Then make yourself the first administrator. Replace the username and run:

```sql
select set_config('chp.approving', 'yes', false);
update public.profiles set is_admin = true, teacher_approved = true where username = 'your-username';
```

Administrators and approved teachers approve new teachers from the teacher portal (Classes tab).

## 3. What works offline, with no AI service
- **Tutor**: answers from CHP lessons, with unit-aware calculation (e.g. "speed with 90 km and 30 min" gives 180 km/h).
- **Mistake finder**: a wrong practice answer gets a targeted hint (units ×1000, minutes/hours, upside down, forgot ½, rounding, sign).
- **My next steps** (student dashboard): practise again, quick refresh after 7 days, new formulas for the class.
- **AI assistant** (teacher portal):
  - class insights and early warning
  - lesson plan generator (printable)
  - quiz generator (publishes to a class)
- **Automatic check** (Review modules): checks every module's calculations, sliders, practice answers, duplicates and translations, with a CSV export.
- **Voice**: 🎤 speak a question and 🔊 read an answer aloud, where the device supports it.

## 4. Optional: switch on the online AI
This adds harder tutor questions, "📷 check my working" (a photo of handwritten work) and AI translation drafts for reviewers. It costs money per use, so the function has daily limits: 20 a day per student and 100 per teacher by default.

1. Install the Supabase CLI and log in. Then run `supabase link --project-ref lcdmwsvyttuabmgknjyw`.
2. Run `supabase secrets set ANTHROPIC_API_KEY=sk-ant-...`. You can also set these optional secrets:
   - `CHP_AI_MODEL` (default `claude-haiku-5-5`)
   - `CHP_AI_DAILY_STUDENT`
   - `CHP_AI_DAILY_TEACHER`
   - `CHP_AI_ORIGINS` (default `https://lab.raas.ltd`)
3. Run `supabase functions deploy chp-ai`.
4. In `config.js`, set `aiFunction: true`, then publish.

### Safeguards
- **Access:** only signed-in users can use it, and only approved teachers can draft translations.
- **Answers:** they stay limited to school science and are written to be safe for children. The browser tutor's safety filters also run before anything is sent.
- **Stored data:** no question text is stored. Only the task name and the time are logged, to enforce the daily limits.
- **Translations:** AI drafts must still be checked and approved by a teacher who speaks the language.
- **Privacy:** because learners are children, publish a privacy notice and get school or parent consent before switching this on.
