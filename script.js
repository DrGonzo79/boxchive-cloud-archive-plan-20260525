const button = document.getElementById('runScan');
const pages = document.getElementById('pages');
const batches = document.querySelectorAll('.batch');
let processed = 1842;
button?.addEventListener('click', () => {
  processed += 214;
  pages.textContent = processed.toLocaleString();
  button.textContent = 'Batch processed ✓';
  batches[0].querySelector('em').textContent = 'Review';
  batches[0].classList.remove('active');
  batches[1].classList.add('active');
  setTimeout(()=> button.textContent = 'Process next batch', 1800);
});
