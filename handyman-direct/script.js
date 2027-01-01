(function(){
 // Change to true only after the contractor approves this preview.
 var formApproved=false;
 var f=document.getElementById('quote');
 document.querySelectorAll('[data-service]').forEach(function(a){
  a.addEventListener('click',function(){document.getElementById('project').value=a.getAttribute('data-service');});
 });
 f.addEventListener('submit',function(e){
  e.preventDefault();
  if(!formApproved)return;
  if(!f.reportValidity())return;
  var v=function(id){return document.getElementById(id).value.trim();};
  var body='Quote request\nName: '+v('name')+'\nPhone: '+v('phone')+(v('city')?'\nCity: '+v('city'):'')+'\nProject: '+v('project')+(v('message')?'\nMessage: '+v('message'):'');
  document.getElementById('copy-message').value=body;
  document.getElementById('copy-area').hidden=false;
  window.location.href="sms:+18017593773?\u0026body="+encodeURIComponent(body);
 });
 if(formApproved){
  var submit=f.querySelector('button[type="submit"]');
  submit.disabled=false;
  submit.removeAttribute('style');
 }
})();
