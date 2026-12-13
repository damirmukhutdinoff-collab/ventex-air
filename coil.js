// Schematic perspectives. The face dimensions and row counts use catalogue data.
// Pipe positions, casing depth, hardware and colours are illustrative.
export function coil(x){
 const s=x.specs
 const square=s['H и B, мм']
 const w=Number(s['L, мм']||s['B, мм']||square),h=Number(s['H, мм']||square)
 const steam=!s['L, мм'],depth=60+(Number(s['Количество рядов теплообменника'])||3)*46
 const d=depth*.62,drop=w*.15,rise=d*.54
 const m=Math.max(w,h)*.025
 const W=w+72+d,H=h+72
 const rows=Number(s['Количество рядов теплообменника'])
 const count=rows?Math.ceil(+s['Количество теплообменных трубок']/rows):Math.round(w/42)
 const step=(steam?w:h)/count
 const grid=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const hole=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#667480" stroke="#fafcfd" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#293947"/>`
 const side=`<rect x="0" width="${d}" height="${H}" fill="url(#side)"/><path d="M6 0V${H} M${d-7} 0V${H}" stroke="#506271" stroke-width="3"/>`
 const nozzle=`<g transform="scale(${Math.max(.7,Math.min(1,Number(s['dy, мм']||40)/42))})"><rect y="-30" width="88" height="60" fill="url(#blue)"/><ellipse cx="77" rx="28" ry="61" fill="#134169"/><ellipse cx="88" rx="28" ry="61" fill="#216799" stroke="#a5bfd4" stroke-width="2"/><ellipse cx="88" rx="14" ry="30" fill="#0c2338"/>${grid(8,i=>`<ellipse cx="${88+22*Math.sin(i*.7854)}" cy="${47*Math.cos(i*.7854)}" rx="2.5" ry="5" fill="#142738"/>`)}</g>`
 const p=steam?120:15
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-46-m} ${-40-rise-p-m} ${W+110+2*m+(steam?0:80)} ${H+drop+rise+2*p+2*m+30}">
 <defs>
 <linearGradient id="skin" x2=".75" y2="1"><stop stop-color="#8f9da8"/><stop offset=".29" stop-color="#eff2f1"/><stop offset=".62" stop-color="#a4afb7"/><stop offset=".88" stop-color="#e7eaeb"/><stop offset="1" stop-color="#9ba8b6"/></linearGradient>
 <linearGradient id="side"><stop stop-color="#475765"/><stop offset=".23" stop-color="#768899"/><stop offset=".75" stop-color="#acb9c3"/><stop offset="1" stop-color="#6a7885"/></linearGradient>
 <linearGradient id="tube" x2="0" y2="1"><stop stop-color="#343d47"/><stop offset=".33" stop-color="#b6c6d2"/><stop offset=".5" stop-color="#8395a5"/><stop offset="1" stop-color="#162736"/></linearGradient>
 <linearGradient id="blue" x2="0" y2="1"><stop stop-color="#062f50"/><stop offset=".25" stop-color="#438fc7"/><stop offset=".5" stop-color="#045592"/><stop offset="1" stop-color="#052441"/></linearGradient>
 <pattern id="pitch" width="6" height="30" patternUnits="userSpaceOnUse"><path d="M2 0V30" stroke="#141d25" stroke-opacity=".5" stroke-width="2"/></pattern>
 <pattern id="coil" width="30" height="${step}" patternUnits="userSpaceOnUse"><rect width="30" height="${step}" fill="#142534"/><rect width="30" height="${step*.93}" fill="url(#tube)"/><rect width="30" height="${step}" fill="url(#pitch)"/></pattern>
 </defs>
 <g transform="matrix(1 .15 0 1 0 0)">
 <path d="M-36 -36l${d} ${-rise-d*.15}h${w+72}l-${d} ${rise+d*.15}z" fill="url(#skin)" stroke="#6d8296" stroke-width="2"/>
 <g transform="translate(${w+36},-36) matrix(1 -.69 0 1 0 0)">${side}</g>
 <rect x="-36" y="-36" width="${w+72}" height="${H}" fill="url(#skin)" stroke="#8c9ca8" stroke-width="3"/>
 <g transform="${steam?'translate('+w+',0) rotate(90)':'translate(0,0)'}"><rect width="${steam?h:w}" height="${steam?w:h}" fill="url(#coil)" stroke="#5b6670" stroke-width="6"/></g>
 <path d="M0 ${h}V0H${w}" fill="none" stroke="#3b4856" stroke-width="8"/>
 ${grid(2,i=>grid(Math.ceil(w/195)+1,j=>hole(j*w/Math.ceil(w/195),i?h+18:-18)))}
 ${grid(2,i=>grid(Math.ceil(h/195)+1,j=>hole(i?w+18:-18,j*h/Math.ceil(h))))}
 </g>
 ${steam?`<g transform="translate(${w/2+d/2} ${drop/2-rise/2-34}) rotate(-90)">${nozzle}</g><g transform="translate(${w/2+d/2} ${drop/2-rise/2+h+35}) rotate(90)">${nozzle}</g>`:grid(2,i=>`<g transform="translate(${w+35+d*.52} ${drop-rise*.52+(i?h-60:60)}) rotate(9)">${nozzle}</g>`)}
 </svg>`
}
