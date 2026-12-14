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

const form = document.querySelector('#inquiry-form');
const output = document.querySelector('#inquiry-output');

function previewInquiry() {
  if (!form.reportValidity()) {
    output.hidden = true;
    return;
  }

  const goal = document.querySelector('#team-goal').selectedOptions[0].text;
  const size = document.querySelector('#team-size').value;
  const need = document.querySelector('#team-need').value.trim();
  output.textContent = [
    '團隊課題：' + goal,
    size && '預計人數：' + size + ' 人',
    need && '想改善的情境：' + need
  ].filter(Boolean).join('\n');
  output.hidden = false;
}

document.querySelector('#preview-inquiry').addEventListener('click', previewInquiry);
form.addEventListener('submit', event => {
  event.preventDefault();
  previewInquiry();
});
