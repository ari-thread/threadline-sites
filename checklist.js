(() => {
  const boxes = Array.from(document.querySelectorAll('.check-item input[type="checkbox"]'));
  const progress = document.getElementById('checklist-progress');
  const print = document.getElementById('print-checklist');
  const reset = document.getElementById('reset-checklist');
  const key = 'threadline-website-checklist-v1';
  let saved = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(parsed)) saved = parsed;
  } catch (_) {}
  boxes.forEach(box => { box.checked = saved.includes(box.id); });
  function update() {
    const checked = boxes.filter(box => box.checked).map(box => box.id);
    progress.textContent = checked.length + ' of ' + boxes.length + ' items checked';
    try { localStorage.setItem(key, JSON.stringify(checked)); } catch (_) {}
  }
  boxes.forEach(box => box.addEventListener('change', update));
  print.addEventListener('click', () => window.print());
  reset.addEventListener('click', () => { boxes.forEach(box => { box.checked = false; }); update(); });
  print.hidden = false;
  reset.hidden = false;
  progress.hidden = false;
  update();
})();
