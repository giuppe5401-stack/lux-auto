
// Utilities
const $ = (q) => document.querySelector(q);

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function loadMore(e){
  e.preventDefault();
  const grid = document.getElementById('cars-grid');
  if(!grid) return;
  for(let i=0;i<3;i++){
    const card = grid.querySelector('.car-card').cloneNode(true);
    // randomize a bit
    card.querySelector('.price').textContent = '€ ' + (12900 + Math.floor(Math.random()*20000)).toLocaleString('it-IT');
    grid.appendChild(card);
  }
}

function calcFinance(e){
  e.preventDefault();
  const p = parseFloat($('#p').value||0);
  const a = parseFloat($('#a').value||0);
  const m = parseInt($('#m').value||0, 10);
  const tan = parseFloat($('#tan').value||0)/100;

  const financed = Math.max(0, p - a);
  const r = tan/12;
  const installment = r === 0 ? (financed/m) : (financed * r) / (1 - Math.pow(1 + r, -m));
  const total = installment * m;

  $('#finance-result').innerHTML = `
    <div class="glass" style="padding:12px;border-radius:14px">
      <p><strong>Importo finanziato:</strong> € ${financed.toLocaleString('it-IT')}</p>
      <p><strong>Rata indicativa:</strong> € ${installment.toFixed(2).toLocaleString('it-IT')} / mese</p>
      <p class="micro">Totale indicativo: € ${total.toFixed(2).toLocaleString('it-IT')}</p>
    </div>
  `;
  return false;
}
