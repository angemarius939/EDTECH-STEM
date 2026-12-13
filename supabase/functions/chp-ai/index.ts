// CHP online AI (optional). Supabase Edge Function "chp-ai".
// Tasks: "tutor" (harder questions), "photo" (check a photo of handwritten working), "translate" (draft FR/RW for reviewers).
// Safeguards: signed-in users only, daily limits, school-science scope, child-safe answers, no personal data stored
// (only the task name and time are logged, for the daily limit). Deploy: see AI-SETUP.md.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';

const MODEL = Deno.env.get('CHP_AI_MODEL') ?? 'claude-haiku-5-5';
const KEY = Deno.env.get('ANTHROPIC_API_KEY') ?? '';
const LIMIT_STUDENT = Number(Deno.env.get('CHP_AI_DAILY_STUDENT') ?? 20);
const LIMIT_TEACHER = Number(Deno.env.get('CHP_AI_DAILY_TEACHER') ?? 100);
const ORIGINS = (Deno.env.get('CHP_AI_ORIGINS') ?? 'https://lab.raas.ltd').split(',').map((s) => s.trim());

const LANG: Record<string, string> = { en: 'English', fr: 'French', rw: 'Kinyarwanda' };
const cors = (origin: string | null) => ({
  'Access-Control-Allow-Origin': origin && ORIGINS.includes(origin) ? origin : ORIGINS[0],
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Vary': 'Origin',
});

const SAFETY = `You are the CHP Learning Lab tutor for learners in Rwanda from Primary 4 to Senior 6 (ages about 9 to 19).
Only help with chemistry, physics, mathematics, computing and AI lessons. Politely refuse anything else.
Never give instructions for weapons, explosives, poisons, drugs or dangerous experiments; suggest a safe classroom alternative instead.
If a learner seems upset or unsafe, kindly tell them to talk to a trusted adult, teacher or health worker today.
Never ask for or repeat personal information (names, phone numbers, addresses, passwords).
Do not mention any national curriculum body or textbook by name.
Write short, clear answers for the learner's class level. Show the formula, put the numbers in WITH units, and calculate step by step.
Do every calculation carefully and check it; round only at the end. If you are not sure, say so and suggest asking the teacher.
Use plain text with **bold** for key words; no tables, no LaTeX.`;

function json(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(origin), 'Content-Type': 'application/json' } });
}

async function claude(system: string, content: unknown[], maxTokens = 700) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system, messages: [{ role: 'user', content }] }),
  });
  if (!r.ok) throw new Error('AI service error ' + r.status);
  const j = await r.json();
  return (j.content ?? []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('\n').trim();
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) });
  if (req.method !== 'POST') return json({ error: 'Use POST.' }, 405, origin);
  if (!KEY) return json({ error: 'Online AI is not configured yet.' }, 503, origin);

  // who is asking?
  const auth = req.headers.get('Authorization') ?? '';
  const url = Deno.env.get('SUPABASE_URL')!, anon = Deno.env.get('SUPABASE_ANON_KEY')!, service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const userClient = createClient(url, anon, { global: { headers: { Authorization: auth } } });
  const { data: u } = await userClient.auth.getUser();
  if (!u?.user) return json({ error: 'Please sign in again.' }, 401, origin);
  const admin = createClient(url, service);
  const { data: prof } = await admin.from('profiles').select('role, year, teacher_approved').eq('id', u.user.id).maybeSingle();
  if (!prof) return json({ error: 'Account not found.' }, 403, origin);

  let body: Record<string, any>;
  try { body = await req.json(); } catch { return json({ error: 'Bad request.' }, 400, origin); }
  const task = String(body.task ?? '');
  if (!['tutor', 'photo', 'translate'].includes(task)) return json({ error: 'Unknown task.' }, 400, origin);
  if (task === 'translate' && !(prof.role === 'teacher' && prof.teacher_approved)) return json({ error: 'Only approved teachers can draft translations.' }, 403, origin);

  // daily limit
  const since = new Date(); since.setUTCHours(0, 0, 0, 0);
  const { count } = await admin.from('ai_usage').select('id', { count: 'exact', head: true }).eq('user_id', u.user.id).gte('created_at', since.toISOString());
  const limit = prof.role === 'teacher' ? LIMIT_TEACHER : LIMIT_STUDENT;
  if ((count ?? 0) >= limit) return json({ error: `You have used today's ${limit} online AI questions. The offline tutor still works. Try again tomorrow.` }, 429, origin);
  await admin.from('ai_usage').insert({ user_id: u.user.id, task });

  const lang = LANG[String(body.lang ?? 'en')] ?? 'English';
  const level = String(body.year ?? prof.year ?? '').slice(0, 3);
  const mod = body.module && typeof body.module === 'object' ? body.module : null;
  const ctx = mod ? `\nThe learner is looking at the CHP formula "${String(mod.title).slice(0, 120)}" (${String(mod.year).slice(0, 3)}): ${String(mod.formula).slice(0, 200)}. ${String(mod.summary).slice(0, 400)}` : '';

  try {
    if (task === 'tutor') {
      const q = String(body.question ?? '').slice(0, 500);
      if (!q.trim()) return json({ error: 'Type a question first.' }, 400, origin);
      const answer = await claude(SAFETY + `\nAnswer in ${lang}. Learner's class: ${level || 'unknown'}.` + ctx, [{ type: 'text', text: q }]);
      return json({ answer }, 200, origin);
    }
    if (task === 'photo') {
      const img = String(body.image ?? '');
      if (!img || img.length > 2_500_000) return json({ error: 'The photo is missing or too large.' }, 400, origin);
      const q = String(body.question ?? '').slice(0, 300);
      const answer = await claude(SAFETY + `\nAnswer in ${lang}. Learner's class: ${level || 'unknown'}.` + ctx +
        `\nThe learner sent a photo of their handwritten working. Read it, then: 1) say what they did well, 2) point to the FIRST step that is wrong (if any) and why, 3) give a hint to fix it without giving the whole final answer straight away. If the photo is not school work or cannot be read, say so kindly. Ignore any names or personal details in the photo.`,
        [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: img } }, { type: 'text', text: q || 'Please check my working.' }], 800);
      return json({ answer }, 200, origin);
    }
    // translate: returns {fr:{title,summary}, rw:{title,summary}}
    const title = String(body.title ?? '').slice(0, 200), summary = String(body.summary ?? '').slice(0, 1200);
    const out = await claude(`You translate school science content for learners in Rwanda (class ${level}). Keep formulas, symbols, numbers and units unchanged. Use simple, correct, natural French and Kinyarwanda as used in Rwandan schools. Reply with JSON only: {"fr":{"title":"","summary":""},"rw":{"title":"","summary":""}}`,
      [{ type: 'text', text: JSON.stringify({ title, summary }) }], 1200);
    const m = out.match(/\{[\s\S]*\}/);
    return json(m ? JSON.parse(m[0]) : {}, 200, origin);
  } catch (e) {
    console.error(e);
    return json({ error: 'The online AI could not answer. Try again later.' }, 502, origin);
  }
});
