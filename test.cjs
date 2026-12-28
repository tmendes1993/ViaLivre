const assert=require('node:assert')
const html=require('node:fs').readFileSync(__dirname+'/dist/index.html','utf8')
const nodes={}
const document={documentElement:{},body:{classList:{toggle(){}}},querySelector:k=>nodes[k]??={focus(){}}}
const navigator={onLine:true},localStorage={},scrollTo=()=>{}
eval(html.split('<script>')[1].split('</script>')[0]+`
function see(x){assert($('main').innerHTML.includes(x),x)}
search();see('08:10');see('09:35');pick(0);go(4);see('12 − 4 = 8');back();activate();see('08:40');go(6);see('NOVO');go(7);see('−2 min');go(8);see('09:25');alt=2;assert(!s.trip.alt);confirmAlt();see('09:45');s.en=true;render();see('Alternative confirmed');s.off=true;render();see('Offline');go(3);see('09:45');s.off=s.en=false;qFinish();go(1);search();pick(1);activate();see('09:35');go(6);see('Sem alertas');go(1);s.a=s.b;search();see('diferente');s.a=0;s.arr=true;search();see('07:10')
`)
console.log('OK')
