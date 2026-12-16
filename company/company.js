const audiences = [...document.querySelectorAll('input[name="course-audience"]')];
const needGroups = [...document.querySelectorAll('[data-need-group]')];
const needs = needGroups.flatMap(group => [...group.querySelectorAll('input[type="radio"]')]);
const topics = [...document.querySelectorAll('[data-course-topic]')];
const status = document.querySelector('#program-count');
const nextStep = document.querySelector('#topic-next');
const emptyMessage = status.textContent;

function showNeed(need) {
  for (const topic of topics) {
    topic.hidden = topic.dataset.courseTopic !== need?.dataset.topic;
  }
  nextStep.hidden = !need;
  status.textContent = need ? `「${need.dataset.label}」有 1 個可討論的課程方向。` : emptyMessage;
}

function chooseAudience(audience, need) {
  audience.checked = true;
  for (const group of needGroups) {
    const active = group.dataset.needGroup === audience.value;
    group.hidden = !active;
    group.disabled = !active;
  }
  for (const option of needs) {
    option.checked = option === need;
  }
  showNeed(need);
}

for (const audience of audiences) {
  audience.addEventListener('change', () => chooseAudience(audience));
}

for (const option of needs) {
  option.addEventListener('change', () => showNeed(option));
}

function chooseNeed(need) {
  const group = need.closest('[data-need-group]');
  const audience = audiences.find(option => option.value === group.dataset.needGroup);
  chooseAudience(audience, need);
}

for (const shortcut of document.querySelectorAll('[data-goal-link]')) {
  const option = needs.find(need => need.value === shortcut.dataset.goalLink);
  shortcut.addEventListener('click', () => chooseNeed(option));
}

function revealTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  if (target.id === 'other-topics') {
    chooseAudience(audiences.find(option => option.value === 'school-family'));
  }
  if (target.dataset.courseTopic) {
    chooseNeed(needs.find(option => option.dataset.topic === target.dataset.courseTopic));
  }
  for (let panel = target.closest('details'); panel; panel = panel.parentElement.closest('details')) {
    panel.open = true;
  }
}

for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => revealTarget(link.hash));
}

window.addEventListener('hashchange', () => revealTarget(location.hash));
window.addEventListener('pageshow', () => {
  const audience = audiences.find(option => option.checked) ?? audiences[0];
  const group = needGroups.find(panel => panel.dataset.needGroup === audience.value);
  chooseAudience(audience, group.querySelector('input:checked'));
  revealTarget(location.hash);
});
revealTarget(location.hash);
