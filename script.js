document.getElementById('year').textContent = new Date().getFullYear();
  const items = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:0.12});
  items.forEach(el=>io.observe(el));
