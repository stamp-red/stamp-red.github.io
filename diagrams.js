/* Original schematic figures derived from the existing six research examples.
   No external artwork or synthetic telemetry. Each line is a literal figure. */
;(()=>{
  'use strict'
  const frame=(label,inner)=>`<svg class="research-diagram" viewBox="0 0 320 172" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
    <rect x=".5" y=".5" width="319" height="171" fill="none" stroke="#bcb4a8"/>
    <g fill="none" stroke="#151515" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`
  const t=(x,y,text,extra='')=>`<text x="${x}" y="${y}" fill="#151515" stroke="none" ${extra.includes('font-size')?'':'font-size="11"'} ${extra}>${text}</text>`
  const cell=(x,y,mark=false,dashed=false)=>`<rect x="${x}" y="${y}" width="24" height="24" stroke="${dashed?'#888888':'#151515'}" ${dashed?'stroke-dasharray="3 3"':''}/>${mark?`<circle cx="${x+12}" cy="${y+12}" r="5" fill="#EC3925" stroke="none"/>`:''}`
  const line=(x1,y1,x2,y2,extra='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" ${extra}/>`
  const diagrams={
    I:frame('Two logs each have one marked entry. Removing the oldest entry loses the first mark but preserves the second.',[
      t(18,24,'A · oldest'),cell(18,36,true),cell(48,36),cell(78,36),t(18,94,'B · newest'),cell(18,106),cell(48,106),cell(78,106,true),
      line(123,28,123,142,'stroke="#888888" stroke-dasharray="4 4"'),
      t(145,24,'After drop'),cell(145,36),cell(175,36),cell(205,36),t(251,53,'0'),cell(145,106),cell(175,106,true),cell(205,106),t(251,123,'1')
    ].join('')),
    II:frame('In AAC and ABC, either A in AAC can match the first A in ABC. Both C letters remain matched.',[
      t(18,24,'AAC'),t(18,150,'ABC'),
      [56,124,192].map((x,i)=>`<rect x="${x}" y="36" width="42" height="36"/>${t(x+21,59,['A','A','C'][i],'text-anchor="middle" font-size="17"')}`).join(''),
      [56,124,192].map((x,i)=>`<rect x="${x}" y="108" width="42" height="36"/>${t(x+21,131,['A','B','C'][i],'text-anchor="middle" font-size="17"')}`).join(''),
      line(77,72,77,108,'stroke="#EC3925" stroke-width="2"'),line(145,72,77,108,'stroke="#EC3925" stroke-dasharray="4 4" stroke-width="2"'),line(213,72,213,108,'stroke-width="2"')
    ].join('')),
    III:frame('Link expiry does not determine the contents of saved copies: two required copies, one possible copy.',[
      t(18,26,'Link expires'),line(18,42,302,42),line(160,32,160,52,'stroke="#EC3925" stroke-width="2"'),t(160,66,'expiry','text-anchor="middle"'),
      [40,122,204].map((x,i)=>`<path d="M${x} 91h37l10 10v41h-47z" ${i===2?'stroke="#888888" stroke-dasharray="4 3"':''}/><path d="M${x+37} 91v10h10" ${i===2?'stroke="#888888" stroke-dasharray="4 3"':''}/>${t(x+23,125,i===2?'?':'✓','text-anchor="middle" font-size="17"')}`).join(''),
      t(40,158,'required'),t(122,158,'required'),t(204,158,'possible')
    ].join('')),
    IV:frame('Two permission rules agree on five existing sites; they differ on a newly added sixth site.',[
      t(18,25,'Named sites'),t(18,96,'Folder grant'),
      [0,1,2,3,4,5].map(i=>cell(18+47*i,38,i<4,i===5)).join(''),
      [0,1,2,3,4,5].map(i=>cell(18+47*i,109,i<4||i===5)).join(''),
      [0,1,2,3,4,5].map(i=>t(30+47*i,80,String(i+1),'text-anchor="middle"')).join(''),
      t(30+47*5,155,'new','text-anchor="middle"')
    ].join('')),
    V:frame('In the paper’s example, paired ratings permit four to seven matches, whereas separate totals permit one to nine.',[
      t(18,26,'Paired ratings'),t(302,26,'4–7','text-anchor="end"'),t(18,105,'Separate totals'),t(302,105,'1–9','text-anchor="end"'),
      Array.from({length:9},(_,i)=>`<rect x="${18+i*32}" y="40" width="26" height="22" fill="${i>=3&&i<7?'#EC3925':'none'}" stroke="${i>=3&&i<7?'#EC3925':'#888888'}"/>`).join(''),
      Array.from({length:9},(_,i)=>`<rect x="${18+i*32}" y="119" width="26" height="22" fill="#EC3925" stroke="#EC3925"/>`).join(''),
      t(18,79,'min 4'),t(302,79,'max 7','text-anchor="end"'),t(18,158,'min 1'),t(302,158,'max 9','text-anchor="end"')
    ].join('')),
    VI:frame('Each heading alone has the same possibilities. A pair distinguishes repetition from switching.',[
      t(18,27,'Repeat'),t(180,27,'Switch'),line(160,15,160,157,'stroke="#888888"'),
      ...[[18,'A','A'],[18,'B','B'],[180,'A','B'],[180,'B','A']].map(([x,a,b],i)=>{
        const y=(i%2)*53+46
        return `<rect x="${x}" y="${y}" width="44" height="37"/><rect x="${x+71}" y="${y}" width="44" height="37"/>${t(x+22,y+24,a,'text-anchor="middle" font-size="18"')}${t(x+93,y+24,b,'text-anchor="middle" font-size="18"')}${line(x+44,y+19,x+71,y+19,'stroke="#EC3925" stroke-width="2"')}`
      })
    ].join(''))
  }
  window.stampDiagram=id=>diagrams[id]||''
})()
