// PASSWORD - GANTI DENGAN TANGGAL KALIAN (ddmmyy)
const CORRECT_PASSWORD = "240825";

const passwordScreen = document.getElementById('passwordScreen');
const mainScreen = document.getElementById('mainScreen');
const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const hint = document.getElementById('hintText');

function unlock() {
  if (passwordInput.value.trim() === CORRECT_PASSWORD) {
    passwordScreen.style.display = 'none';
    mainScreen.style.display = 'block';
  } else {
    hint.innerText = '❌ password salah, coba lagi';
    passwordInput.value = '';
  }
}
unlockBtn.addEventListener('click', unlock);
passwordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') unlock(); });

// NAVIGASI TAB
const navBtns = document.querySelectorAll('.nav-btn');
const tabs = document.querySelectorAll('.tab');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// PESAN CINTA
function love() {
  alert("I LOVE YOU COWO KESAYANGAN KU ❤️");
}
window.love = love;

// SURPRISE BOXES
document.getElementById('storyBtn')?.addEventListener('click', () => {
  document.getElementById('storyBox').classList.toggle('show');
});
document.getElementById('galleryBtn')?.addEventListener('click', () => {
  document.getElementById('galleryBox').classList.toggle('show');
});
document.getElementById('letterBtn')?.addEventListener('click', () => {
  document.getElementById('letterBox').classList.toggle('show');
});

// TAMBAHAN ANIMASI SAAT LOAD
window.addEventListener('load', () => {
  console.log('AKBAR LUV NIHA! ❤️');
});