const goalOptions = [...document.querySelectorAll('input[name="team-goal"]')];
const topics = [...document.querySelectorAll('[data-topic-goal]')];
const status = document.querySelector('#program-count');
const nextStep = document.querySelector('#topic-next');

function selectGoal(option) {
  option.checked = true;
  let count = 0;
  for (const topic of topics) {
    topic.hidden = topic.dataset.topicGoal !== option.value;
    if (!topic.hidden) count += 1;
  }
  nextStep.hidden = false;
  status.textContent = `「${option.dataset.goalLabel}」有 ${count} 個課程主題`;
}

for (const option of goalOptions) {
  option.addEventListener('change', () => selectGoal(option));
}

for (const shortcut of document.querySelectorAll('[data-goal-link]')) {
  const option = goalOptions.find((item) => item.value === shortcut.dataset.goalLink);
  shortcut.addEventListener('click', () => selectGoal(option));
}

function revealTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  for (let panel = target.closest('details'); panel; panel = panel.parentElement.closest('details')) {
    panel.open = true;
  }
}

for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => revealTarget(link.hash));
}

window.addEventListener('hashchange', () => revealTarget(location.hash));
window.addEventListener('pageshow', () => {
  const selected = goalOptions.find((option) => option.checked);
  if (selected) selectGoal(selected);
  revealTarget(location.hash);
});
revealTarget(location.hash);
