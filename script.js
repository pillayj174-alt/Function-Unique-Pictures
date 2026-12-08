const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu')}));
document.getElementById('year').textContent=new Date().getFullYear();

const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealItems.forEach(item=>observer.observe(item));}else revealItems.forEach(item=>item.classList.add('visible'));

function enquiryText(){const f=new FormData(document.getElementById('booking-form'));return [
'Hello Function Unique Pictures, I would like to enquire about a photography booking.',
'',`Name: ${f.get('name')||'Not provided'}`,`Contact number: ${f.get('phone')||'Not provided'}`,`Enquiry type: ${f.get('service')||'Not specified'}`,`Event date: ${f.get('date')||'Not confirmed'}`,`Location: ${f.get('location')||'Not provided'}`,`Details: ${f.get('details')||'I would like to discuss the details.'}`
].join('\\n')}
const form=document.getElementById('booking-form');
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;window.open('https://wa.me/27786640399?text='+encodeURIComponent(enquiryText()),'_blank','noopener,noreferrer')});

// The owner's email address has not yet been supplied. Add it here when confirmed.
const BUSINESS_EMAIL='ADD_CONFIRMED_BUSINESS_EMAIL_HERE';
document.getElementById('email-booking').addEventListener('click',()=>{if(!form.reportValidity())return;if(BUSINESS_EMAIL==='ADD_CONFIRMED_BUSINESS_EMAIL_HERE'){alert('The business email address has not been confirmed yet. Please use WhatsApp, or add the owner’s email in script.js.');return;}window.location.href='mailto:'+BUSINESS_EMAIL+'?subject='+encodeURIComponent('Photography booking enquiry — Function Unique Pictures')+'&body='+encodeURIComponent(enquiryText())});
