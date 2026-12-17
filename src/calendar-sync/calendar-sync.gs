/**
 * Calendar Sync: keep a personal Gmail calendar and a Google Workspace calendar in step
 *
 * Paste this SAME file into script.google.com in BOTH accounts.
 * It works out which account it is running in and treats the other as the partner.
 *
 * What it does, every time your calendar changes (and once an hour as a backup):
 *  1. Meetings you organize with at least one other person:
 *     adds your other address as a guest. No emails are sent.
 *  2. Invites from your other address: accepts them on this account. No emails are sent.
 *  3. Meetings organized by someone outside (that you have not declined):
 *     puts a private block on your other calendar with the title, the join link
 *     and a link back to the original invite. The block moves or disappears
 *     when the original moves, is cancelled or is declined.
 *
 * Setup (once per account):
 *  - Services (+) > Google Calendar API > Add  (identifier must stay "Calendar")
 *  - Select the function "setup" and click Run. Approve the permissions.
 */

// ===== Settings =====
const ACCOUNTS = ['you@gmail.com', 'you@company.com'];   // your two addresses, lowercase
const LABELS = { 'you@gmail.com': 'Personal', 'you@company.com': 'Work' };  // prefix on block titles
const DAYS_AHEAD = 60;          // how far ahead to keep in sync
const MAX_WRITES = 40;          // safety stop: do nothing if a run wants more changes than this
const SKIP_TITLES = [];        // titles to ignore, e.g. [/gym/i, /focus/i]
const DRY_RUN = false;          // true = only log what would happen

// ===== Internal =====
const PROP_SRC = 'bridgeSrc';
const PROP_ID = 'bridgeId';
const MARKER = '[cal-bridge]';
const OLD_MARKER = '[cal-mirror]'; // reserved marker; events carrying it are ignored

function setup() {
  const me = me_();
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sync').forUserCalendar(me).onEventUpdated().create();
  ScriptApp.newTrigger('sync').timeBased().everyHours(1).create();
  console.log('Triggers installed for ' + me + '. Running first sync.');
  sync();
}

function sync() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return; // another run is busy; the next trigger will catch up
  try {
    run_();
  } finally {
    lock.releaseLock();
  }
}

function run_() {
  const ME = me_();
  const OTHER = ACCOUNTS.find(a => a !== ME);

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start.getTime() + DAYS_AHEAD * 864e5);

  const mine = listEvents_(ME, start, end);
  const theirs = listEvents_(OTHER, start, end);
  const theirUids = new Set(theirs.filter(e => !isBlock_(e)).map(e => e.iCalUID));

  const writes = [];
  const touchedSeries = new Set();
  const wantBlocks = {};

  mine.forEach(ev => {
    if (ev.status === 'cancelled' || isBlock_(ev)) return;
    if (!ev.start || !ev.start.dateTime) return;              // all-day
    if (ev.eventType && ev.eventType !== 'default') return;   // focus time, OOO, working location
    if (SKIP_TITLES.some(r => r.test(ev.summary || ''))) return;

    const org = lower_(ev.organizer && ev.organizer.email);
    const orgIsMe = (ev.organizer && ev.organizer.self) || org === ME;
    const atts = ev.attendees || [];
    const meAtt = atts.find(a => a.self || lower_(a.email) === ME);
    const myStatus = meAtt ? meAtt.responseStatus : 'accepted';
    const outsiders = atts.filter(a => !a.resource && ACCOUNTS.indexOf(lower_(a.email)) === -1);

    // 1. My meeting with other people: invite my other address
    if (orgIsMe) {
      if (!outsiders.length) return;
      if (atts.some(a => lower_(a.email) === OTHER)) return;
      const target = ev.recurringEventId || ev.id;
      if (touchedSeries.has(target)) return;
      touchedSeries.add(target);
      writes.push({
        desc: 'Invite ' + OTHER + ' to "' + ev.summary + '"',
        fn: () => {
          const base = Calendar.Events.get(ME, target);
          const list = (base.attendees || []).slice();
          if (list.some(a => lower_(a.email) === OTHER)) return;
          list.push({ email: OTHER });
          Calendar.Events.patch({ attendees: list }, ME, target, { sendUpdates: 'none' });
        }
      });
      return;
    }

    // 2. Invite from my other address: accept it here
    if (org === OTHER) {
      if (myStatus !== 'needsAction') return;
      const target = ev.recurringEventId || ev.id;
      if (touchedSeries.has(target)) return;
      touchedSeries.add(target);
      writes.push({
        desc: 'Accept "' + ev.summary + '" from ' + OTHER,
        fn: () => {
          const base = Calendar.Events.get(ME, target);
          const list = (base.attendees || []).map(a =>
            (a.self || lower_(a.email) === ME) ? Object.assign({}, a, { responseStatus: 'accepted' }) : a);
          Calendar.Events.patch({ attendees: list }, ME, target, { sendUpdates: 'none' });
        }
      });
      return;
    }

    // 3. Outside organizer: block the other calendar
    if (myStatus === 'declined') return;
    if (theirUids.has(ev.iCalUID)) return; // other address was invited directly
    wantBlocks[ev.id] = ev;
  });

  // Reconcile the blocks this account owns on the other calendar
  const have = {};
  theirs.filter(e => isBlock_(e) && blockInfo_(e).src === ME).forEach(b => {
    const id = blockInfo_(b).id;
    const src = wantBlocks[id];
    if (!src || have[id]) {
      writes.push({
        desc: 'Remove block "' + b.summary + '" from ' + OTHER,
        fn: () => Calendar.Events.remove(OTHER, b.id, { sendUpdates: 'none' })
      });
      return;
    }
    have[id] = true;
    const body = blockBody_(src, ME);
    if (differs_(b, body)) {
      writes.push({
        desc: 'Update block "' + body.summary + '" on ' + OTHER,
        fn: () => Calendar.Events.patch(body, OTHER, b.id, { sendUpdates: 'none' })
      });
    }
  });
  Object.keys(wantBlocks).forEach(id => {
    if (have[id]) return;
    const body = blockBody_(wantBlocks[id], ME);
    writes.push({
      desc: 'Add block "' + body.summary + '" to ' + OTHER,
      fn: () => Calendar.Events.insert(body, OTHER, { sendUpdates: 'none' })
    });
  });

  if (writes.length > MAX_WRITES) {
    console.warn('Stopped: ' + writes.length + ' changes needed, limit is ' + MAX_WRITES +
      '. Nothing was changed. Raise MAX_WRITES if this is expected.');
    writes.forEach(w => console.log('[not done] ' + w.desc));
    return;
  }
  writes.forEach(w => {
    console.log((DRY_RUN ? '[dry run] ' : '') + w.desc);
    if (DRY_RUN) return;
    try { w.fn(); } catch (e) { console.error(w.desc + ' failed: ' + e); }
  });
  if (!writes.length) console.log('Nothing to change.');
}

// ===== Helpers =====
function me_() {
  const me = lower_(Session.getEffectiveUser().getEmail());
  if (ACCOUNTS.indexOf(me) === -1) {
    throw new Error('This script must run as one of: ' + ACCOUNTS.join(', ') + '. Running as: ' + me);
  }
  return me;
}

function lower_(s) { return (s || '').toLowerCase(); }

function listEvents_(calId, start, end) {
  const out = [];
  let pageToken;
  do {
    const opts = {
      timeMin: start.toISOString(), timeMax: end.toISOString(),
      singleEvents: true, orderBy: 'startTime', maxResults: 250
    };
    if (pageToken) opts.pageToken = pageToken;
    const res = Calendar.Events.list(calId, opts);
    (res.items || []).forEach(e => out.push(e));
    pageToken = res.nextPageToken;
  } while (pageToken);
  return out;
}

function isBlock_(ev) {
  const p = ev.extendedProperties && ev.extendedProperties.private;
  if (p && p[PROP_SRC]) return true;
  const d = ev.description || '';
  return d.indexOf(MARKER) !== -1 || d.indexOf(OLD_MARKER) !== -1;
}

function blockInfo_(ev) {
  const p = (ev.extendedProperties && ev.extendedProperties.private) || {};
  if (p[PROP_SRC]) return { src: lower_(p[PROP_SRC]), id: p[PROP_ID] };
  const m = (ev.description || '').match(/\[cal-bridge\] src=(\S+) id=(\S+)/);
  return m ? { src: lower_(m[1]), id: m[2] } : { src: '', id: '' };
}

function joinUrl_(ev) {
  if (ev.hangoutLink) return ev.hangoutLink;
  const eps = (ev.conferenceData && ev.conferenceData.entryPoints) || [];
  const video = eps.find(p => p.entryPointType === 'video' && p.uri);
  if (video) return video.uri;
  const loc = ev.location || '';
  return /^https:\/\//.test(loc) ? loc : '';
}

function blockBody_(src, ME) {
  const join = joinUrl_(src);
  const lines = [
    MARKER + ' src=' + ME + ' id=' + src.id,
    'This meeting lives on your ' + LABELS[ME] + ' calendar (' + ME + ').',
    'Open original: ' + src.htmlLink
  ];
  if (join) lines.push('Join: ' + join);
  const props = {};
  props[PROP_SRC] = ME;
  props[PROP_ID] = src.id;
  return {
    summary: '[' + LABELS[ME] + '] ' + (src.summary || 'Busy'),
    description: lines.join('\n'),
    location: join,
    start: { dateTime: src.start.dateTime },
    end: { dateTime: src.end.dateTime },
    visibility: 'private',
    transparency: 'opaque',
    reminders: { useDefault: false, overrides: [] },
    extendedProperties: { private: props }
  };
}

function differs_(cur, want) {
  const t = x => (x && x.dateTime) ? new Date(x.dateTime).getTime() : 0;
  return (cur.summary || '') !== want.summary ||
    (cur.description || '') !== want.description ||
    (cur.location || '') !== want.location ||
    t(cur.start) !== t(want.start) ||
    t(cur.end) !== t(want.end);
}
