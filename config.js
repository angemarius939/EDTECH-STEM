/* CHP backend settings. The publishable key is safe to ship in a public website:
   all data is protected by Row Level Security rules in supabase/schema.sql. */
window.CHP_CONFIG = {
  supabaseUrl: 'https://lcdmwsvyttuabmgknjyw.supabase.co',
  supabaseKey: 'sb_publishable_aCCBobdcv8Hyanx0TabYvg_12SB5NBe',
  // Usernames are turned into login emails on this domain (students do not need a real email address).
  loginDomain: 'chp-learners.rw',
  // Optional online AI (harder tutor questions, photo of working, translation drafts). Switch on only after
  // deploying the Supabase Edge Function "chp-ai" (see AI-SETUP.md). Everything else works without it.
  aiFunction: false,
};
