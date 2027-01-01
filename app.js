const modal=document.getElementById('modalBackdrop'),title=document.getElementById('modalTitle'),desc=document.getElementById('modalDesc'),toast=document.getElementById('toast');
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
document.querySelectorAll('.service-card').forEach(card=>card.addEventListener('click',()=>{title.textContent=card.dataset.title;desc.textContent=card.dataset.desc;modal.hidden=false}));
function closeModal(){modal.hidden=true}document.getElementById('modalClose').onclick=closeModal;document.getElementById('modalOk').onclick=closeModal;modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.getElementById('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');showToast(document.body.classList.contains('light')?'লাইট মোড চালু হয়েছে':'ডার্ক মোড চালু হয়েছে')});
document.getElementById('langToggle').addEventListener('click',()=>showToast('ইংরেজি ভাষা সংস্করণটি ডেমোতে সক্রিয় নয়।'));
document.querySelectorAll('[data-toast]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showToast(el.dataset.toast)}));
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.target.value.trim();showToast(q?`“${q}” খোঁজার জন্য রেকর্ড ডেটাবেস সংযুক্ত করতে হবে।`:'অনুগ্রহ করে নাম বা নম্বর লিখুন।')}});
