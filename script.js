const modal    = document.getElementById('modal');
const showBtn  = document.getElementById('show-btn');
const closeBtn = document.getElementById('close-btn');
const backdrop = document.getElementById('backdrop');

function openModal() {
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

showBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);