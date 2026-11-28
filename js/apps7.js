// Inherent Store: магазин приложений InherentOS 2. Здесь скачиваются все приложения, кроме встроенных.
function store(){
  const CATALOG=[
    ['word','📘','Word','Текстовый редактор для документов (.doc)'],
    ['excel','📗','Excel','Электронные таблицы (.csv)'],
    ['ppt','📙','PowerPoint','Презентации (.slides)'],
    ['paint','🎨','Paint','Рисование и редактирование картинок'],
    ['calc','🧮','Калькулятор','Простой калькулятор'],
    ['term','⌨️','Терминал','Командная строка InherentOS'],
    ['snake','🐍','Змейка','Классическая игра'],
    ['mines','💣','Сапёр','Классическая игра']];
  const b=el(`<div class="set"><h3>🛍️ Inherent Store</h3><p class="dim">Скачивай приложения для InherentOS 2. Установленные приложения появятся на рабочем столе и в меню «Пуск».</p><div class="stlist"></div></div>`),list=$('.stlist',b);
  function draw(){const ins=getInstalled();
    list.innerHTML=CATALOG.map(a=>{const has=ins.includes(a[0]);
      return `<div class="stit"><b>${a[1]}</b><div class="stinfo"><div class="stname">${esc(a[2])}</div><div class="dim">${esc(a[3])}</div></div><button data-id="${a[0]}" data-do="${has?'rm':'add'}">${has?'Удалить':'Скачать'}</button></div>`}).join('')}
  b.onclick=async e=>{const id=e.target.dataset.id;if(!id)return;const btn=e.target,ins=getInstalled();
    if(btn.dataset.do==='add'){btn.disabled=true;btn.textContent='Загрузка…';await sleep(900);setInstalled([...ins,id])}
    else{if(!confirm('Удалить приложение с рабочего стола? Файлы останутся.'))return;setInstalled(ins.filter(x=>x!==id))}
    draw()};
  draw();openWin('Inherent Store',520,440,b);
}
