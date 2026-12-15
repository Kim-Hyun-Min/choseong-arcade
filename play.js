let mode='오늘의 초성',waiting=null
function go(action){
 if(!active)return action()
 waiting=action
 $('leave').innerHTML='이번 판을 끝내고 이동할까요? <button onclick="stay()">계속 풀기</button><button onclick="depart()">이동</button>'
}
function stay(){$('leave').innerHTML='';waiting=null}
function depart(){let action=waiting;active=false;stay();action()}
function daily(){
 active=false;opponent=null;custom=false;mode='오늘의 초성'
 if(location.hash)history.replaceState(null,'',location.href.split('#')[0])
 qs=dailySet();start()
}
function dailySet(){
 const day=Number(today().replaceAll('-',''))
 return pick(Math.imul(day,2654435761)+level*7919)
}
let recentByLevel=[[],[],[],[]]
function randomSet(){
 const key='recentQuiz-'+level
 let recent=recentByLevel[level]
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(Array.isArray(saved))recent=saved.slice(-50)
 }catch{}
 const items=pick(Date.now()+Math.floor(Math.random()*1e9),level,recent.concat(dailySet().map(q=>q[0])))
 recentByLevel[level]=recent.concat(items.map(q=>q[0])).slice(-50)
 try{localStorage.setItem(key,JSON.stringify(recentByLevel[level]))}catch{}
 return items
}
function randomGame(){mode='랜덤 퀴즈';opponent=null;custom=false;qs=randomSet();start()}
function changeLevel(value){
 if(active||mode==='친구 도전장')return
 level=Number(value)
 qs=mode==='랜덤 퀴즈'?randomSet():dailySet()
 start()
}
function show(html){
 clearInterval(clock);waiting=null;app.innerHTML=html
 if($('pet'))bird()
 if($('sea'))coast()
 if(!$('msg')){let dest=$('out')||app.querySelector('.panel')||app;dest.insertAdjacentHTML('beforeend','<div id="msg" role="status"></div>')}
 if(!app.querySelector('.play .answer'))window.scrollTo(0,0)
}
function toast(t){$('msg').textContent=t}
function start(){active=false;index=points=0;marks=[];question()}
function begin(){
 if(done||deadline!==null)return
 active=true
 let sec=seconds[level];deadline=sec?Date.now()+sec*1000:Infinity
 if($('difficulty'))$('difficulty').disabled=true
 if(sec)clock=setInterval(()=>{let t=Math.max(0,deadline-Date.now());$('time').textContent=Math.ceil(t/1000)+'초';if(!t)finish(false)},100)
}
function frame(content,speech){
 let d=today().split('-'),label=mode==='오늘의 초성'?Number(d[1])+'월 '+Number(d[2])+'일 · '+mode:mode
 let difficulty='<label>난이도 <select id="difficulty" onchange="changeLevel(this.value)" '+(active||mode==='친구 도전장'?'disabled':'')+'>'+levels.map((v,i)=>'<option value="'+i+'" '+(i===level?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 show('<div class="window"><div class="bar"><span>✦ '+label+'</span><span aria-hidden="true">─ □</span></div><div id="leave"></div><div class="game"><div class="scene"><canvas id="sea"></canvas>'+pet+'<div class="bubble">'+speech+'</div></div><div class="play"><div class="status"><strong>문제 '+(index+1)+' / '+qs.length+'</strong><div class="steps">'+qs.map((_,i)=>'<i class="'+(i<marks.length?marks[i]?'ok':'no':i===index?'now':'')+'"></i>').join('')+'</div><span>SCORE '+String(points).padStart(4,'0')+'</span></div>'+content+'</div></div><footer><span>정답 '+points/100+' / '+qs.length+'</span>'+difficulty+'<button onclick="go('+(mode==='오늘의 초성'?'randomGame':'daily')+')">'+(mode==='오늘의 초성'?'랜덤 문제':'오늘의 문제')+'</button></footer></div>')
}
function question(){
 done=false;deadline=null
 let [a,h]=qs[index],s=initial(a),sec=seconds[level]
 frame('<div class="board"><div><span class="tag">'+(custom?'친구 출제':escapeHTML(h))+'</span><small>'+s.length+'글자 · '+levels[level]+'</small></div><div class="tiles '+(s.length>12?'longWord':'')+'">'+[...s].map(x=>'<b>'+x+'</b>').join('')+'</div><small id="hint">'+(custom&&h?'힌트 · '+escapeHTML(h):'초성에 맞는 단어는 무엇일까요?')+'</small></div><form class="answer" onsubmit="event.preventDefault();begin();check()"><input autocomplete="off" oninput="begin()" id="answer" maxlength="60" aria-label="정답" placeholder="정답을 입력하세요"><button class="sun">정답 확인</button></form><div id="msg" role="status">'+(sec?'입력을 시작하면 '+sec+'초가 주어져요.':'시간 제한 없이 풀어 보세요.')+'</div><div class="actions"><button class="mint" onclick="hint()">✦ 힌트</button><button onclick="finish(false)">포기</button><small id="time">'+(sec?sec+'초':'시간 제한 없음')+'</small></div>',index?'다음 문제도 도전!':'같이 초성 풀어 볼까?')
}
function hint(){begin();$('hint').textContent='첫 글자는 ‘'+clean(qs[index][0])[0]+'’이에요.';toast('힌트를 사용했어요.');$('answer').focus({preventScroll:true})}
function finish(ok){
 if(done)return
 active=true;done=true;clearInterval(clock);marks.push(ok)
 const answer=clean(qs[index][0]),play=app.querySelector('.play'),scene=app.querySelector('.scene')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const timedOut=deadline!==null&&Date.now()>=deadline
 const before=window.scrollY
 if(ok)points+=100
 beep(ok)
 $('difficulty').disabled=true
 play.classList.add(ok?'won':'missed')
 play.querySelector('.steps').children[index].className=ok?'ok':'no'
 const score=play.querySelector('.status span')
 score.textContent='SCORE '+String(points).padStart(4,'0')
 app.querySelector('footer span').textContent='정답 '+points/100+' / '+qs.length
 scene.querySelector('.bubble').textContent=ok?['딩동댕! 잘했어!','정답이야, 멋져!','역시 초성 달인!'][index%3]:'괜찮아, 또 해 보자!'
 const tiles=play.querySelectorAll('.tiles b')
 tiles.forEach((tile,i)=>{
   tile.textContent=answer[i]
   if(ok&&!reduced)tile.animate([
    {transform:'translateY(0) scaleY(1)',background:'#fff9f5'},
    {transform:'translateY(-7px) scaleY(.12)',background:'#ffecac',offset:.32},
    {transform:'translateY(-5px) scaleY(1.1)',background:'#fff2b2',offset:.55},
    {transform:'translateY(0) scaleY(1)'}],
    {duration:410,delay:i*Math.min(72,510/tiles.length),easing:'ease-out',fill:'backwards'})
 })
 const field=$('answer'),next=play.querySelector('.answer button')
 field.value=qs[index][0];field.readOnly=true;field.scrollLeft=0
 next.type='button';next.textContent=index===qs.length-1?'결과 보기':'다음 문제'
 next.onclick=advance
 play.querySelector('.answer').onsubmit=e=>{e.preventDefault();advance()}
 play.querySelectorAll('.actions button').forEach(b=>b.disabled=true)
 $('time').textContent=ok?'★ +100점':timedOut?'시간 종료':'정답 공개'
 $('msg').textContent=ok?'정답이에요!  +100점':timedOut?'시간이 다 됐어요.':'정답을 공개했어요.'
.textContent=ok?'잘했어요!': '정답을 확인해 보세요.'
 next.focus({preventScroll:true})
 if(window.scrollY!==before)window.scrollTo({top:before,behavior:'instant'})
 if(!ok)return
 const g=$('pet').getContext('2d')
 for(let x of [4,11]){
  g.fillStyle='#ffde48';g.fillRect(x,6,4,2)
  g.fillStyle=ink;g.fillRect(x,7,1,1);g.fillRect(x+1,6,2,1);g.fillRect(x+3,7,1,1)
 }
 if(reduced)return
 scene.classList.add('cheer')
 const shine=(target,n)=>{
   for(let i=0;i<n;i++){
    const star=document.createElement('i')
    star.className='spark';star.setAttribute('aria-hidden','true')
    const side=i%2?1:-1,dist=target===scene?45:26
    star.style.left=target===scene?'calc(50% + '+side*(dist+i*2)+'px)':(i%2?90-i:6+i)+'%'
    star.style.top=target===scene?'65%':(36+i%4*11)+'%'
    star.style.background=['#ffbb38','#f480a6','#ab86ed','#53c6af'][i%4]
    target.append(star)
    const dx=side*(10+i*2),dy=-24-(i%4)*12
    const anim=star.animate([{opacity:0,transform:'scale(.25)'},{opacity:1,transform:'translate('+dx/2+'px,'+dy/2+'px) scale(1.18)',offset:.4},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.5)'}],{duration:790,delay:i*65,fill:'both',easing:'ease-out'})
    anim.onfinish=()=>star.remove()
   }
 }
 shine(scene,8);shine(play.querySelector('.board'),10)
}
function help(){show('<div class="panel"><h2>게임 방법</h2><p>초성을 보고 정답을 한글로 적어 보세요. 띄어쓰기는 자유예요.</p><p>첫 입력이나 힌트 사용 시 타이머가 시작돼요. 쉬움은 시간 제한이 없어요.</p><p>한 문제에 100점! 결과를 복사하면 친구도 같은 문제를 풀 수 있어요.</p><button onclick="home()">처음으로</button></div>')}


function menuWindow(title,speech,content,foot){
 active=false
 if(location.hash)history.replaceState(null,'',location.href.split('#')[0])
 show(`<div class="window"><div class="bar"><span>✦ ${title}</span><span aria-hidden="true">─ □</span></div>
 <div class="game"><div class="scene"><canvas id="sea"></canvas>${pet}<div class="bubble">${speech}</div></div>
 <div class="play menuBody">${content}</div></div><footer>${foot}</footer></div>`)
}
function home(){
 opponent=null;custom=false;qs=[]
 menuWindow('초성오락실 · 시작 메뉴','어떤 걸 해 볼까?',`
 <div class="choices"><h2>메뉴 선택</h2>
 <button class="sun big" onclick="daily()">오늘의 초성 <small>매일 바뀌는 5문제</small></button>
 <button class="big" onclick="randomGame()">랜덤 퀴즈 <small>무작위 5문제</small></button>
 <button class="mint big" onclick="editor()">문제 내기 <small>친구에게 도전장 보내기</small></button>
 <button class="big" onclick="records()">내 기록 <small>최근 20판</small></button>
 <div role="status" id="msg"></div></div>`,`<span>${today().replaceAll('-','. ')}</span><button onclick="help()">게임 방법</button>`)
}
function editor(){
 const rows=Array.from({length:5},(_,i)=>`<div class="editRow"><label for="a${i}">${i+1}</label><input id="a${i}" aria-label="문제 ${i+1}" maxlength="60" placeholder="정답" oninput="preview(${i})"><input id="h${i}" aria-label="${i+1}번 힌트" maxlength="30" placeholder="힌트 (선택)"><strong id="p${i}"></strong></div>`).join('')
 menuWindow('문제 내기','친구에게 도전장을 보내자!',`<div class="compose"><p class="small">한글 정답을 1~5개 입력하세요. 띄어쓰기 제외 최대 30자예요.</p>
 ${rows}${options()}<div id="out"></div></div>`,`<button onclick="home()">처음으로</button><small>공유 링크에는 정답이 포함돼요.</small><button class="sun" onclick="make()">도전 링크 복사</button>`)
 selectLevel(level)
}
function records(){
 const rows=read().map(([date,l,s,n])=>`<div class="between rule"><small>${escapeHTML(String(date))}</small>${escapeHTML(String(l))}<strong>${Number(s)} / ${Number(n)*100}점</strong></div>`).join('')
 menuWindow('내 기록','지금까지 얼마나 맞혔을까?',`<div class="between"><h2>내 기록</h2><small>이 브라우저의 최근 20판</small></div><div class="historyList">${rows||'<div class="board">아직 플레이한 기록이 없어요.</div>'}</div>`,`<button onclick="home()">처음으로</button><button class="sun" onclick="daily()">오늘의 초성</button>`)
}
