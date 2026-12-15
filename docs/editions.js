/* Two independent identity studies. No analytics, font downloads, remote calls or persistence. */
(() => {
function artwork() {
  const sheet=(title,w,h,art)=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial,Helvetica,sans-serif"><title>${title}</title>${art}</svg>`;
  const box=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const text=(x,y,size,content,style='')=>`<text x="${x}" y="${y}" font-size="${size}" ${style}>${content}</text>`;
  const center='text-anchor="middle"';
  const mono='font-family="Courier New, monospace"';
  const serif='font-family="Georgia,Times New Roman,serif"';
  const scents=[
    {name:'BRUME',code:'01',ink:'#274a5b',paper:'#a8d2da',light:'#eaf3f3'},
    {name:'MOUSSE',code:'02',ink:'#364c36',paper:'#afbf91',light:'#f0f1e2'},
    {name:'AMBRE',code:'03',ink:'#693e2c',paper:'#e4a877',light:'#fff1e2'}
  ];
  // Original vector construction. The oval is a shape, not a typeface character.
  function ovraMark(x,y,s,fill='#161f23') {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" fill-rule="evenodd">
      <path d="M50 0C-16 0-16 100 50 100S116 0 50 0ZM50 3C100 3 100 97 50 97S0 3 50 3Z"/>
      <path d="M134 2H176V5H161L196 82L226 5H212V2H245V5H231L193 100H190L146 5H134Z"/>
      <path d="M281 2H323C367 2 370 42 333 49C353 53 353 93 376 95V98H363C337 98 342 51 321 51H309V95H323V98H281V95H296V5H281ZM309 5V48H321C350 48 351 5 321 5Z"/>
      <path d="M404 98V95H416L455 0H458L501 95H513V98H472V95H487L474 66H433L421 95H436V98ZM434 63H473L453 18Z"/>
    </g>`;
  }
  function ellipseStudy(s,stage) {
    const bands=Array.from({length:19},(_,n)=>
      `<ellipse transform="rotate(${-41+n*.9})" rx="${Math.round(155-n*3.8)}" ry="${Math.round(65+n*.83)}" stroke="${s.ink}" stroke-width="${n===0?2:1.1}" fill="none"/>`).join('');
    return `<g transform="translate(${stage?200:182} 310)">${bands}</g>`;
  }
  function sample(s) {
    return `<g fill="${s.ink}">${box(0,0,360,580,s.light)}
    ${ovraMark(72,54,.42,s.ink)}
    ${box(12,128,336,345,s.paper)}
    ${ellipseStudy(s,false)}
    ${text(28,543,42,s.code,serif)}${text(327,538,20,s.name,'letter-spacing="3" text-anchor="end"')}</g>`;
  }
  function sleeve(s) {
    // A real cut-out in the SVG: the underlying insert, not a painted oval, is visible.
    return `<g fill="${s.ink}"><path fill-rule="evenodd" fill="#fbfbf6" d="M0 0H400V625H0Z M66 429 C20 369 291 111 341 175 C394 244 118 496 66 429Z"/>
      ${ovraMark(65,48,.525)}
      ${text(200,540,26,s.name,center+' letter-spacing="7"')}
      ${text(200,584,17,'N° '+s.code,center+' '+serif)}
    </g>`;
  }
  function scentRange() {
    return sheet('OVRA / Discovery series',1400,788,box(0,0,1400,788,'#d9e2e4')+
      scents.map((s,i)=>`<g transform="translate(${75+i*425} 81)">
      ${box(9,12,400,625,'#b9c5c6')}<g transform="translate(20 20)">${sample(s)}</g>${sleeve(s)}</g>`).join(''));
  }
  function tryScent(i,openness) {
    const s=scents[i], travel=440*openness/100;
    const paper=sheet('OVRA / '+s.name+' / sleeve',400,625,sleeve(s));
    const card=sheet('OVRA / '+s.name+' / insert',360,580,sample(s));
    const stage=sheet('OVRA / '+s.name+' / sleeve and insert',1050,757,`
      ${box(0,0,1050,757,'#dce6e8')}
      <g transform="translate(${325-travel/2} 66)">
        ${box(13,17,400,625,'#bbcbd0')}
        <g transform="translate(${20+travel} 22)">${sample(s)}</g>
        ${sleeve(s)}
      </g>`);
    return {paper,card,stage,name:s.name.toLowerCase()};
  }

  const orange='#ff6e1a', black='#141912', bone='#f6f2dd', denim='#122537';
  function rivtMark(x,y,s,ink=black){
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${ink}" fill-rule="evenodd">
      <path d="M0 0H49Q84 0 84 34Q84 57 66 64L89 100H54L35 69H30V100H0ZM30 24V45H44Q54 45 54 34T44 24Z"/>
      <path d="M96 0H126V100H96ZM132 0H164L183 64L202 0H234L200 100H166ZM240 0H326V26H298V100H268V26H240Z"/>
      <path d="M339 22H427V45H339ZM339 60H427V83H339Z"/>
    </g>`;
  }
  const stateNames=['CHECKED IN','MENDING','READY','COLLECTED'];
  const messages=['KEEP THIS NUMBER','NO TRIP NEEDED','SHOW THIS NUMBER','REPAIR RETURNED'];
  const stitch=(x,y,w,h,ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${ink}" stroke-width="3" stroke-dasharray="13 8"/>`;
  function patch() {
    return sheet('RIVT / woven patch and care strip',1400,788,`
      ${box(0,0,1400,788,denim)}
      <g transform="translate(60 211)">${box(0,0,836,356,orange)}${stitch(17,17,802,322,black)}
      ${rivtMark(58,90,1.68)}</g>
      <g transform="translate(970 56)">${box(0,0,360,676,bone)}
      ${stitch(15,15,330,646,black)}${rivtMark(47,60,.625)}
      ${text(45,207,27,'REPAIR RECORD',mono)}
      ${box(45,235,270,4,black)}
      <g transform="translate(55 281)" fill="none" stroke="${black}" stroke-width="4">
      <path d="M89 0L39 21L0 151L45 160L65 87V187H185V87L205 160L250 151L211 21L161 0L125 41Z"/>
      <path d="M125 41V187M65 87L39 21M185 87L211 21M65 169H185M78 66H110V101H78ZM141 66H173V101H141Z"/>
      <path d="M201 112L237 103M204 126L240 117" stroke="${orange}" stroke-width="9"/>
      </g>
      ${text(45,531,22,'LEFT ELBOW',mono)}
      ${text(45,569,22,'DOUBLE BAR TACK',mono)}
      ${box(45,596,270,9,black)}${box(45,614,270,9,black)}
      </g>`);
  }
  function job(state,number,size) {
    const tag=sheet('RIVT / repair tag '+number,600,540,`
      <path fill="${orange}" fill-rule="evenodd" d="M0 0H600V540H0ZM55 50a18 18 0 1 0 36 0a18 18 0 1 0 -36 0"/>
      ${rivtMark(353,35,.49)}
      ${text(33,151,22,'REPAIR NO.',mono)}
      ${text(23,318,198,number,'font-weight="900" letter-spacing="-9"')}
      ${box(33,350,534,4,black)}
      ${text(33,403,26,'DENIM JACKET / '+size,mono)}
      ${text(33,448,26,'LEFT ELBOW',mono)}
      ${text(33,495,26,'DOUBLE BAR TACK',mono)}
      ${box(439,406,126,27,black)}${box(439,454,126,27,black)}`);
    const display=sheet('RIVT / '+number+' / '+stateNames[state],600,540,`
      ${box(0,0,600,540,black)}
      ${rivtMark(36,35,.49,orange)}
      <g fill="${bone}">
      ${text(567,73,24,'NO. '+number,mono+' text-anchor="end"')}
      ${text(31,223,stateNames[state].length>10 ? 71:80,stateNames[state],'font-weight="900" letter-spacing="-2"')}
      ${text(36,282,25,messages[state],mono)}
      ${Array.from({length:4},(_,i)=>box(36+i*134,370,122,29,i<=state?orange:'#4b4e45')).join('')}
      ${text(36,472,26,'0'+(state+1)+' / 04',mono)}
      ${text(567,472,26,size+' / LEFT ELBOW',mono+' text-anchor="end"')}</g>`);
    return {tag,display};
  }
  return {scentRange,tryScent,patch,job,scents};
}
  const {tryScent,job}=artwork();
  const el=id=>document.getElementById(id);
  const english=document.documentElement.lang==='en';
  const selected=name=>Number(document.querySelector('input[name="'+name+'"]:checked').value);
  function save(name,art) {
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([art],{type:'image/svg+xml;charset=utf-8'}));
    a.href=url;
    a.download=name+'.svg';
    document.body.append(a);
    a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),15000);
  }
  let fragrance,repair;
  function refreshFragrance(){
    const n=selected('scent');
    const value=Number(el('withdraw').value);
    fragrance=tryScent(n,value);
    el('sleeve-preview').innerHTML=fragrance.stage;
    el('withdraw-label').textContent=value+'%';
    el('withdraw').setAttribute('aria-valuetext',value+'%');
    el('scent-caption').textContent='0'+(n+1)+' · '+fragrance.name.toUpperCase();
  }
  document.querySelectorAll('[name=scent]').forEach(input=>input.onchange=refreshFragrance);
  el('withdraw').oninput=refreshFragrance;
  el('sleeve-save').onclick=()=>save('ovra-'+fragrance.name+'-sleeve',fragrance.paper);
  el('card-save').onclick=()=>save('ovra-'+fragrance.name+'-card',fragrance.card);
  refreshFragrance();
  const jobNumber=el('job-no');
  function refreshJob(){
    const state=selected('job-stage'), number=jobNumber.value;
    const valid=/^[0-9]{4}$/.test(number);
    jobNumber.setAttribute('aria-invalid',String(!valid));
    el('job-error').hidden=valid;
    el('tag-save').disabled=el('display-save').disabled=!valid;
    const sample=valid?number:'----';
    const size=['S','M','L','XL'][el('size').selectedIndex] || 'M';
    repair=job(state,sample,size);
    el('tag-preview').innerHTML=repair.tag;
    el('display-preview').innerHTML=repair.display;
    const labels=english?['Checked in','Mending','Ready for pickup','Collected']:['已收件','修补中','可取件','已交还'];
    el('job-caption').textContent=sample+' / '+size+' / '+labels[state];
  }
  jobNumber.oninput=refreshJob;
  el('size').onchange=refreshJob;
  document.querySelectorAll('[name=job-stage]').forEach(input=>input.onchange=refreshJob);
  el('tag-save').onclick=()=>save('rivt-'+jobNumber.value+'-tag',repair.tag);
  el('display-save').onclick=()=>save('rivt-'+jobNumber.value+'-status-'+(selected('job-stage')+1),repair.display);
  refreshJob();
})();
