/* All artwork is local. Generated SVG contains only paths, shapes and live text. */
(() => {
  const el = id => document.getElementById(id);
  const en = document.documentElement.lang === 'en';
  const tr = (zh, english) => en ? english : zh;
  const svg = (width, height, title, art) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${title}" font-family="Arial,Helvetica,sans-serif"><title>${title}</title>${art}</svg>`;
  const save = (name, markup) => {
    const url = URL.createObjectURL(new Blob([markup], {type:'image/svg+xml;charset=utf-8'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = name + '.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  };

  // 01: One hinge, one fold sequence. Nothing animates until a visitor plays it.
  const duration = 4200;
  const motion = el('motion-art'), play = el('motion-toggle'), seek = el('motion-seek');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, last, frame;
  function drawFold() {
    const t = Number(seek.value) / 1000;
    const e = (1 - Math.cos(t * Math.PI)) / 2;
    const word = t < .33 ? 'Dawn' : t < .66 ? 'Noon' : 'Dusk';
    const fold = n => {
      const x = 1360 - 900*n + 300*n*n + 150*n**5;
      const y = 562 - (.23 + .77*e) * (585*n + 52*Math.sin(n*2*Math.PI) - 80*n*n);
      return [x.toFixed(1), y.toFixed(1)];
    };
    const leaves = Array.from({length:38}, (_,i) => {
      const a=fold(i/38), b=fold((i+.42)/38), c=fold((i+1)/38);
      const edge=(602-42*i/38).toFixed(1);
      const l=0.48+0.5*Math.sin(Math.PI*(i+2)/42);
      return `<g opacity="${l.toFixed(2)}">
        <path d="M${edge} 564L${a} L${b[0]-9} ${+b[1]+8}Z" fill="url(#shadow)" />
        <path d="M${edge} 564L${b[0]-9} ${+b[1]+8} L${c}Z" fill="url(#light)" />
        <path d="M${edge} 564L${a}" stroke="#ffdfa2" stroke-width="1.5"/></g>`;
    }).join('');
    frame = svg(1440,640, 'PLIIO / ' + word,`
      <defs>
        <radialGradient id="night" cx="53%" cy="90%" r="64%"><stop stop-color="#9c4422"/><stop offset=".58" stop-color="#421819"/><stop offset="1" stop-color="#270d14"/></radialGradient>
        <linearGradient id="light" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#fff5bc"/><stop offset=".56" stop-color="#f6cb79"/><stop offset="1" stop-color="#fce4ad"/></linearGradient>
        <linearGradient id="shadow" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffcd77"/><stop offset=".6" stop-color="#a54d24"/><stop offset="1" stop-color="#833f30"/></linearGradient>
      </defs>
      <rect width="1440" height="640" fill="url(#night)"/>
      <g color="#fceaca" transform="translate(66 66) scale(.78)"><path d="M0 180V0h42Q91 0 91 53T42 106H2 M110 0v180h73 M205 0v180 M236 0v180" fill="none" stroke="currentColor" stroke-width="7"/><ellipse cx="339" cy="90" rx="75" ry="92" fill="none" stroke="currentColor" stroke-width="7"/></g>
      <text x="66" y="455" font-size="20" fill="#eed3ac" letter-spacing="4">FOLD STUDIES</text>
      <text x="64" y="557" font-family="Georgia, serif" font-size="88" letter-spacing="-4" fill="#fceaca">${word}</text>
      <g id="folds">${leaves}</g>
      <path d="M557 565H1366" stroke="#ffcf91" stroke-width="2"/>
      <path d="M557 571H1366" stroke="#160c0a" stroke-width="9"/>`);
    motion.innerHTML=frame;
    el('motion-clock').textContent=(t*duration/1000).toFixed(1)+' / 4.2 s';
    seek.setAttribute('aria-valuetext', word+' · '+el('motion-clock').textContent);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    play.textContent = reduced.matches ? tr('下一帧','Next pose') :
      (+seek.value===0 || +seek.value===1000 ? tr('播放一次','Play once') : tr('继续播放','Resume'));
  }
  function tick(time) {
    seek.value = Math.min(1000, (time - last) * 1000 / duration);
    drawFold();
    if (+seek.value >= 1000) stop();
    else raf=requestAnimationFrame(tick);
  }
  play.onclick = () => {
    if (raf) return stop();
    if (reduced.matches) {
      seek.value = +seek.value >= 1000 ? 0 : +seek.value<500 ? 500 : 1000;
      return drawFold();
    }
    if (+seek.value>=1000) seek.value=0;
    play.textContent=tr('暂停','Pause');
    last=performance.now()-Number(seek.value)*duration/1000;
    raf=requestAnimationFrame(tick);
  };
  seek.oninput=()=>{stop(); drawFold();};
  el('motion-save').onclick=()=>{stop(); save('pliio-'+seek.value,frame);};
  document.addEventListener('visibilitychange',()=>{if(document.hidden) stop();});
  reduced.addEventListener('change',stop);
  stop();drawFold();

  // 02: The central silhouette stays the same across three different cuts.
  function cutFruit(n,ink,pulp,name) {
    const w=(248*Math.sin(Math.PI/n)).toFixed(1);
    const slices=Array.from({length:n},(_,i)=>`<path transform="rotate(${i*360/n})" d="M-9-170Q0-152 9-170L${w}-245Q${+w+8}-257 ${+w-1}-267Q0-296 -${+w-1}-267Q-${+w+8}-257 -${w}-245Z"/>`).join('');
    return `<circle r="318" fill="${ink}"/><circle r="303" fill="#fff2cf"/>
      <g fill="${pulp}">${slices}</g>
      <circle r="176" fill="#fff2cf"/><circle r="166" fill="${ink}"/>
      <g fill="#fff2cf" transform="translate(0 -15) scale(.91)"><path d="M-119-86 Q-116-103-92-103L-17-103 Q17-103 4-83L-55-34L-27-39Q7-44-4-19Q-8-5-25-5H-116Q-142-8-125-26L-66-73L-101-69Q-127-66-119-86ZM16-84Q20-104 39-104H51Q69-100 62-83L49-48Q42-33 58-35Q69-36 73-50L88-91Q95-107 116-103Q138-101 128-77L114-40Q99-5 50-5Q-10-5 4-46Z"/><g transform="translate(0 105)"><path d="M-119-86 Q-116-103-92-103L-17-103 Q17-103 4-83L-55-34L-27-39Q7-44-4-19Q-8-5-25-5H-116Q-142-8-125-26L-66-73L-101-69Q-127-66-119-86ZM16-84Q20-104 39-104H51Q69-100 62-83L49-48Q42-33 58-35Q69-36 73-50L88-91Q95-107 116-103Q138-101 128-77L114-40Q99-5 50-5Q-10-5 4-46Z"/></g></g>
      <text y="114" fill="#fff2cf" font-size="18" font-weight="bold" letter-spacing="1" text-anchor="middle">${name}</text>`;
  }
  let range;
  function drawFruit() {
    const mono=el('mono').checked;
    const fruit = [[8,'#cd211c','#f65118','BLOOD ORANGE'],[10,'#155439','#70a628','LIME'],[12,'#c11751','#f75278','PINK GRAPEFRUIT']];
    range=svg(2130,740,'ZUZU / Blood orange, lime and pink grapefruit',
      `<rect width="2130" height="740" fill="${mono?'#ede9df':'#88e3db'}"/>`+
      fruit.map(([n,ink,pulp,name],i)=>`<g id="fruit-${n}" transform="translate(${367+698*i} 370)">${cutFruit(n,mono?'#191917':ink,mono?'#191917':pulp,name)}</g>`).join(''));
    el('fruit-art').innerHTML=range;
  }
  el('mono').onchange=drawFruit;
  el('fruit-save').onclick=()=>save(el('mono').checked?'zuzu-ink':'zuzu-flavours',range);
  drawFruit();

  // 03: One route definition drives the sign face, pass and detached stub.
  const mark = '<path fill="currentColor" fill-rule="evenodd" d="M0 0H81V37H37V96H75V132H37V197H81V234H0Z M98 0H147Q190 0 190 47V82Q190 106 175 111Q193 118 193 145V186Q193 234 148 234H98Z M135 36H142Q153 36 153 50V81Q153 95 142 95H135Z M135 129H142Q156 129 156 145V181Q156 198 142 198H135Z M210 0H259Q302 0 302 47V82Q302 106 287 111Q305 118 305 145V186Q305 234 260 234H210Z M247 36H254Q265 36 265 50V81Q265 95 254 95H247Z M247 129H254Q268 129 268 145V181Q268 198 254 198H247Z"/>';
  const wave = 'M0 0Q75-45 148-10T310-8T453 8T604 20T756-6T882-3T1015-1T1220-12';
  const routeList = [
    {name:'EAST PIER',zh:'东码头',left:false},
    {name:'WEST PIER',zh:'西码头',left:true},
    {name:'WEST BREAKWATER',zh:'西防波堤',left:true}
  ];
  const blue='#0628aa', chartreuse='#e9ff14', ivory='#fafaf3';
  const logo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" color="${ivory}">${mark}</g>`;
  const arrow=(x,y,s,left)=>`<g transform="translate(${x} ${y}) scale(${s})"><path transform="${left?'translate(132 0) scale(-1 1)':'translate(0 0)'}" fill="none" stroke="${chartreuse}" stroke-width="17" d="M0 0H132M76-51L132 0L76 51"/></g>`;
  const contours = (y) => `<path transform="translate(0 ${y})" d="${wave}V-${y}H0Z" fill="${blue}"/>
      <g fill="none" stroke="${chartreuse}" stroke-width="3">${[84,65,45,25].map(gap=>`<path transform="translate(0 ${y-gap})" d="${wave}"/>`).join('')}</g>`;
  const label=(x,y,size,words,heavy=true)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${ivory}" font-weight="${heavy?'700':'400'}">${words}</text>`;
  let sign,full,stub,route;
  function drawSet(){
    route=routeList[Number(document.querySelector('input[name="route"]:checked').value)];
    const split=route.name.length>10;
    const facing=route.left?'left':'right';
    const caption=route.name+' / '+facing;
    sign=svg(1220,740,'EBB / '+caption,
      contours(662)+logo(50,50,1.6)+arrow(844,255,2.1,route.left)+label(55,520,72,route.name));
    const site=`<defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#bcd3d9"/><stop offset="1" stop-color="#f2f3e6"/></linearGradient>
      <linearGradient id="pool" x2="0" y2="1"><stop stop-color="#a3b1ad"/><stop offset="1" stop-color="#cdc9b7"/></linearGradient>
      <clipPath id="water">${Array.from({length:33},(_,i)=>`<rect x="${80+Math.sin(i)*17}" y="${590+i*6}" width="880" height="${1.5+2*Math.cos(i*.2)**2}"/>`).join('')}</clipPath>
    </defs>
    <rect width="1024" height="790" fill="url(#sky)"/>
    <path fill="#a2b5b5" d="M0 473L325 448L535 462L767 448L1024 455V540H0Z"/>
    <rect y="480" width="1024" height="310" fill="url(#pool)"/>
    <path fill="#ddd9c8" d="M0 493H1024V498L141 510L869 519L81 540H0ZM0 582L758 551L512 574L1024 579V591L315 585L0 604Z"/>
    <path fill="#eff3e6" d="M0 623L519 597L855 607L391 609ZM324 655L1024 620V634ZM1024 752L844 760L1024 725Z"/>
    <path stroke="${blue}" stroke-width="14" d="M200 421V589M824 421V580" />
    <g transform="translate(146 52) scale(.60)">${sign}</g>
    <g clip-path="url(#water)" opacity=".7"><path stroke="${blue}" stroke-width="11" d="M201 589L198 721M825 580L821 721"/><g transform="translate(146 1116) scale(.60 -.60)">${sign}</g></g>
    <path d="M831 42Q841 40 849 47Q853 41 868 38M876 69Q883 66 889 71Q898 65 906 65" fill="none" stroke="#6e7b78" stroke-width="2"/>`;
    el('placed').innerHTML=svg(1024,790,'EBB / '+caption+' / scene study',site).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');

    const stubLabel=split?label(980,155,22,'WEST')+label(980,184,22,'BREAKWATER'):label(980,176,29,route.name);
    const copy=logo(980,44,.33)+label(1145,68,19,'0248',false)+stubLabel+arrow(1014,270,1,route.left);
    const ground=contours(461);
    const main=logo(42,45,1.18)+label(467,67,29,'LOW TIDE')+label(467,104,29,'ARTS FESTIVAL')+
      label(770,67,20,'PASS / 0248',false)+label(467,305,split?23:30,route.name)+arrow(756,270,1,route.left);
    full=svg(1220,528,'EBB / '+caption+' / 0248',ground+main+copy+
      '<path d="M954 0V510" stroke="#d7e3e4" stroke-width="2" stroke-dasharray="9 9"/>');
    stub=svg(266,528,'EBB / stub / '+caption+' / 0248',`<g transform="translate(-954 0)">${ground}${copy}</g>`);
    el('pass-art').innerHTML=full;
    el('stub-art').innerHTML=stub;
    el('route-caption').textContent=(en?route.name:route.zh)+(route.left?' ←':' →')+'  /  0248';
  }
  document.querySelectorAll('input[name="route"]').forEach(r=>r.onchange=drawSet);
  el('sign-save').onclick=()=>save('ebb-sign-'+route.name.toLowerCase().replaceAll(' ','-'),sign);
  el('pass-save').onclick=()=>save('ebb-pass-'+route.name.toLowerCase().replaceAll(' ','-'),full);
  el('stub-save').onclick=()=>save('ebb-stub-'+route.name.toLowerCase().replaceAll(' ','-'),stub);
  el('logo-save').onclick=()=>save('ebb-wordmark',svg(365,294,'EBB / wordmark',`<g transform="translate(30 30)" color="${blue}">${mark}</g>`));
  drawSet();
})();
