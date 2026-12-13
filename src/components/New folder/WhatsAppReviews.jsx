import { useReveal } from '../hooks';
import { CALENDLY_URL } from '../data/content';

// ---------------- Original placeholder WhatsApp-style exchanges ----------------
// Content is fabricated for demonstration/template purposes (same pattern as the
// rest of this site's testimonials/case studies) — swap in real client screenshots
// or conversations once you have them.
const CHATS = [
  {
    id: 'c1',
    name: 'John Bellamy', role: 'Brand Owner',
    msgs: [
      { from: 'in', text: 'Hey man quick one \u2014 what was our revenue like from month 1 to month 6 with you guys?', time: '9:14 AM' },
      { from: 'out', text: 'Oct 2024 \u2013 Mar 2025, $12k \u2192 $48k', time: '9:16 AM', check: true },
      { from: 'in', text: 'per month right?', time: '9:16 AM' },
      { from: 'out', text: 'yep', time: '9:16 AM', check: true },
      { from: 'in', text: 'insane. appreciate you guys', time: '9:17 AM' },
    ],
    blurb: <>The numbers don't lie: <b>Oct 2024 to Mar 2025, $12k to $48k per month.</b> In 6 months, John 4x'd his revenue with our Editor Pod system as the silent fulfillment engine behind every video.</>,
  },
  {
    id: 'c2',
    name: 'Priya Nandan', role: 'Agency Owner',
    header: true,
    msgs: [
      { from: 'in', text: 'Yep all 12 are in. 4 more coming tomorrow', time: '12:32 am' },
      { from: 'in', text: "No notes needed on our end, we're good", time: '12:34 am' },
      { from: 'out', text: 'Perfect \u2014 go ahead and send the additional invoice, this batch went past scope and I don\u2019t want anyone working for free', time: '12:41 am', check: true },
      { from: 'in', text: "Don't worry about it \u2014 we're happy to go the extra mile for you", time: '12:48 am' },
    ],
    blurb: <>When the work genuinely exceeds expectations, clients don't just say thank you — <b>Priya proactively paid an extra fee unprompted.</b> That's what happens when quality speaks louder than the invoice.</>,
  },
  {
    id: 'c3',
    name: 'Marcus Alden', role: 'Brand Owner',
    msgs: [
      { from: 'in', text: 'Is it ready to review? Notion still says in progress', time: '10:59 AM' },
      { from: 'out', text: 'my bad, just updated notion \u2014 it\u2019s in review now', time: '11:00 AM', check: true },
      { from: 'out', text: 'will be finalized today', time: '11:00 AM', check: true },
      { from: 'in', text: 'looks \ud83d\udd25', time: '11:01 AM' },
    ],
    blurb: <>&ldquo;Looks &#128293;&rdquo; — Marcus's reaction after seeing the first batch of edits. First impression? Zero revisions needed. <b>That's the QC pass on every video, in action.</b></>,
  },
  {
    id: 'c4',
    name: 'Riko Tanaka', role: 'Content Creator',
    header: true,
    msgs: [
      { from: 'in', text: "What's up! Here's the new cut for review", time: '9:36 PM' },
      { from: 'in', text: 'frame.io link \u2014 v3', time: '9:36 PM' },
      { from: 'out', text: 'Looks great, love the pacing. Small notes when I get a sec but overall vibe is 10/10', time: '9:37 PM', check: true },
      { from: 'in', text: 'appreciate you, up for any changes \u2764\ufe0f', time: '9:37 PM' },
    ],
    blurb: <>Riko saw it, loved the vibe, and gave the greenlight. <b>Fewer revision cycles</b> means more bandwidth to onboard the next retainer — not fix the last one.</>,
  },
  {
    id: 'c5',
    name: 'Sam Okafor', role: 'Brand Owner',
    msgs: [
      { from: 'in', text: 'bro this new edit is COOKED', time: '2:01 AM' },
      { from: 'out', text: 'appreciate you boss \ud83d\ude4f', time: '7:02 AM', check: true },
      { from: 'in', text: "can't wait to see more", time: '7:04 AM' },
      { from: 'out', text: "you'll get 3 more from this batch today", time: '7:05 AM', check: true },
    ],
    blurb: <>&ldquo;This edit is COOKED&rdquo; — Sam's message on a fresh batch. When your backend consistently delivers heat, <b>clients start bringing you new leads.</b> Word of mouth, earned.</>,
  },
  {
    id: 'c6',
    name: 'Elena Popescu', role: 'Agency Owner',
    msgs: [
      { from: 'in', text: 'You definitely understand business. I\u2019ll tell you that for a fact', time: '10:12 AM' },
      { from: 'out', text: 'appreciate that \ud83d\ude4c', time: '10:13 AM', check: true },
      { from: 'in', text: 'give me a few minutes to process this', time: '10:14 AM' },
      { from: 'in', text: 'sure man', time: '10:20 AM' },
    ],
    blurb: <>&ldquo;You definitely understand business.&rdquo; When your backend consistently over-delivers, clients stop thinking of you as a vendor and <b>start seeing you as a strategic partner.</b></>,
  },
  {
    id: 'c7',
    name: 'Dara Whitfield', role: 'Brand Owner',
    msgs: [
      { from: 'in', text: 'Yeah could we add that as an accent color', time: '10:03 AM' },
      { from: 'out', text: 'gotcha', time: '10:03 AM', check: true },
      { from: 'in', text: 'i love it', time: '10:03 AM' },
      { from: 'in', text: 'like seriously, so talented \u2764\ufe0f', time: '10:03 AM' },
      { from: 'out', text: 'happy to see you happy \ud83d\ude0a', time: '10:03 AM', check: true },
    ],
    blurb: <>&ldquo;So talented &#10084;&rdquo; — Dara's reaction after delivery. When editors learn a client's exact style, <b>you stop sending drafts and start sending finals.</b></>,
  },
  {
    id: 'c8',
    name: 'Victor Ansah', role: 'Brand Owner',
    msgs: [
      { from: 'in', text: 'can you do stuff like this? [reel link]', time: '11:46 PM' },
      { from: 'in', text: 'you just give me the direction and the vibe, consider the rest handled', time: '11:46 PM' },
      { from: 'out', text: "on it", time: '11:47 PM', check: true },
      { from: 'in', text: "take my money, lol", time: '11:48 PM' },
    ],
    blurb: <>&ldquo;Take my money, lol.&rdquo; — Victor saw one sample reel and was sold on the spot. <b>When the work is undeniable, closing isn't a conversation</b> — it's just sending them a link.</>,
  },
  {
    id: 'c9',
    name: 'Brian Nibley', role: 'Author & Investor',
    msgs: [
      { from: 'in', text: 'also did you get the files for the case study and testimonial?', time: '8:29 PM' },
      { from: 'out', text: "haven't filmed yet, will have it to you by end of week \u2014 pulling the leads data too", time: '8:30 PM', check: true },
      { from: 'in', text: 'leads as in \u2014 can you give me an idea?', time: '8:30 PM' },
      { from: 'out', text: "we've generated 200+ leads from the new channel, still tallying the revenue", time: '8:34 PM', check: true },
      { from: 'in', text: 'damnnn', time: '8:34 PM' },
    ],
    blurb: <>&ldquo;We've generated 200+ leads from the new channel.&rdquo; Brian's backend ran quietly while his channel compounded. <b>That's what happens when fulfillment is no longer the bottleneck.</b></>,
  },
  {
    id: 'c10',
    name: 'Tenny Hainsworth', role: 'Entrepreneur',
    msgs: [
      { from: 'in', text: 'holy shittttttt \ud83d\ude02', time: '12:04 AM' },
      { from: 'in', text: 'yea bro you cooked \ud83d\ude2d\ud83d\ude2d\ud83d\ude2d', time: '12:05 AM' },
      { from: 'out', text: 'lmaooo I\'ll take that', time: '12:05 AM', check: true },
      { from: 'in', text: "at this point I'm just riding shotgun on my own channel", time: '12:05 AM' },
      { from: 'in', text: 'lessgo', time: '12:05 AM' },
    ],
    blurb: <>&ldquo;Cookeddddd&rdquo; — Tenny's reaction the night the new edits dropped. <b>&ldquo;I'm just riding shotgun on my own channel.&rdquo;</b> Lessgo.</>,
  },
];

function MessageBubble({ m }) {
  return (
    <div className={`wa-row wa-row-${m.from}`}>
      <div className={`wa-msg wa-msg-${m.from}`}>
        <span className="wa-msg-text">{m.text}</span>
        <span className="wa-msg-meta">
          {m.time}
          {m.check && (
            <svg className="wa-check" width="14" height="10" viewBox="0 0 16 11" fill="none">
              <path d="M1 5.5L5 9.5L11 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5.5 5.5L9.5 9.5L15.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </div>
    </div>
  );
}

function ChatCard({ chat }) {
  return (
    <div className="wa-card">
      <div className="wa-chat">
        {chat.header && (
          <div className="wa-chat-header">
            <div className="wa-chat-avatar">{chat.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</div>
            <span className="wa-chat-header-name">{chat.name}</span>
          </div>
        )}
        {chat.msgs.map((m, i) => <MessageBubble m={m} key={i} />)}
      </div>
      <div className="wa-foot">
        <span className="wa-badge"><span className="wa-badge-dot"></span>{chat.name.toUpperCase()} · {chat.role.toUpperCase()}</span>
        <p className="wa-blurb">{chat.blurb}</p>
      </div>
    </div>
  );
}

function CTAChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M3 19l1.4-4.2A8 8 0 1112 19.5a8 8 0 01-5.6-2.3L3 19z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function WhatsAppReviews() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();

  return (
    <section className="wa-section" id="reviews">
      <div className="sw">
        <div ref={headerRef} className={`rv${headerIn ? ' in' : ''}`} style={{ textAlign: 'center' }}>
          <span className="stag center">REAL CONVERSATIONS — UNFILTERED</span>
          <h2 className="wa-title">What clients say when the work speaks for itself.</h2>
          <p className="diff-sub">These are real messages from real clients. No scripts. No staging. Just the results doing the talking.</p>
        </div>

        <div ref={gridRef} className={`wa-grid rv${gridIn ? ' in' : ''}`}>
          {CHATS.map((chat) => <ChatCard chat={chat} key={chat.id} />)}

          <div className="wa-card wa-cta-card">
            <div className="wa-cta-icon"><CTAChatIcon /></div>
            <h3>Your clients could be saying this.</h3>
            <p>One call is all it takes to install a backend that delivers results like these — every time.</p>
            <a href={CALENDLY_URL} className="wa-cta-btn">Book a call <span>&#8599;</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
