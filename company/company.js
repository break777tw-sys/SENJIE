const filters = [...document.querySelectorAll('[data-goal]')];
const cards = [...document.querySelectorAll('[data-goals]')];
const count = document.querySelector('#program-count');

function filterPrograms(goal) {
  for (const filter of filters) {
    filter.setAttribute('aria-pressed', String(filter.dataset.goal === goal));
  }
  for (const card of cards) {
    card.hidden = goal !== 'all' && !card.dataset.goals.split(' ').includes(goal);
  }
  count.textContent = '顯示 ' + cards.filter(card => !card.hidden).length + ' 個方案方向';
}

for (const button of filters) {
  button.addEventListener('click', () => filterPrograms(button.dataset.goal));
}
for (const link of document.querySelectorAll('[data-goal-link]')) {
  link.addEventListener('click', () => filterPrograms(link.dataset.goalLink));
}
