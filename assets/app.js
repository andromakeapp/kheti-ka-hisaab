(function(){
  function n(id){var el=document.getElementById(id);if(!el)return 0;var v=parseFloat(String(el.value).replace(/,/g,''));return isFinite(v)?v:0;}
  function inr(v){v=Math.round(v);return '₹'+v.toLocaleString('en-IN');}
  function num(v,d){return (Math.round(v*Math.pow(10,d||0))/Math.pow(10,d||0)).toLocaleString('en-IN');}
  function set(id,txt){var el=document.getElementById(id);if(el)el.innerHTML=txt;}
  var UNIT={bigha:{m2:2529.29,label:'बीघा (पक्का, UP)'},acre:{m2:4046.86,label:'एकड़'},hectare:{m2:10000,label:'हेक्टेयर'}};

  /* ---------- 1. fasal lagat / munafa ---------- */
  var CROP={
    gehu:{seed:1800,fert:3600,pest:1200,till:2500,irr:2400,lab:2500,harv:2000,oth:500,rent:0,yield:16,price:2610},
    dhan:{seed:1500,fert:3800,pest:1400,till:3000,irr:3000,lab:4500,harv:2500,oth:500,rent:0,yield:20,price:2441},
    sarson:{seed:700,fert:3000,pest:900,till:2200,irr:1800,lab:2000,harv:1800,oth:400,rent:0,yield:7,price:6613},
    chana:{seed:1600,fert:2600,pest:900,till:2200,irr:1500,lab:1800,harv:1500,oth:400,rent:0,yield:7,price:5958},
    aalu:{seed:12000,fert:9000,pest:3000,till:4000,irr:4000,lab:6000,harv:3000,oth:1000,rent:0,yield:100,price:800}
  };
  var COST_IDS=['seed','fert','pest','till','irr','lab','harv','oth','rent'];
  var lastUnit='acre';
  function unitFactor(u){return (UNIT[u]?UNIT[u].m2:1)/UNIT.acre.m2;}
  function loadCrop(){
    var c=document.getElementById('crop');if(!c)return;
    var p=CROP[c.value]||CROP.gehu;
    var u=(document.getElementById('unit')||{}).value||'acre';
    var f=unitFactor(u);
    COST_IDS.forEach(function(id){var el=document.getElementById(id);if(el)el.value=Math.round(p[id]*f);});
    var y=document.getElementById('yield'),pr=document.getElementById('price');
    if(y)y.value=Math.round(p.yield*f*10)/10;if(pr)pr.value=p.price;
    lastUnit=u;
    calcCrop();
  }
  function unitChanged(){
    var u=(document.getElementById('unit')||{}).value||'acre';
    if(u===lastUnit){calcCrop();return;}
    var f=unitFactor(lastUnit)/unitFactor(u);
    COST_IDS.forEach(function(id){var el=document.getElementById(id);if(el)el.value=Math.round((parseFloat(el.value)||0)*f);});
    var y=document.getElementById('yield');if(y)y.value=Math.round((parseFloat(y.value)||0)*f*10)/10;
    lastUnit=u;
    calcCrop();
  }
  function calcCrop(){
    var area=n('area'),u=(document.getElementById('unit')||{}).value||'bigha';
    var mult=area*(UNIT[u]?UNIT[u].m2:1)/UNIT.bigha.m2; /* area expressed in bigha equivalents */
    var perAcreFactor=UNIT[u]?UNIT[u].m2/UNIT.acre.m2:1;
    var costPerUnit=n('seed')+n('fert')+n('pest')+n('till')+n('irr')+n('lab')+n('harv')+n('oth')+n('rent');
    var totalCost=costPerUnit*area;
    var totalYield=n('yield')*area;
    var revenue=totalYield*n('price');
    var profit=revenue-totalCost;
    var perQ=totalYield>0?totalCost/totalYield:0;
    var be=totalYield>0?totalCost/totalYield:0;
    var profitPerUnit=area>0?profit/area:0;
    var bighaEq=mult;
    set('r-cost',inr(totalCost));
    set('r-rev',inr(revenue));
    set('r-profit','<span class="'+(profit<0?'neg':'')+'">'+inr(profit)+'</span>');
    set('r-profit-label',profit<0?'कुल घाटा':'कुल मुनाफ़ा');
    set('r-perq',inr(perQ)+' / क्विंटल');
    set('r-be',inr(be)+' / क्विंटल');
    set('r-perunit',inr(profitPerUnit)+' प्रति '+(UNIT[u]?UNIT[u].label:u));
    set('r-perbigha',inr(bighaEq>0?profit/bighaEq:0)+' प्रति बीघा');
    set('r-costacre',inr(area>0?totalCost/(area*perAcreFactor):0)+' प्रति एकड़');
  }

  /* ---------- 2. KCC byaj ---------- */
  function calcKcc(){
    var amt=n('amount'),days=n('days'),ontime=document.getElementById('ontime').checked;
    var rate;
    if(amt>300000){rate=7;}else{rate=ontime?4:7;}
    var interest=amt*rate/100*days/365;
    var lateInterest=amt*7/100*days/365;
    set('r-int',inr(interest));
    set('r-total',inr(amt+interest));
    set('r-rate',rate+'% सालाना');
    set('r-save',ontime&&amt<=300000?inr(lateInterest-interest):'—');
    set('r-extra',inr(Math.max(0,lateInterest-interest)));
  }

  /* ---------- 3. PMFBY premium ---------- */
  function calcBima(){
    var u=(document.getElementById('bunit')||{}).value||'acre';
    var area=n('barea'),yieldQ=n('byield'),price=n('bprice');
    var season=(document.getElementById('season')||{}).value||'rabi';
    var ratePct=season==='kharif'?2:(season==='rabi'?1.5:5);
    var si=area*yieldQ*price;
    var prem=si*ratePct/100;
    set('r-si',inr(si));
    set('r-prem',inr(prem));
    set('r-rate',ratePct+'%');
    set('r-claim',inr(si*0.5));
    set('r-claim2',inr(si*0.75));
  }

  /* ---------- 4. solar pump ---------- */
  var SOLAR={3:240000,5:350000,7.5:520000,10:650000};
  function solarDefaults(){
    var hp=(document.getElementById('hp')||{}).value||'5';
    var c=document.getElementById('scost');if(c)c.value=SOLAR[hp]||350000;
    calcSolar();
  }
  function calcSolar(){
    var hp=parseFloat((document.getElementById('hp')||{}).value||5);
    var cost=n('scost'),subPct=n('subpct')||60;
    var sub=cost*subPct/100, farmerShare=cost-sub;
    var cash=cost*0.10, loan=cost*0.30;
    var r=0.07/12, m=60;
    var emi=loan>0?loan*r*Math.pow(1+r,m)/(Math.pow(1+r,m)-1):0;
    var hrs=n('dhrs'),rate=n('drate'),cons=n('dcons');
    var dieselYear=hrs*cons*rate;
    var solarYear=1500;
    var saving=dieselYear-solarYear;
    var payback=saving>0?farmerShare/saving:0;
    set('r-sub',inr(sub));
    set('r-farmer',inr(farmerShare));
    set('r-cash',inr(cash)+' नक़द');
    set('r-loan',inr(loan)+' (EMI '+inr(emi)+'/महीना)');
    set('r-diesel',inr(dieselYear)+' / साल');
    set('r-saving',inr(saving)+' / साल');
    set('r-payback',payback>0?num(payback,1)+' साल':'—');
    set('r-hp',hp+' HP');
  }

  /* ---------- 5. zameen naap (UP) ---------- */
  var LAND={pbigha:2529.29,kbigha:843.10,biswa:126.46,acre:4046.86,hectare:10000,sqm:1,sqft:0.092903,gaj:0.836127,dismil:40.4686};
  function calcLand(){
    var v=n('lval'),u=(document.getElementById('lunit')||{}).value||'pbigha';
    var m2=v*(LAND[u]||1);
    var rows=[['पक्का बीघा',m2/2529.29],['कच्चा बीघा',m2/843.10],['एकड़',m2/4046.86],['हेक्टेयर',m2/10000],['वर्ग मीटर',m2],['वर्ग फुट',m2/0.092903],['गज (वर्ग गज)',m2/0.836127],['डिसमिल',m2/40.4686]];
    var html='';
    for(var i=0;i<rows.length;i++){html+='<div class="row"><span>'+rows[i][0]+'</span><b>'+num(rows[i][1],rows[i][1]<10?3:2)+'</b></div>';}
    set('r-land',html);
  }

  document.addEventListener('DOMContentLoaded',function(){
    var c=document.getElementById('crop');
    if(c){c.addEventListener('change',loadCrop);document.getElementById('unit').addEventListener('change',unitChanged);['area','seed','fert','pest','till','irr','lab','harv','oth','rent','yield','price'].forEach(function(id){var el=document.getElementById(id);if(el){el.addEventListener('input',calcCrop);el.addEventListener('change',calcCrop);}});loadCrop();}
    if(document.getElementById('amount')){['amount','days','ontime'].forEach(function(id){var el=document.getElementById(id);el.addEventListener('input',calcKcc);el.addEventListener('change',calcKcc);});calcKcc();}
    if(document.getElementById('barea')){['barea','bunit','byield','bprice','season'].forEach(function(id){var el=document.getElementById(id);el.addEventListener('input',calcBima);el.addEventListener('change',calcBima);});calcBima();}
    if(document.getElementById('hp')){['hp','scost','subpct','dhrs','drate','dcons'].forEach(function(id){var el=document.getElementById(id);el.addEventListener('input',calcSolar);el.addEventListener('change',calcSolar);});document.getElementById('hp').addEventListener('change',solarDefaults);solarDefaults();}
    if(document.getElementById('lval')){['lval','lunit'].forEach(function(id){var el=document.getElementById(id);el.addEventListener('input',calcLand);el.addEventListener('change',calcLand);});calcLand();}
  });
})();
