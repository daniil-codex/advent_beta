function gFactory(day,door){
var colors=[{name:'Красный',color:'#ef4444',icon:'🎁'},{name:'Синий',color:'#3b82f6',icon:'🧸'},{name:'Зелёный',color:'#10b981',icon:'🎄'}];
var sequence=[],index=0,errors=0,locked=false;
for(var i=0;i<18;i++) sequence.push(colors[ri(0,2)]);
var s=hud([['f','готово','0 / 18','ok'],['e','ошибки','0 / 4','warn']]);
function show(){stage.innerHTML='';locked=false;
s.set('f',index+' / '+sequence.length);s.set('e',errors+' / 4');
var b=board();var belt=mk('div','factory-belt');b.appendChild(belt);
var gift=sequence[index];var packageBox=mk('div','factory-gift',gift.icon);packageBox.style.setProperty('--gift-color',gift.color);belt.appendChild(packageBox);
var label=mk('div','g-pill','Подарок '+(index+1)+' из '+sequence.length);label.style.margin='8px 0';b.appendChild(label);
var prompt=mk('div','factory-prompt','Куда отправить подарок?');b.appendChild(prompt);
var bins=mk('div','factory-bins');colors.forEach(function(c){var btn=mk('button','factory-bin');btn.style.setProperty('--bin-color',c.color);btn.innerHTML='<span>'+c.icon+'</span><b>'+c.name+'</b>';btn.onclick=function(){if(locked)return;locked=true;if(c.name===gift.name){say('Верно! Подарок отправлен.','ok');index++;if(index>=sequence.length){s.set('f',index+' / '+sequence.length);gameTimeout(function(){finishDay(day,door);},400);}else gameTimeout(show,350);}else{errors++;s.set('e',errors+' / 4');say('Не тот контейнер. Попробуй ещё раз.','bad');if(errors>=4){gameTimeout(function(){stage.innerHTML='<h3>На фабрике перепутали подарки!</h3>';retryBtn(day,door);},450);}else gameTimeout(function(){locked=false;},500);}};bins.appendChild(btn);});
b.appendChild(bins);say('Сортируй подарки по цвету.');scheduleFit();
}
show();
}
