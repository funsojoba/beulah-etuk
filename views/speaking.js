const { head, nav, footer, scripts } = require('./partials');

module.exports = function speakingPage() {
  return `
${head('Speaking — Beulah Etuk', 'Book Beulah Etuk as a keynote speaker on global health, health economics, healthcare equity, and pharmaceutical access.', 'speaking')}
${nav('/speaking')}

<style>
/* ─── SPEAKING HERO ─── */
.speaking-hero {
  min-height: 90vh; position:relative; overflow:hidden;
  display:flex; flex-direction:column; justify-content:flex-end;
  padding:0 70px 100px;
}
.speaking-hero-bg {
  position:absolute; inset:0; z-index:0;
  background: linear-gradient(160deg, var(--charcoal) 0%, var(--navy) 60%, var(--oxford) 100%);
}
.speaking-hero-pattern {
  position:absolute; inset:0; z-index:1;
  background-image: radial-gradient(circle at 20% 80%, rgba(200,169,107,0.06) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(19,41,75,0.5) 0%, transparent 60%);
}
.speaking-hero-content { position:relative; z-index:5; max-width:780px; }
.speaking-hero-lede {
  font-family:var(--font-serif); font-size:clamp(38px,5vw,68px);
  font-weight:500; line-height:1.08; color:var(--white); margin-bottom:28px;
}
.speaking-hero-lede em { color:var(--gold); font-style:normal; }
.speaking-hero-sub {
  font-size:17px; line-height:1.8; color:var(--text-muted);
  max-width:580px; margin-bottom:48px;
}
.speaking-hero-actions { display:flex; gap:16px; flex-wrap:wrap; }
.speaking-hero-scroll {
  position:absolute; bottom:40px; right:70px; z-index:5;
  font-size:10px; letter-spacing:0.22em; text-transform:uppercase;
  color:var(--text-dim); writing-mode:vertical-rl;
  display:flex; align-items:center; gap:12px;
}
.speaking-hero-scroll::before {
  content:''; width:1px; height:48px;
  background:linear-gradient(var(--gold),transparent);
  animation:scrollPulse 2s ease-in-out infinite;
}
@keyframes scrollPulse { 0%,100%{opacity:.4} 50%{opacity:1} }

/* ─── SIGNATURE TALKS ─── */
.talks-section { padding:120px 70px; }
.talks-grid { margin-top:64px; }
.talk-row {
  display:grid; grid-template-columns:80px 1fr 200px;
  gap:40px; padding:44px 0; border-bottom:1px solid var(--border);
  align-items:start; transition:all var(--transition);
  cursor:default;
}
.talk-row:first-child { border-top:1px solid var(--border); }
.talk-row:hover { background:rgba(19,41,75,0.3); padding-left:20px; padding-right:20px; margin:0 -20px; }
.talk-n {
  font-family:var(--font-serif); font-style:italic;
  font-size:36px; color:rgba(200,169,107,0.2); line-height:1; padding-top:4px;
}
.talk-info { }
.talk-tag { font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-bottom:12px; }
.talk-title { font-family:var(--font-serif); font-size:clamp(18px,1.8vw,22px); color:var(--white); margin-bottom:12px; line-height:1.3; }
.talk-desc { font-size:14px; line-height:1.8; color:var(--text-muted); }
.talk-formats { display:flex; flex-direction:column; gap:8px; padding-top:8px; }
.talk-format {
  font-size:10px; letter-spacing:0.14em; text-transform:uppercase;
  padding:6px 12px; border:1px solid var(--border);
  color:var(--text-dim); text-align:center;
}

/* ─── WHY BEULAH ─── */
.why-section {
  padding:120px 70px; background:var(--oxford);
  border-top:1px solid var(--border); border-bottom:1px solid var(--border);
}
.why-grid { display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center; margin-top:64px; }
.why-points { display:flex; flex-direction:column; gap:32px; }
.why-point { display:flex; gap:24px; }
.why-icon {
  flex-shrink:0; width:44px; height:44px;
  border:1px solid var(--border);
  display:flex; align-items:center; justify-content:center;
  font-size:18px;
}
.why-point-title { font-family:var(--font-serif); font-size:16px; color:var(--white); margin-bottom:6px; }
.why-point-desc { font-size:13.5px; color:var(--text-muted); line-height:1.75; }

.testimonial-block {
  background:var(--navy); border:1px solid var(--border);
  padding:48px; position:relative;
}
.testimonial-block::before {
  content:'"'; position:absolute; top:-20px; left:32px;
  font-family:var(--font-serif); font-size:80px; color:var(--gold); opacity:0.3; line-height:1;
}
.testimonial-text {
  font-family:var(--font-serif); font-style:italic;
  font-size:19px; line-height:1.65; color:var(--white); margin-bottom:28px;
}
.testimonial-author { font-size:12px; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold); }

/* ─── PAST EVENTS ─── */
.events-section { padding:120px 70px; }
.events-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:0; border:1px solid var(--border); margin-top:64px; }
.event-item {
  padding:36px 32px; border-right:1px solid var(--border);
  border-bottom:1px solid var(--border);
}
.event-item:nth-child(3n) { border-right:none; }
.event-item:nth-last-child(-n+3) { border-bottom:none; }
.event-year { font-size:10px; letter-spacing:0.18em; text-transform:uppercase; color:var(--gold); margin-bottom:10px; }
.event-title { font-family:var(--font-serif); font-size:15px; color:var(--white); margin-bottom:6px; }
.event-org { font-size:12px; color:var(--text-muted); }

/* ─── BOOKING CTA ─── */
.booking-section {
  padding:120px 70px; background:var(--charcoal);
  border-top:1px solid rgba(255,255,255,0.06);
  display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center;
}
.booking-form { }
.booking-form-title { font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-bottom:32px; }
.form-row-2 { display:grid; grid-template-columns:1fr 1fr; gap:16px; }

@media(max-width:1100px) {
  .speaking-hero { padding:0 32px 80px; }
  .talks-section, .why-section, .events-section, .booking-section { padding:80px 32px; }
  .talk-row { grid-template-columns:1fr; }
  .talk-n { display:none; }
  .why-grid { grid-template-columns:1fr; }
  .events-grid { grid-template-columns:1fr; }
  .event-item { border-right:none !important; }
  .booking-section { grid-template-columns:1fr; }
  .form-row-2 { grid-template-columns:1fr; }
}
</style>

<!-- HERO -->
<div class="speaking-hero">
  <div class="speaking-hero-bg"></div>
  <div class="speaking-hero-pattern"></div>
  <div class="speaking-hero-content fade-up">
    <h1 class="speaking-hero-lede">Speaking on the Future of<br><em>Health Systems, Equity,</em><br>and Healthcare Access</h1>
    <p class="speaking-hero-sub">Beulah Etuk brings a rare combination of clinical experience, cross-continental perspective, and evidence-based policy analysis to every stage. Her talks translate complex health economics into arguments that move audiences from curiosity to conviction.</p>
    <div class="speaking-hero-actions">
      <a href="#booking" class="btn btn-gold">Invite Beulah to Speak</a>
      <a href="#talks" class="btn btn-outline">View Signature Talks</a>
    </div>
  </div>
  <div class="speaking-hero-scroll">Scroll to explore</div>
</div>

<!-- TALKS -->
<section class="talks-section" id="talks">
  <div class="fade-up">
    <div class="section-eyebrow">Signature Talks</div>
    <h2 class="section-headline">Keynotes &amp; Presentations</h2>
    <p class="section-subtext" style="margin-top:16px;">Available in 20-minute, 45-minute, and workshop formats. Tailored for global health conferences, policy forums, academic events, and professional audiences.</p>
  </div>

  <div class="talks-grid">
    <div class="talk-row fade-up">
      <div class="talk-n">1</div>
      <div class="talk-info">
        <div class="talk-tag">Health Equity · Keynote</div>
        <div class="talk-title">Why Where You Are Born Still Determines Whether You Live or Die</div>
        <p class="talk-desc">The definitive case for why geography remains the most powerful determinant of health outcomes — and what it actually takes to change that. Draws on evidence from Nigeria, China, and the UK to build an argument that is both intellectually rigorous and emotionally gripping. For global health conferences, international policy forums, and academic audiences who want substance without jargon.</p>
      </div>
      <div class="talk-formats">
        <div class="talk-format">20 Min</div>
        <div class="talk-format">45 Min</div>
        <div class="talk-format">Workshop</div>
      </div>
    </div>

    <div class="talk-row fade-up">
      <div class="talk-n">2</div>
      <div class="talk-info">
        <div class="talk-tag">Health Economics · Explainer</div>
        <div class="talk-title">The Economics of Healthcare Access: What a QALY Actually Tells Us — and What It Hides</div>
        <p class="talk-desc">Health economics for non-economists. This talk unpacks the metrics that determine which treatments get funded, why some lives are valued more than others by policy frameworks, and what a genuinely equitable approach to healthcare economics would look like. Ideal for policy professionals, public health practitioners, and general audiences engaging with health systems reform.</p>
      </div>
      <div class="talk-formats">
        <div class="talk-format">30 Min</div>
        <div class="talk-format">60 Min</div>
      </div>
    </div>

    <div class="talk-row fade-up">
      <div class="talk-n">3</div>
      <div class="talk-info">
        <div class="talk-tag">Pharmaceutical Access · Policy</div>
        <div class="talk-title">Pharmacy, Policy and Power: The Politics of Medicine Access</div>
        <p class="talk-desc">From TRIPS agreements to generic medicine wars to the fact that Africa manufactures less than 1% of the medicines it uses — this talk examines the political economy of pharmaceutical access and argues for a fundamentally different approach to medicine security on the African continent and beyond.</p>
      </div>
      <div class="talk-formats">
        <div class="talk-format">30 Min</div>
        <div class="talk-format">45 Min</div>
      </div>
    </div>

    <div class="talk-row fade-up">
      <div class="talk-n">4</div>
      <div class="talk-info">
        <div class="talk-tag">African Health Systems · Vision</div>
        <div class="talk-title">Africa and the Future of Global Health: Beyond the Intervention Paradigm</div>
        <p class="talk-desc">Africa is not simply a problem to be solved by outside actors. This talk makes the case for African health system ownership, examines what genuinely transformative partnership looks like, and sets out a framework for building health systems that serve African populations on African terms — drawing on evidence from across the continent and globally.</p>
      </div>
      <div class="talk-formats">
        <div class="talk-format">20 Min</div>
        <div class="talk-format">45 Min</div>
        <div class="talk-format">Panel</div>
      </div>
    </div>

    <div class="talk-row fade-up">
      <div class="talk-n">5</div>
      <div class="talk-info">
        <div class="talk-tag">Systems Change · Practical</div>
        <div class="talk-title">Building Equitable Health Systems: A Framework from Three Continents</div>
        <p class="talk-desc">A practical framework for health system transformation drawn from evidence across Nigeria, China, and the UK. This talk identifies what works, what fails, and what transferable lessons exist across very different health system contexts — for policymakers, health managers, and practitioners involved in system design and reform.</p>
      </div>
      <div class="talk-formats">
        <div class="talk-format">45 Min</div>
        <div class="talk-format">Workshop</div>
      </div>
    </div>
  </div>
</section>

<!-- WHY BEULAH -->
<section class="why-section">
  <div class="fade-up">
    <div class="section-eyebrow">Why Beulah</div>
    <h2 class="section-headline">What makes the difference</h2>
  </div>
  <div class="why-grid">
    <div class="why-points">
      <div class="why-point fade-up">
        <div class="why-icon">🌍</div>
        <div>
          <div class="why-point-title">Three-Continent Credibility</div>
          <p class="why-point-desc">Clinical experience in Nigeria, advanced pharmaceutical training in China, NHS research in Scotland. Not theoretical — lived and professional understanding across the world's most important health system contexts.</p>
        </div>
      </div>
      <div class="why-point fade-up">
        <div class="why-icon">📊</div>
        <div>
          <div class="why-point-title">Evidence-Based, Not Abstract</div>
          <p class="why-point-desc">Every argument is grounded in peer-reviewed evidence. Beulah bridges the gap between academic research and accessible public argument — without losing the rigour that serious audiences require.</p>
        </div>
      </div>
      <div class="why-point fade-up">
        <div class="why-icon">🎯</div>
        <div>
          <div class="why-point-title">Rare Intersection</div>
          <p class="why-point-desc">African pharmacist. Chinese-trained scientist. NHS researcher. Health economist. This combination does not exist elsewhere in the global health speaking circuit.</p>
        </div>
      </div>
      <div class="why-point fade-up">
        <div class="why-icon">💬</div>
        <div>
          <div class="why-point-title">Accessible Without Being Simplistic</div>
          <p class="why-point-desc">Complex ideas communicated clearly, without jargon, without losing substance. Audiences leave with ideas they can use — not just inspiration.</p>
        </div>
      </div>
    </div>

    <div class="testimonial-block fade-up">
      <p class="testimonial-text">
        "Beulah brings something rare to global health conversations — genuine cross-continental experience, rigorous evidence, and the ability to make complex policy arguments feel both urgent and accessible. An exceptional voice for any international health policy audience."
      </p>
      <div class="testimonial-author">Academic Colleague · University of Aberdeen</div>
      <div style="margin-top:32px; padding-top:28px; border-top:1px solid var(--border);">
        <p class="testimonial-text" style="font-size:16px;">
          "What distinguishes Beulah is the combination of clinical credibility and policy intelligence. She has actually worked in the systems she talks about — across three continents. That is not something you can replicate with reading alone."
        </p>
        <div class="testimonial-author">NHS Professional · Scotland</div>
      </div>
    </div>
  </div>
</section>

<!-- PAST EVENTS -->
<section class="events-section" id="events">
  <div class="fade-up">
    <div class="section-eyebrow">Speaking Record</div>
    <h2 class="section-headline">Past &amp; Planned Engagements</h2>
  </div>
  <div class="events-grid">
    <div class="event-item fade-up">
      <div class="event-year">2025 — Upcoming</div>
      <div class="event-title">University of Aberdeen Global Health Symposium</div>
      <div class="event-org">University of Aberdeen · Aberdeen, Scotland</div>
    </div>
    <div class="event-item fade-up">
      <div class="event-year">2025 — Planned</div>
      <div class="event-title">NHS Scotland Health Policy Conference</div>
      <div class="event-org">NHS Grampian · Aberdeen, Scotland</div>
    </div>
    <div class="event-item fade-up">
      <div class="event-year">2025 — Planned</div>
      <div class="event-title">Scottish Global Health Collaborative Annual Conference</div>
      <div class="event-org">Scottish Global Health Collaborative</div>
    </div>
    <div class="event-item fade-up">
      <div class="event-year">2025 — Target</div>
      <div class="event-title">TEDx — Why where you are born still determines whether you live or die</div>
      <div class="event-org">TEDx Aberdeen / TEDx University of Aberdeen</div>
    </div>
    <div class="event-item fade-up">
      <div class="event-year">2026 — Target</div>
      <div class="event-title">UK Faculty of Public Health Annual Conference</div>
      <div class="event-org">Faculty of Public Health · UK</div>
    </div>
    <div class="event-item fade-up">
      <div class="event-year">2026 — Target</div>
      <div class="event-title">Chatham House Global Health Programme</div>
      <div class="event-org">Chatham House · London, UK</div>
    </div>
  </div>
</section>

<!-- BOOKING -->
<section class="booking-section" id="booking">
  <div class="fade-up">
    <div class="section-eyebrow">Book Beulah</div>
    <h2 class="section-headline" style="margin-bottom:20px;">Invite Beulah to Your Event</h2>
    <p style="font-size:15px; color:var(--text-muted); line-height:1.85; margin-bottom:40px;">
      Beulah is available for keynotes, panel discussions, workshops, podcasts, and academic events. All talks are available in-person or virtually. Global availability.
    </p>
    <div style="display:flex; flex-direction:column; gap:16px; font-size:14px; color:var(--text-muted);">
      <div style="display:flex; gap:12px; align-items:center;"><span style="color:var(--gold);">✓</span> Global availability — in-person and virtual</div>
      <div style="display:flex; gap:12px; align-items:center;"><span style="color:var(--gold);">✓</span> 20-minute to full-day workshop formats</div>
      <div style="display:flex; gap:12px; align-items:center;"><span style="color:var(--gold);">✓</span> Tailored to your audience and event theme</div>
      <div style="display:flex; gap:12px; align-items:center;"><span style="color:var(--gold);">✓</span> Speaker one-sheet and bio available on request</div>
    </div>
  </div>

  <div class="booking-form fade-up">
    <div class="booking-form-title">Speaking Enquiry Form</div>
    <form data-ajax action="/api/speaking" id="speakingForm">
      <div class="form-row-2">
        <div class="form-group">
          <label class="form-label-text">First Name</label>
          <input type="text" name="firstName" class="form-input" required placeholder="Jane">
        </div>
        <div class="form-group">
          <label class="form-label-text">Last Name</label>
          <input type="text" name="lastName" class="form-input" required placeholder="Smith">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label-text">Organisation</label>
        <input type="text" name="organisation" class="form-input" required placeholder="WHO, Wellcome Trust, University of...">
      </div>
      <div class="form-group">
        <label class="form-label-text">Email Address</label>
        <input type="email" name="email" class="form-input" required placeholder="jane@organisation.org">
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label class="form-label-text">Event Type</label>
          <select name="eventType" class="form-input form-select">
            <option value="">Select type</option>
            <option>Keynote</option>
            <option>Panel Discussion</option>
            <option>Workshop</option>
            <option>Podcast / Media</option>
            <option>Academic Seminar</option>
            <option>Other</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label-text">Event Date</label>
          <input type="date" name="eventDate" class="form-input">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label-text">Talk of Interest</label>
        <select name="talkInterest" class="form-input form-select">
          <option value="">Select a talk</option>
          <option>Why Where You Are Born Still Determines Whether You Live or Die</option>
          <option>The Economics of Healthcare Access</option>
          <option>Pharmacy, Policy and Power</option>
          <option>Africa and the Future of Global Health</option>
          <option>Building Equitable Health Systems</option>
          <option>Custom / Open to suggestions</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label-text">Tell Beulah About Your Event</label>
        <textarea name="message" class="form-textarea" required placeholder="Event description, audience, format, budget range, any specific requirements..."></textarea>
      </div>
      <button type="submit" class="btn btn-gold" style="width:100%; justify-content:center;">Send Speaking Enquiry</button>
    </form>
  </div>
</section>

${footer()}
${scripts()}
`;
};
