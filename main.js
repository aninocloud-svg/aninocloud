const $=id=>document.getElementById(id);
const contact=window.CONTACT||{};
$('year').textContent=new Date().getFullYear();
const menu=$('menu-toggle'),nav=$('primary-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}));
const whatsapp=String(contact.whatsapp||'').replace(/\D/g,'');
const email=String(contact.email||'').trim();
if(whatsapp)$('direct-whatsapp').href='https://wa.me/'+whatsapp;else $('direct-whatsapp').hidden=true;
if(email)$('direct-email').href='mailto:'+email;else $('direct-email').hidden=true;
const selected=new Set(),choices=$('service-choices');
choices.addEventListener('click',e=>{const b=e.target.closest('button.choice');if(!b)return;const v=b.textContent.trim();if(selected.has(v))selected.delete(v);else selected.add(v);b.setAttribute('aria-pressed',String(selected.has(v)))});
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{const v=link.dataset.service.toLowerCase();const b=[...choices.children].find(x=>v.includes(x.textContent.toLowerCase().split(/[ /]/)[0])||x.textContent.toLowerCase().includes(v.split(' ')[0]));if(b){selected.add(b.textContent.trim());b.setAttribute('aria-pressed','true')}}));
$('contact-form').addEventListener('submit',e=>{e.preventDefault();const name=$('name').value.trim();if(!name){$('form-note').textContent='Please add your name so we know who is contacting us.';$('name').focus();return}
const company=$('company').value.trim(),details=$('details').value.trim();
const lines=['Hello Anino Cloud,','', 'I would like to discuss a project.',selected.size?'Service: '+[...selected].join(', '):'', 'Name: '+name,company?'Company: '+company:'',details?'Project details: '+details:''].filter(Boolean);
const message=lines.join('\n');
if(whatsapp){window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener');$('form-note').textContent='WhatsApp opened in a new tab. Review your message and send when ready.'}
else if(email){window.location.href='mailto:'+email+'?subject='+encodeURIComponent('Project enquiry — Anino Cloud')+'&body='+encodeURIComponent(message);$('form-note').textContent='Your email app should open with the enquiry prepared.'}
else $('form-note').textContent='Contact details are not configured yet. Please contact the site owner.'});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const link=nav.querySelector('a[href="#'+entry.target.id+'"]');nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a===link))}}),{rootMargin:'-35% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s))}
