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
 qs=pick(Number(today().replaceAll('-','')));start()
}
function randomGame(){mode='랜덤 퀴즈';opponent=null;custom=false;qs=pick(Date.now());start()}
function show(html){
 clearInterval(clock);waiting=null;app.innerHTML=html
 if($('pet'))bird()
 if($('sea'))coast()
 if(!$('msg')){let dest=$('out')||app.querySelector('.panel')||app;dest.insertAdjacentHTML('beforeend','<div id="msg" role="status"></div>')}
 window.scrollTo(0,0)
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
 let difficulty='<label>난이도 <select id="difficulty" onchange="level=Number(this.value);question()" '+(active||mode==='친구 도전장'?'disabled':'')+'>'+levels.map((v,i)=>'<option value="'+i+'" '+(i===level?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 show('<div class="window"><div class="bar"><span>✦ '+label+'</span><span aria-hidden="true">─ □</span></div><div id="leave"></div><div class="game"><div class="scene"><canvas id="sea"></canvas>'+pet+'<div class="bubble">'+speech+'</div></div><div class="play"><div class="status"><strong>문제 '+(index+1)+' / '+qs.length+'</strong><div class="steps">'+qs.map((_,i)=>'<i class="'+(i<marks.length?marks[i]?'ok':'no':i===index?'now':'')+'"></i>').join('')+'</div><span>SCORE '+String(points).padStart(4,'0')+'</span></div>'+content+'</div></div><footer><span>정답 '+points/100+' / '+qs.length+'</span>'+difficulty+'<button onclick="go('+(mode==='오늘의 초성'?'randomGame':'daily')+')">'+(mode==='오늘의 초성'?'랜덤 문제':'오늘의 문제')+'</button></footer></div>')
}
function question(){
 done=false;deadline=null
 let [a,h]=qs[index],s=initial(a),sec=seconds[level]
 frame('<div class="board"><div><span class="tag">'+(custom?'친구 출제':escapeHTML(h))+'</span><small>'+s.length+'글자 · '+levels[level]+'</small></div><div class="tiles '+(s.length>12?'longWord':'')+'">'+[...s].map(x=>'<b>'+x+'</b>').join('')+'</div><small id="hint">'+(custom&&h?'힌트 · '+escapeHTML(h):'초성에 맞는 단어는 무엇일까요?')+'</small></div><form class="answer" onsubmit="event.preventDefault();begin();check()"><input autocomplete="off" oninput="begin()" id="answer" maxlength="60" aria-label="정답" placeholder="정답을 입력하세요"><button class="sun">정답 확인</button></form><div id="msg" role="status">'+(sec?'입력을 시작하면 '+sec+'초가 주어져요.':'시간 제한 없이 풀어 보세요.')+'</div><div class="actions"><button class="mint" onclick="hint()">✦ 힌트</button><button onclick="finish(false)">포기</button><small id="time">'+(sec?sec+'초':'시간 제한 없음')+'</small></div>',index?'다음 문제도 도전!':'같이 초성 풀어 볼까?')
}
function hint(){begin();$('hint').textContent='첫 글자는 ‘'+clean(qs[index][0])[0]+'’이에요.';toast('힌트를 사용했어요.');$('answer').focus()}
function finish(ok){
 if(done)return
 active=true;done=true;clearInterval(clock);marks.push(ok)
 if(ok){points+=100;burst()}beep(ok)
 frame('<div class="board"><h2 class="'+(ok?'win':'lose')+'">'+(ok?'정답! +100점':deadline&&Date.now()>=deadline?'시간 종료':'정답 공개')+'</h2><div class="score">'+escapeHTML(qs[index][0])+'</div></div><button class="sun big" onclick="advance()">'+(index===qs.length-1?'결과 보기':'다음 문제')+'</button>',ok?'딩동댕! 맞혔어!':'괜찮아, 또 해 보자!')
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
