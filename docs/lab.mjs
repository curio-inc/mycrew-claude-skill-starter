const form = document.querySelector('form');
const editor = document.getElementById('draft');
const summary = document.getElementById('summary');
const list = document.getElementById('checks');
const presetButtons = form.querySelectorAll('[data-preset]');

let reference;
try {
  const response = await fetch('./reference.json');
  if (!response.ok) throw new Error('The reference draft could not be loaded.');
  reference = await response.json();
} catch {
  summary.textContent = 'The reference draft could not be loaded. Reload the page to try again.';
  for (const button of presetButtons) button.disabled = true;
}

function checkDraft() {
  let draft;
  editor.removeAttribute('aria-invalid');
  list.replaceChildren();
  try {
    draft = JSON.parse(editor.value);
    if (!draft || typeof draft !== 'object' || Array.isArray(draft)) throw new Error();
  } catch {
    summary.textContent = 'Enter a JSON object, then check the draft again.';
    editor.setAttribute('aria-invalid', 'true');
    return;
  }

  const noteA = draft.observations?.A;
  const noteB = draft.observations?.B;
  const checks = [
    ['Note A reports four lines and a header.', noteA?.lines === 4 && noteA?.has_header === true],
    ['Note B reports three lines and no header.', noteB?.lines === 3 && noteB?.has_header === false],
    ['Both tested builds are recorded as unknown.', noteA?.build_id === null && noteB?.build_id === null],
    ['The large-export test is pending.', draft.large_export_status === 'pending'],
    ['Production deployment is pending.', draft.production_status === 'pending']
  ];

  const passed = checks.filter(([, ok]) => ok).length;
  summary.textContent = `${passed} of ${checks.length} checks passed.`;
  for (const [label, ok] of checks) {
    const item = document.createElement('li');
    item.className = ok ? 'pass' : 'fail';
    item.textContent = `${ok ? 'Pass' : 'Fail'} — ${label}`;
    list.append(item);
  }
}

function loadPreset(preset) {
  const draft = structuredClone(reference);
  if (preset === 'deployment') draft.production_status = 'done';
  if (preset === 'missing-note') delete draft.observations.B;
  editor.value = JSON.stringify(draft, null, 2);
  checkDraft();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  checkDraft();
});
for (const button of presetButtons) {
  button.addEventListener('click', () => loadPreset(button.dataset.preset));
}
if (reference) loadPreset('baseline');
