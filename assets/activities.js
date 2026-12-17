// Interactive activities for the AI Ethics lesson pages.
// Everything runs in the browser only: nothing typed or chosen is stored or sent.
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- Multiple-choice checks (.mcq) ---------- */
$$('.mcq').forEach(block => {
  const fb = $('.feedback', block);
  $$('.opt[data-correct]', block).forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.opt', block).forEach(b => b.classList.remove('chosen-good', 'chosen-bad'));
      const good = btn.dataset.correct === 'true';
      btn.classList.add(good ? 'chosen-good' : 'chosen-bad');
      fb.innerHTML = `<strong>${good ? 'Good choice.' : 'Think again.'}</strong>${btn.dataset.feedback || ''}`;
      fb.classList.add('show');
    });
  });
});

/* ---------- Course 1: base-rate calculator ---------- */
const rcRun = $('#rcRun');
if (rcRun){
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const run = () => {
    const base = clamp(+$('#rcBase').value || 0, 1, 99);
    const sens = clamp(+$('#rcSens').value || 0, 1, 100) / 100;
    const spec = clamp(+$('#rcSpec').value || 0, 1, 100) / 100;
    const tp = base * sens, fn = base - tp;
    const neg = 100 - base, fp = neg * (1 - spec), tn = neg - fp;
    const flagged = tp + fp;
    const ppv = flagged ? tp / flagged : 0;
    const npv = (tn + fn) ? tn / (tn + fn) : 0;
    const f = n => n.toFixed(1).replace(/\.0$/, '');
    $('#rcPPV').textContent = `${Math.round(ppv * 100)}% of red flags are real`;
    $('#rcDetail').innerHTML =
      `${f(flagged)} of 100 players are flagged high risk: ${f(tp)} will re-injure and ${f(fp)} are false alarms. ` +
      `${f(fn)} players who will re-injure are shown as low risk. Of the players cleared, ${Math.round(npv * 100)}% will stay injury-free.`;
  };
  rcRun.addEventListener('click', run);
  const rcReset = $('#rcReset');
  if (rcReset) rcReset.addEventListener('click', () => {
    $('#rcBase').value = 15; $('#rcSens').value = 70; $('#rcSpec').value = 80; run();
  });
  ['#rcBase', '#rcSens', '#rcSpec'].forEach(id => $(id).addEventListener('change', run));
}

/* ---------- Course 2: rollout audit meter ---------- */
const auditList = $('#auditList');
if (auditList){
  const boxes = $$('input[type=checkbox]', auditList);
  const total = boxes.reduce((s, b) => s + (+b.dataset.weight || 1), 0);
  const update = () => {
    const got = boxes.filter(b => b.checked).reduce((s, b) => s + (+b.dataset.weight || 1), 0);
    $('#auditMeter').style.width = `${(got / total) * 100}%`;
    const verdict = got === total ? 'Defensible: proceed, and review after one term.'
      : got >= total * 0.7 ? 'Getting there: close the remaining gaps before rollout.'
      : 'Not ready: key safeguards for minors’ health data are missing.';
    $('#auditStatus').textContent = `${got} of ${total} points. ${verdict}`;
  };
  boxes.forEach(b => b.addEventListener('change', update));
  update();
  $('#auditFeedbackBtn').addEventListener('click', () => $('#auditFeedback').classList.toggle('show'));
}

/* ---------- Course 3: branching scenario ---------- */
const branch = $('#branchActivity');
if (branch){
  const show = name => {
    $$('.scenario-node', branch).forEach(n => n.classList.toggle('active', n.dataset.node === name));
    const active = $(`.scenario-node[data-node="${name}"]`, branch);
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $$('[data-next]', branch).forEach(btn => btn.addEventListener('click', () => show(btn.dataset.next)));
}

/* ---------- Course 4: AI-use policy builder ---------- */
const pBuild = $('#pBuild');
if (pBuild){
  const val = id => ($(id).value || '').trim();
  const build = () => {
    const name = val('#pPractice') || '[Practice name]';
    const lead = val('#pLead') || '[Responsible person]';
    const review = val('#pReview') || '[Review date]';
    const today = new Date().toLocaleDateString('en-ZA', { year:'numeric', month:'long', day:'numeric' });
    const section = (n, title, id) => `${n}. ${title}\n${val(id) || '[To complete]'}\n`;
    $('#pOut').textContent =
`AI-USE POLICY: ${name.toUpperCase()}
Adopted: ${today}    Responsible person: ${lead}    Review by: ${review}

Purpose
We use AI tools only where they benefit our patients, under the oversight of a treating clinician who remains responsible for all clinical decisions, in line with HPCSA Booklet 20 and POPIA. Patients who decline AI-assisted care receive the same standard of care.

${section(1, 'Approved tools and permitted uses (use the right tool and understand it)', '#pTools')}
${section(2, 'Patient information (keep it safe)', '#pData')}
${section(3, 'Checking outputs (check the input before acting on the output)', '#pCheck')}
${section(4, 'Telling patients and opting out (tell the patient when it matters)', '#pTell')}
${section(5, 'Records (leave a useful record)', '#pRecord')}
${section(6, 'When something goes wrong (act on it)', '#pWrong')}
${section(7, 'New tools (checked and approved before anyone uses them)', '#pNew')}
This policy is reviewed at least annually, and whenever a new AI tool is introduced.`;
    $('#pOut').classList.add('show');
  };
  pBuild.addEventListener('click', build);
  $('#pPrint').addEventListener('click', () => {
    build();
    const w = window.open('', '_blank');
    if (!w){ alert('Please allow pop-ups to print your policy.'); return; }
    w.document.write(`<!DOCTYPE html><html><head><title>AI-use policy</title><style>body{font-family:Inter,Arial,sans-serif;max-width:720px;margin:40px auto;padding:0 24px;line-height:1.6;color:#2a2c2b}pre{white-space:pre-wrap;font-family:inherit;font-size:14px}</style></head><body><pre></pre></body></html>`);
    w.document.querySelector('pre').textContent = $('#pOut').textContent;
    w.document.close();
    w.focus();
    w.print();
  });
}

/* ---------- Course 5: spot the hallucination ---------- */
const hlText = $('#hlText');
if (hlText){
  let mode = null;
  const setMode = (m, label) => { mode = m; $('#hlMode').textContent = `Marking mode: ${label}. Click claims in the paragraph.`; };
  $('#hlModeGood').addEventListener('click', () => setMode('good', 'supported'));
  $('#hlModeBad').addEventListener('click', () => setMode('bad', 'not supported'));
  $$('.claim', hlText).forEach(c => {
    c.setAttribute('role', 'button');
    c.setAttribute('tabindex', '0');
    const mark = () => {
      if (!mode){ $('#hlMode').textContent = 'First choose "Mark as supported" or "Mark as not supported".'; return; }
      c.classList.remove('flag-good', 'flag-bad');
      c.classList.add(mode === 'good' ? 'flag-good' : 'flag-bad');
      c.dataset.mark = mode;
    };
    c.addEventListener('click', mark);
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); mark(); } });
  });
  $('#hlReveal').addEventListener('click', () => {
    const claims = $$('.claim', hlText);
    let right = 0;
    const items = claims.map((c, i) => {
      const truth = c.dataset.ok === 'true' ? 'good' : 'bad';
      if (c.dataset.mark === truth) right++;
      return `<li><strong>Claim ${i + 1}:</strong> ${c.dataset.why}</li>`;
    }).join('');
    $('#hlResult').innerHTML = `<strong>You marked ${right} of ${claims.length} correctly.</strong><ol style="margin-top:8px;padding-left:20px;">${items}</ol>`;
    $('#hlResult').classList.add('show');
  });
}

const tregaiCheck = $('#tregaiCheck');
if (tregaiCheck){
  tregaiCheck.addEventListener('click', () => {
    const boxes = $$('#tregaiList input');
    const gaps = boxes.filter(b => b.dataset.gap === 'true');
    const wronglyTicked = gaps.filter(b => b.checked).length;
    $('#tregaiFeedback').innerHTML = wronglyTicked
      ? `<strong>Look again.</strong>Based on the case, Ayesha hasn't yet disclosed her AI use, verified the AI-generated references, or confirmed that her ethics approval and consent cover uploading transcripts to an AI tool. Those four items are still gaps.`
      : `<strong>Well spotted.</strong>Disclosure, verification of AI outputs, participant privacy and ethics approval for AI-assisted analysis are all still gaps. Closing them before submission protects Ayesha, her participants and your supervision.`;
    $('#tregaiFeedback').classList.add('show');
  });
}
