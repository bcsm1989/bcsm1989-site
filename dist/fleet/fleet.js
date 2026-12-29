// ส่งต่อหน้าที่ย้ายไป everflo.app (Fleet, terms, privacy, delete-account) จำภาษาและช่องทางที่ลูกค้าเข้ามา
(function(){
  var p=location.pathname.split('/').filter(Boolean),q=new URLSearchParams(location.search),l=q.get('lang'),ch=p[1]||q.get('ch')||'';
  if(!l)try{l=localStorage.getItem('bcsm-lang');}catch(e){}
  if(!/^(fleet|terms|privacy|delete-account)$/.test(p[0]))return;
  location.replace('https://everflo.app'+(/^(en|zh|ja)$/.test(l)?'/'+l:'')+'/'+p[0]+'/'+(p[0]==='fleet'&&/^(line|fb|direct)$/.test(ch)?'?ch='+ch:'')+location.hash);
})();
