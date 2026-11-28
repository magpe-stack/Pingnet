let timer;
export function savedFeedback(message='Registro salvo') {
  let node=document.getElementById('save-feedback');
  if(!node){node=document.createElement('div');node.id='save-feedback';node.setAttribute('role','status');node.setAttribute('aria-live','polite');node.setAttribute('aria-atomic','true');document.body.append(node);}
  clearTimeout(timer);
  node.textContent='✓ '+message;
  node.classList.add('visible');
  timer=setTimeout(()=>{node.classList.remove('visible');node.textContent='';},3000);
}
