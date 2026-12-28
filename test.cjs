const assert=require('node:assert')
const html=require('node:fs').readFileSync(__dirname+'/dist/index.html','utf8')
const ok={},cancel={}
const nodes={dialog:{
 querySelector:k=>k==='.cta'?ok:cancel,
 showModal(){this.open=true},close(){this.open=false}
}}
const document={querySelectorAll:()=>[],documentElement:{},body:{classList:{toggle(){}}},querySelector:k=>nodes[k]??={focus(){}}}
const navigator={onLine:true},localStorage={},scrollTo=()=>{}
eval(html.split('<script>')[1].split('</script>')[0]+`
function see(x){assert($('main').innerHTML.includes(x),x)}
search();see('08:10');see('09:35');pick(0);go(4);see('12 − 4 = 8');back();activate();see('08:40');go(6);see('NOVO');go(7);see('−2 min');go(8);see('09:25');alt=2;assert(!s.trip.alt);confirmAlt();see('09:45');s.en=true;render();see('Alternative confirmed');s.off=true;render();see('Offline');go(3);see('09:45');s.off=s.en=false;qFinish();go(1);search();pick(1);activate();see('09:35');go(6);see('Sem alertas');go(1);s.a=s.b;search();see('diferente');s.a=0;s.arr=true;search();see('07:10')

function absent(x){assert(!$('main').innerHTML.includes(x),x)}
qFinish();s.arr=false;go(1);see('aria-pressed="true"')
s.b=0;search();see('aria-describedby="error"')
s.b=1;search();pick(0);s.off=true;render();absent('Selecionar viagem')
go(4);see('Informação insuficiente');absent('Margem adequada · 8')
s.off=false;back();replaceTrip()
assert($('header').innerHTML.includes('1 por ler'))
assert($('header').innerHTML.includes('aria-current="true"'))
s.off=true;render();see('08:22');see('08:40');see('08:30')
go(3);see('Última previsão');go(4);see('Informação insuficiente')
s.off=false;go(5);finishTrip();cancel.onclick();assert(s.trip.late&&!s.trip.read)
go(1);search();pick(1);replaceTrip();assert(nodes.dialog.open)
cancel.onclick();assert(s.trip.late&&!s.trip.read)
replaceTrip();ok.onclick();see('09:35');assert(s.trip.d)
finishTrip();ok.onclick();assert(!s.trip)
go(1);s.time='22:59';search();pick(0);replaceTrip()
s.en=true;render();see('Connection at risk')
s.en=false;go(7);go(8);see('00:24 (+1 dia) 13/01/2027')
alt=2;confirmAlt();see('00:44 (+1 dia) 13/01/2027')
go(3);see('13/01/2027')
`)
console.log('OK')
