function filterProducts(cat, btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach(card=>{
    if(cat==='all'){ card.classList.remove('hidden'); return; }
    const cats = card.dataset.cat || '';
    card.classList.toggle('hidden', !cats.includes(cat));
  });
}

//Nav opening and close
const openNav = document.getElementById('openNav');
const closeNav = document.getElementById('closeNav');
const navLinks = document.getElementById('navLinks');

openNav.addEventListener('click', ()=>{
  navLinks.style.display = 'flex';
})
closeNav.addEventListener('click', ()=>{
  navLinks.style.display = 'none';
})

function orderWA(product){
  const msg = encodeURIComponent(`Hi! I'm interested in the ${product}. Is it available?`);
  window.open(`https://wa.me/2349031789469?text=${msg}`, '_blank');
}

function toggleFaq(el){
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open'));
  if(!isOpen) item.classList.add('open');
}