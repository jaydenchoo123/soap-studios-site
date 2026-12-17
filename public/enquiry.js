import { enquiryConfig } from "./enquiry-config.js";
import { submitEnquiry } from "./enquiry-transport.js";

const configuration={property:['Condominium / Apartment','Terrace house','Semi-D','Bungalow','Commercial property','Not sure yet'],intent:['A complete renovation','Selected rooms or areas','Design and furnishing','Work in phases','Not sure yet'],investment:['Under RM 100,000','RM 100,000–150,000','RM 150,000–250,000','RM 250,000 and above','Not sure yet']};
Object.entries(configuration).forEach(([key,options])=>{const group=document.getElementById(key+'-options');options.forEach(text=>{const label=document.createElement('label');label.className='choice';const input=document.createElement('input');input.type='radio';input.name=key;input.value=text;label.append(input,document.createTextNode(text));group.append(label)})});
let sending=false; let current=0;const sections=[...document.querySelectorAll('[data-step]')],form=document.getElementById('enquiry'),error=document.getElementById('error');
function show(n){current=n;sections.forEach((s,i)=>s.hidden=i!==n);error.hidden=true;document.getElementById('progress').style.width=((n+1)/5*100)+'%';sections[n].querySelector('h1').focus();window.scrollTo(0,0)}
function fail(message){error.textContent=message;error.hidden=false}
document.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>{if(current<3&&!sections[current].querySelector('input:checked')){fail('Please select an option to continue.');return}show(current+1)}));document.querySelectorAll('.back').forEach(b=>b.addEventListener('click',()=>show(current-1)));
form.addEventListener('submit',async e=>{e.preventDefault();if(current!==4||sending)return;error.hidden=true;const name=form.elements.name,phone=form.elements.phone,email=form.elements.email;if(!name.value.trim()){fail('Please enter your name.');name.focus();return}if(!/^[+\d\s().-]+$/.test(phone.value)||phone.value.replace(/\D/g,'').length<7||phone.value.replace(/\D/g,'').length>15){fail('Please enter a valid contact number, including your area or country code.');phone.focus();return}if(!email.validity.valid){fail('Please check your email address, or leave it blank.');email.focus();return}sending=true; const button=document.getElementById('submit');button.disabled=true;button.textContent='Sending…';form.setAttribute('aria-busy','true');
try { await submitEnquiry(new FormData(form), enquiryConfig); form.hidden=true;document.getElementById('confirmation').hidden=false;document.querySelector('#confirmation h1').focus();window.scrollTo(0,0) }
catch { fail('We could not confirm your enquiry was received. Please try again, or contact jaydenchoo.soap@gmail.com.'); }
finally { sending=false;button.disabled=false;button.textContent='Request a private consultation';form.removeAttribute('aria-busy'); }});
document.getElementById('restart').addEventListener('click',()=>{form.reset();form.hidden=false;document.getElementById('confirmation').hidden=true;show(0)});document.querySelector(".review").hidden=enquiryConfig.submissionEnabled;
document.getElementById("preview-confirmation").hidden=enquiryConfig.submissionEnabled;
if(enquiryConfig.submissionEnabled) document.getElementById("restart").textContent="Start another enquiry";
document.getElementById("enquiry-loading").hidden=true;
form.hidden=false;
show(0);
