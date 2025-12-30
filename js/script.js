const text="Olá, eu sou Raul Xerinda";
let i=0;
const typing=document.getElementById("typing");

function type(){
 if(i<text.length){
  typing.textContent+=text.charAt(i);
  i++;
  setTimeout(type,100);
 }
}
type();

const fades=document.querySelectorAll('.fade');
window.addEventListener('scroll',()=>{
 fades.forEach(sec=>{
  const top=sec.getBoundingClientRect().top;
  if(top<window.innerHeight-100){
   sec.classList.add('show');
  }
 });
});

document.querySelectorAll('nav a').forEach(link=>{
 link.addEventListener('click',e=>{
  e.preventDefault();
  document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
 });
});
