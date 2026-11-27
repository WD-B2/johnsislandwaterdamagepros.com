(function(){
var BP=768;
var burger=document.querySelector('.burger');
var drawer=document.getElementById('drawer');
function setOpen(open){
 if(!burger||!drawer)return;
 drawer.classList.toggle('open',open);
 burger.setAttribute('aria-expanded',open?'true':'false');
 burger.textContent=open?'Close':'Menu';
 document.documentElement.style.overflow=open?'hidden':'';
}
if(burger&&drawer){
 burger.addEventListener('click',function(){setOpen(!drawer.classList.contains('open'));});
 window.addEventListener('resize',function(){if(window.innerWidth>BP)setOpen(false);});
}
var items=document.querySelectorAll('.faq-item');
items.forEach(function(it){
 var q=it.querySelector('.faq-q');var a=it.querySelector('.faq-a');
 if(!q||!a)return;
 q.addEventListener('click',function(){
  var open=it.classList.toggle('open');
  q.setAttribute('aria-expanded',open?'true':'false');
  a.style.maxHeight=open?a.scrollHeight+'px':'0px';
 });
});
var dd=document.querySelectorAll('.has-drop>button');
dd.forEach(function(b){b.addEventListener('click',function(){
 var m=b.nextElementSibling;var o=b.getAttribute('aria-expanded')==='true';
 b.setAttribute('aria-expanded',o?'false':'true');
});});
})();
