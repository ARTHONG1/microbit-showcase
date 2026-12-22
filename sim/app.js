/* LIVE SIM은 실제 micro:bit 전송 전, 아이들이 입력·센서·출력의 관계를 눈으로 먼저
   확인하도록 만든 브라우저 수업입니다. */
const simLessons = [
  {n:1,short:'LED 탐사대 배지',title:'탐사대 ID를 밝혀라',emoji:'✦',tag:'OUTPUT / SEQUENCE',skill:'문자열 출력 · 순차 실행',result:'나만의 LED 탐사대 배지',hook:'이름이 작은 LED 화면을 지나가면, 기지 컴퓨터가 “누가 왔는지” 읽을 수 있어요.',goal:'영문 탐사대 이름을 입력하고, 글자가 한 칸씩 나타나는 순서를 관찰한다.',question:'글자가 한꺼번에 나오지 않고 차례대로 움직이는 이유는 무엇일까?',block:['시작하면','문자열 출력','탐사대 이름']},
  {n:2,short:'기지 심장등',title:'기지의 심장등을 켜라',emoji:'♥',tag:'LOOP / TIMING',skill:'반복 · 일시정지 · 애니메이션',result:'두근두근 하트 환영등',hook:'기지의 불빛은 한 번만 켜지면 안 돼요. 일정한 박자로 계속 신호를 보내야 합니다.',goal:'큰 하트와 작은 하트의 순서, 그리고 기다리는 시간을 바꿔 애니메이션을 만든다.',question:'기다리는 시간이 짧아지면 하트의 움직임은 어떻게 보일까?',block:['계속 반복','하트 출력','0.5초 기다리기','작은 하트 출력']},
  {n:3,short:'감정 신호 배지',title:'버튼으로 마음을 보내라',emoji:'☺',tag:'INPUT / EVENT',skill:'버튼 입력 · 이벤트 · 출력',result:'A/B 감정 신호 배지',hook:'말하지 못하는 우주복 안에서도 버튼 하나면 친구에게 상태를 보낼 수 있어요.',goal:'A와 B라는 서로 다른 사건이 서로 다른 LED 결과를 만드는 것을 확인한다.',question:'A와 B를 같은 그림으로 만들면, 상대방은 무엇을 알 수 없을까?',block:['A 버튼을 눌렀을 때','웃는 얼굴 출력','B 버튼을 눌렀을 때','슬픈 얼굴 출력']},
  {n:4,short:'흔들림 기록기',title:'움직임을 숫자로 기록하라',emoji:'↟',tag:'SENSOR / VARIABLE',skill:'흔들기 센서 · 변수 · 값 증가',result:'흔들림 횟수 기록기',hook:'탐사대가 움직인 횟수를 기억하려면, 숫자를 저장해 둘 상자가 필요해요.',goal:'기기를 흔드는 사건마다 변수 값이 1씩 커지는 것을 관찰한다.',question:'숫자를 저장하지 않으면, 다섯 번째 흔들림 뒤에 몇 번 움직였는지 알 수 있을까?',block:['시작하면 steps = 0','흔들렸을 때','steps를 1만큼 바꾸기','steps 출력']},
  {n:5,short:'자동 야간등',title:'어두워지면 기지를 밝혀라',emoji:'☾',tag:'LIGHT / CONDITION',skill:'빛 센서 · 비교 · 만약',result:'자동 야간등',hook:'탐사대가 잠든 뒤에도 기지는 스스로 어두움을 알아차리고 불을 켜야 해요.',goal:'현재 밝기와 기준값을 비교해 LED가 켜지거나 꺼지는 조건을 시험한다.',question:'기준값을 높이면, 야간등은 더 밝을 때 켜질까 더 어두울 때 켜질까?',block:['계속 반복','만약 밝기 < 기준값','LED 모두 켜기','아니면 화면 지우기']},
  {n:6,short:'공정한 선택기',title:'누구도 속일 수 없는 선택기',emoji:'⚄',tag:'RANDOM / FAIRNESS',skill:'난수 · 변수 · 조건 · 공정성',result:'공정한 가위바위보 선택기',hook:'마지막 탐사 대원은 누구의 마음대로가 아니라, 모두가 납득하는 규칙으로 정해야 해요.',goal:'흔들 때마다 1~3 중 하나가 선택되고, 결과가 기록되는 과정을 확인한다.',question:'6번의 결과가 똑같이 나오지 않아도, 규칙은 공정하다고 말할 수 있을까?',block:['흔들렸을 때','1~3 사이 무작위 수','만약 = 1','아니고 만약 = 2','아니면']},
  {n:7,short:'비콘 레이더',title:'사라진 비콘을 추적하라',emoji:'◉',tag:'SIGNAL / DATA',skill:'신호 세기 · 관찰 · 비교',result:'신호 세기 탐사 기록',hook:'숫자는 거리 그 자체가 아니라, “지금 신호가 얼마나 잘 들리는가”라는 단서예요.',goal:'탐색기 위치를 움직이며 신호 세기 0~9가 어떻게 바뀌는지 관찰한다.',question:'숫자 0이 “신호 없음”이 아니라 가장 강한 신호인 이유는 무엇일까?',block:['계속 반복','신호 세기 읽기','숫자 출력','가까움/멀어짐 비교']},
  {n:8,short:'구조 드론 결승전',title:'구조 드론을 무사히 착륙시켜라',emoji:'🚀',tag:'FINAL / DEBUG',skill:'버튼 · 반복 · 조건 · 고치기',result:'팀 구조 드론 미션 카드',hook:'이제까지 배운 입력, 출력, 반복, 조건을 모두 써서 드론을 안전하게 통과시켜요.',goal:'A/B 조작으로 장애물을 피하고, 작동을 관찰해 한 가지 개선 아이디어를 말한다.',question:'충돌했을 때 프로그램이 멈추게 할지, 다시 시작하게 할지 어떤 규칙이 더 좋을까?',block:['계속 반복','장애물 아래로 이동','A/B 버튼으로 이동','만약 충돌하면','점수/성공 표시']}
];

const ledPatterns = {
  blank:'0000000000000000000000000',
  heart:'0111011111111110111000100',
  smallHeart:'0000001010111010111000100',
  happy:'0100010000000001000101110',
  sad:'0100010000000000111001000',
  full:'1111111111111111111111111',
  rock:'0010001110011100111000100',
  paper:'1111110001111011111000000',
  scissors:'1000101010001001010100000',
  beacon:'0010001110111110111000100',
  spark:'0010000100101000010000100'
};
const letterPatterns = {
  A:'0111010001111111000110001',B:'1111010001111101000111110',C:'0111110000100001000001111',D:'1111010001100011000111110',E:'1111110000111101000011111',F:'1111110000111101000010000',G:'0111110000101111000101111',H:'1000110001111111000110001',I:'1111100100001000010011111',J:'0011100010000101001001100',K:'1000110010111001001010001',L:'1000010000100001000011111',M:'1000111011101011000110001',N:'1000111001101011001110001',O:'0111010001100011000101110',P:'1111010001111101000010000',Q:'0111010001101011001001101',R:'1111010001111101001010001',S:'0111110000011100000111110',T:'1111100100001000010000100',U:'1000110001100011000101110',V:'1000110001100010101000100',W:'1000110001101011011100010',X:'1000110100001000101010001',Y:'1000110001010100010000100',Z:'1111100010001000100011111',
  '0':'0111010011101011100101110','1':'0010001100001000010001110','2':'0111010001001100100011111','3':'1111000001011100000111110','4':'1001010010111110001000010','5':'1111110000111100000111110','6':'0111110000111101000101110','7':'1111100001000100010000100','8':'0111010001011101000101110','9':'0111010001011110000101110'
};

// Only save completion flags, never badge text or timestamps.
const progressKey = 'microbit-showcase-sim-v1';
const simProgress = {};
try {
  const saved = JSON.parse(localStorage.getItem(progressKey) || '{}');
  for (const {n} of simLessons) if (saved?.[n] === true) simProgress[n] = true;
} catch { /* Storage is optional. */ }
function persistSimProgress() {
  try { localStorage.setItem(progressKey, JSON.stringify(simProgress)); }
  catch { /* Keep progress in memory when storage is unavailable. */ }
}
const simTimers = new Set();
let simRuntime;
const $ = (selector, root=document) => root.querySelector(selector);
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const simCompleteCount = () => simLessons.filter(lesson=>Boolean(simProgress[lesson.n])).length;
function clearSimTimers() { simTimers.forEach(timer=>clearInterval(timer)); simTimers.clear(); }
function setSimInterval(callback, delay) { const timer=setInterval(callback,delay); simTimers.add(timer); return timer; }
function stopSimInterval(timer) { clearInterval(timer); simTimers.delete(timer); }
function bitsFor(pattern) { return String(ledPatterns[pattern] || letterPatterns[pattern] || ledPatterns.spark).replace(/[^01]/g,'').padEnd(25,'0').slice(0,25); }
function ledMatrix(pattern='blank', label='micro:bit LED 화면') {
  const bits=bitsFor(pattern);
  return `<div class="led-matrix" data-led-matrix role="img" aria-label="${escapeHtml(label)}">${[...bits].map(bit=>`<i class="led-dot${bit==='1'?' on':''}"></i>`).join('')}</div>`;
}
function paintLed(target, pattern) {
  const matrix=typeof target==='string' ? $(target) : target;
  if (!matrix) return;
  const bits=bitsFor(pattern);
  matrix.querySelectorAll('.led-dot').forEach((dot,index)=>dot.classList.toggle('on',bits[index]==='1'));
}
function setSimResult(n, message, complete=false) {
  const result=$(`#sim-result-${n}`);
  if (result) { result.textContent=message; result.classList.toggle('complete',complete); }
}
function refreshSimProgress() {
  const completed=simCompleteCount();
  document.querySelectorAll('[data-sim-progress-count]').forEach(node=>node.textContent=`${completed} / 8`);
  document.querySelectorAll('[data-sim-progress-fill]').forEach(node=>node.style.width=`${completed/8*100}%`);
  const status = $('[data-lesson-status]');
  if (status) status.textContent = '✓ 미션 기록됨';
  const card = $('[data-sim-action="download-card"]');
  if (card) card.disabled = !completed;
  document.querySelectorAll('[data-sim-status]').forEach(node=>node.textContent=completed===8?'8개 미션 완료 · 결과 카드를 저장하세요!':`${completed}개 완료 · 다음 실험을 열어 보세요`);
}
function markSimComplete(n, message) {
  simProgress[n]=true;
  persistSimProgress();
  setSimResult(n,`✓ 미션 기록 완료 · ${message}`,true);
  refreshSimProgress();
}

function simProgressBar() {
  const completed=simCompleteCount();
  return `<div class="sim-progress" aria-label="LIVE SIM 미션 진행도"><div class="sim-progress-label"><span>MISSION LOG</span><strong data-sim-progress-count>${completed} / 8</strong></div><div class="sim-progress-track"><i data-sim-progress-fill style="width:${completed/8*100}%"></i></div><p data-sim-status>${completed===8?'8개 미션 완료 · 결과 카드를 저장하세요!':`${completed}개 완료 · 다음 실험을 열어 보세요`}</p></div>`;
}

function renderMars() {
  return `<a class="back-link" href="#simlab">← LIVE SIM 8차시 맵</a>
    <section class="mars-detail-head"><span class="mars-feature-kicker">PROJECT SUMMARY / IET</span>
      <h1>화성 생존 미션</h1><p>Learning to Live on Mars with the BBC micro:bit</p>
      <div class="mars-detail-tags"><span>우주복 장치 설계</span><span>기지 환경 감지</span><span>micro:bit V2</span><span>원본 약 80~120분</span></div>
      <div class="mars-feature-actions"><a class="btn btn-primary" href="#lesson-5">빛 센서 실험하기 →</a></div>
    </section>
    <div class="section-title"><div><h2>화성 기지를 구하는 설계 과제</h2><p>실제 IET 수업 원본에 수록된 활동 흐름입니다.</p></div></div>
    <section class="mars-phases" aria-label="화성 미션 활동 흐름">
      <article><span>01 · 탐구</span><h3>화성 환경 알아보기</h3><p>화성에 도착한 우주비행사에게 필요한 생존 조건과 설계 기준을 함께 정합니다.</p></article>
      <article><span>02 · 설계</span><h3>우주복 장치 구상</h3><p>micro:bit로 만들 장치의 동작을 계획하고 우주복에 필요한 정보를 고릅니다.</p></article>
      <article><span>03 · 제작</span><h3>기지와 우주복 프로그램</h3><p>원본의 basecamp:bit·suit:bit 예시를 참고해 빛·온도 등 환경 정보에 대응합니다.</p></article>
      <article><span>04 · 확장</span><h3>측정 결과 분석</h3><p>원본의 CSV 그래프 활동을 참고하여 관찰 값을 비교하고 설계를 개선합니다.</p></article>
    </section>
    <div class="notice"><strong>출처</strong> · Institution of Engineering and Technology (IET), ‘Learning to Live on Mars with the BBC micro:bit’. 위 내용은 수업 흐름을 요약한 것이며, 빛 센서 실험은 별도의 LIVE SIM 활동입니다.</div>`;
}

function renderGuide() {
  return `<a class="back-link" href="#simlab">← LIVE SIM 8차시 맵</a>
    <div class="page-head"><div><span class="kicker">TEACHER HANDBOOK / LIVE SIM</span><h1>교사용 수업 운영안</h1><p>8차시 · 각 40분 · 20명 기준 2인 1조 · 한 조에 브라우저 1대</p></div></div>
    <section class="panel"><h2>한 차시 운영 예시</h2><div class="timeline">
      <div class="timeline-item"><span class="time-label">5분</span><div><strong>예측하기</strong><p>오늘의 미션을 읽고 버튼을 누르거나 값을 바꾸면 어떤 일이 일어날지 묻습니다.</p></div></div>
      <div class="timeline-item"><span class="time-label">15분</span><div><strong>짝과 실험하기</strong><p>한 명은 조작하고 다른 한 명은 결과를 관찰합니다. 역할을 바꿔 같은 실험을 반복합니다.</p></div></div>
      <div class="timeline-item"><span class="time-label">15분</span><div><strong>비교하고 설명하기</strong><p>입력 하나를 바꾸고 결과를 비교합니다. ‘생각 열기’의 블록 순서를 따라가며 차이가 생긴 이유를 설명합니다.</p></div></div>
      <div class="timeline-item"><span class="time-label">5분</span><div><strong>정리하기</strong><p>오늘의 성공 기준을 짝과 확인한 뒤 8차시 맵에서 결과 카드를 저장합니다.</p></div></div>
    </div></section>
    <div class="guide-top">
      <section class="guide-feature"><span class="eyebrow">MISSION 05</span><h2>기준값과 밝기가 같다면?</h2><p>기준값을 100으로 놓고 밝기를 99, 100, 101로 바꿔 보세요. ‘작다’와 ‘작거나 같다’의 차이를 묻습니다.</p><a class="btn btn-dark" href="#lesson-5">야간등 실험 →</a></section>
      <section class="guide-feature"><span class="eyebrow">MISSION 07</span><h2>0은 신호가 없다는 뜻일까?</h2><p>여기서는 숫자가 0에 가까울수록 신호가 강합니다. 실제 거리나 무선 측정값은 아니라는 점을 짚어 주세요.</p><a class="btn btn-dark" href="#lesson-7">비콘 실험 →</a></section>
    </div>
    <div class="notice"><strong>공용 컴퓨터 이용 시</strong> · 완료한 미션 번호만 이 브라우저에 기록됩니다. 같은 브라우저를 쓰면 기록이 이어지며, 저장이 차단된 경우 새로고침하면 초기화됩니다. 배지에는 실명 대신 가상의 탐사대 이름을 사용하세요.</div>`;
}

function renderSimLab() {
  const completed=simCompleteCount();
  return `<section class="sim-lab-head"><span class="sim-kicker">LIVE SIMULATION LAB · 8 LESSONS</span><h1>보고, 누르고, 설명하는<br><em>우주기지 구조 작전</em></h1><p>교사가 먼저 화면으로 현상을 보여 주고, 학생은 같은 조작을 해 본 뒤 “왜 이런 결과가 나왔는지” 말합니다. 실물 micro:bit 전송 전 개념을 눈으로 잡는 8차시입니다.</p>${simProgressBar()}<div class="sim-lab-actions"><a href="#lesson-1" class="btn btn-primary">▶ 1차시부터 시작</a><button type="button" class="btn btn-outline" data-sim-action="download-card" ${completed?'':'disabled title="한 개 이상 미션을 완료하면 저장할 수 있어요"'}>결과 카드 PNG 저장 ↓</button></div></section>
    <section class="sim-teacher-note"><span>교사용 한 마디</span><p>시뮬레이션을 보고 난 뒤 바로 답을 말해 주지 말고 “어떤 조작을 했고, LED가 어떻게 달라졌지?”를 먼저 묻습니다. 화면은 실기기의 대체가 아니라 예측과 설명을 돕는 도구입니다.</p></section>
    <div class="sim-map-grid">${simLessons.map(lesson=>`<article class="sim-map-card${simProgress[lesson.n]?' is-complete':''}" data-sim-card="${lesson.n}"><div class="sim-map-top"><span>MISSION ${String(lesson.n).padStart(2,'0')}</span><b>${lesson.emoji}</b></div><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.skill)}</p><div class="sim-map-result"><small>오늘의 결과물</small><strong>${escapeHtml(lesson.result)}</strong></div><a class="btn btn-dark" href="#lesson-${lesson.n}">${simProgress[lesson.n]?'다시 실험하기 ↗':'실험 열기 ↗'}</a></article>`).join('')}</div>`;
}
function renderGameGrid() {
  return `<div class="rescue-grid" data-game-screen role="img" aria-label="구조 드론 5칸 LED 게임 화면">${Array.from({length:25},()=>'<i class="rescue-cell"></i>').join('')}</div>`;
}
function renderSimulation(n) {
  const result=(text='조작을 시작하면 여기에서 관찰 결과를 알려 줘요.')=>`<p class="sim-result" id="sim-result-${n}" role="status">${text}</p>`;
  if (n===1) return `<div class="sim-stage badge-stage"><div class="sim-controls"><span class="sim-step">01 · 이름 입력</span><label class="sim-field">영문 탐사대 이름 <input id="badge-name" maxlength="8" value="NOVA" autocomplete="off" spellcheck="false" aria-label="영문 탐사대 이름"></label><button type="button" class="sim-control primary" data-sim-action="badge-run">LED 배지 실행</button><p>문자열 출력은 글자를 한 번에 모두 보여 주지 않고, LED 5×5 화면을 차례로 바꿉니다.</p></div><div class="microbit-sim badge-device"><div class="sim-screen">${ledMatrix('N','N 글자 LED 패턴')}</div><span class="sim-device-label">MICRO:BIT / OUTPUT</span><div class="ticker" id="badge-ticker">N O V A</div></div>${result('가상의 탐사대 이름을 입력한 뒤 “LED 배지 실행”을 눌러 보세요.')}</div>`;
  if (n===2) return `<div class="sim-stage heart-stage"><div class="microbit-sim heart-device"><div class="sim-screen">${ledMatrix('heart','하트 LED 패턴')}</div><span class="sim-device-label">FOREVER LOOP</span></div><div class="sim-controls"><span class="sim-step">01 · 박자 고르기</span><label class="sim-range-label" for="heart-speed">하트 사이 기다리는 시간 <output id="heart-speed-value">500 ms</output></label><input id="heart-speed" class="sim-range" type="range" min="180" max="900" step="40" value="500"><button type="button" class="sim-control primary" data-sim-action="heart-run">3번 두근거리게 하기</button><p>큰 하트 → 기다리기 → 작은 하트 → 기다리기를 계속 반복하면 애니메이션이 됩니다.</p></div>${result('속도를 정하고 하트를 실행해 보세요.')}</div>`;
  if (n===3) return `<div class="sim-stage emotion-stage"><div class="microbit-sim emotion-device"><div class="sim-screen">${ledMatrix('spark','대기 중 LED 패턴')}</div><span class="sim-device-label" id="emotion-label">EVENT WAITING</span><div class="device-buttons"><button type="button" data-sim-action="emotion-a" aria-label="A 버튼 누르기">A</button><button type="button" data-sim-action="emotion-b" aria-label="B 버튼 누르기">B</button></div></div><div class="sim-controls"><span class="sim-step">01 · 버튼 사건 만들기</span><div class="two-control"><button type="button" class="sim-control" data-sim-action="emotion-a">A · 괜찮아요</button><button type="button" class="sim-control" data-sim-action="emotion-b">B · 도움이 필요해요</button></div><p>A와 B를 각각 한 번씩 눌러 두 이벤트가 서로 다른 출력으로 연결되는지 확인하세요.</p></div>${result('A와 B 버튼을 각각 눌러 관찰하세요.')}</div>`;
  if (n===4) return `<div class="sim-stage step-stage"><div class="microbit-sim step-device" id="step-device"><div class="sim-screen">${ledMatrix('blank','걸음 수 LED 화면')}</div><strong class="counter-number" id="step-count">0</strong><span class="sim-device-label">STEPS VARIABLE</span></div><div class="sim-controls"><span class="sim-step">01 · 센서 사건 만들기</span><button type="button" class="sim-control primary shake-button" data-sim-action="step-shake">↟ 기기를 흔들기</button><button type="button" class="sim-text-button" data-sim-action="step-reset">0으로 다시 시작</button><p>흔들기라는 입력이 오면 <b>steps</b> 상자의 수가 1 커지고, 그 값이 LED에 출력됩니다.</p></div>${result('다섯 번 흔들어 숫자가 누적되는지 확인하세요.')}</div>`;
  if (n===5) return `<div class="sim-stage night-stage"><div class="night-sky" id="night-sky"><span class="moon">☾</span><span class="tiny-stars">✦ · ✧ · ✦</span></div><div class="microbit-sim night-device"><div class="sim-screen">${ledMatrix('blank','야간등 LED 화면')}</div><span class="sim-device-label" id="night-device-label">LIGHT 180</span></div><div class="sim-controls wide"><span class="sim-step">01 · 빛 센서와 기준값 바꾸기</span><label class="sim-range-label" for="light-level">지금 밝기 <output id="light-level-value">180</output></label><input id="light-level" class="sim-range" type="range" min="0" max="255" value="180"><label class="sim-range-label" for="light-threshold">불을 켤 기준값 <output id="light-threshold-value">100</output></label><input id="light-threshold" class="sim-range" type="range" min="20" max="220" value="100"><p>밝기가 기준값보다 <b>작을 때</b>만 LED를 켭니다. 밝은 상태와 어두운 상태를 모두 만들어 보세요.</p></div>${result('밝기를 움직여 LED가 켜지는 경계를 찾아 보세요.')}</div>`;
  if (n===6) return `<div class="sim-stage rps-stage"><div class="microbit-sim rps-device"><div class="sim-screen">${ledMatrix('spark','무작위 선택기 LED 화면')}</div><span class="sim-device-label" id="rps-choice">SHAKE TO CHOOSE</span></div><div class="sim-controls"><span class="sim-step">01 · 흔들어 무작위 값 만들기</span><button type="button" class="sim-control primary shake-button" data-sim-action="rps-shake">⚄ 선택기 흔들기</button><div class="rps-tally" aria-label="결과 횟수"><span>바위 <b id="rps-0">0</b></span><span>보 <b id="rps-1">0</b></span><span>가위 <b id="rps-2">0</b></span></div><p>6번 이상 실행한 뒤 결과가 꼭 똑같이 나오지 않아도, 규칙이 공정한 이유를 이야기해 보세요.</p></div>${result('선택기를 여러 번 흔들어 결과를 기록하세요.')}</div>`;
  if (n===7) return `<div class="sim-stage beacon-stage"><div class="beacon-field" id="beacon-field"><i class="beacon-target" aria-label="숨겨진 비콘" style="left:76%">◉</i><i class="beacon-pulse pulse-one" style="left:76%"></i><i class="beacon-pulse pulse-two" style="left:76%"></i><i class="beacon-receiver" id="beacon-receiver" style="left:10%">⌁</i><span class="beacon-start">출발</span><span class="beacon-end">기지 벽</span></div><div class="sim-controls wide"><span class="sim-step">01 · 탐색기 위치 옮기기</span><label class="sim-range-label" for="receiver-position">탐색기 위치 <output id="receiver-position-value">10</output></label><input id="receiver-position" class="sim-range" type="range" min="0" max="100" value="10"><div class="signal-readout"><span>신호 세기</span><strong id="signal-value">8</strong><small>0 = 가장 강함 · 9 = 가장 약함</small></div><button type="button" class="sim-control primary" data-sim-action="beacon-record">가장 강한 위치 기록</button><p>숨겨진 비콘 가까이로 갈수록 숫자가 0에 가까워집니다. 숫자는 거리(m)가 아닙니다.</p></div>${result('탐색기를 움직여 신호 세기 0 또는 1을 찾아 보세요.')}</div>`;
  return `<div class="sim-stage rescue-stage"><div class="rescue-console"><div>${renderGameGrid()}<div class="game-readout"><span id="game-score">구조 0 · 충돌 0</span><strong id="game-state">대기 중</strong></div></div><div class="game-controls"><span class="sim-step">01 · A/B 조작</span><div class="two-control"><button type="button" class="sim-control" data-sim-action="game-left">A · 왼쪽</button><button type="button" class="sim-control" data-sim-action="game-right">B · 오른쪽</button></div><button type="button" class="sim-control primary" data-sim-action="game-start">구조 드론 출발</button><p>아래 LED가 드론입니다. 떨어지는 장애물을 8번 피하면 구조 성공!</p></div></div>${result('출발을 누른 뒤 A/B로 드론을 움직여 보세요.')}</div>`;
}
function renderLesson(n) {
  const lesson=simLessons[n-1];
  if (!lesson) return renderSimLab();
  const index=String(n).padStart(2,'0');
  return `<a href="#simlab" class="back-link">← LIVE SIM 8차시 맵</a>
    <section class="sim-lesson-head"><div><span class="sim-kicker">MISSION ${index} / 08 · ${lesson.tag}</span><h1>${escapeHtml(lesson.title)}</h1><p>${escapeHtml(lesson.hook)}</p><div class="sim-head-tags"><span>${escapeHtml(lesson.skill)}</span><span>40분 · 2인 1조</span><span data-lesson-status>${simProgress[n]?'✓ 미션 기록됨':'○ 실험 대기'}</span></div></div><div class="sim-head-mark" aria-hidden="true">${lesson.emoji}<small>${index}</small></div></section>
    <div class="sim-lesson-layout"><div class="sim-lesson-main"><section class="sim-panel sim-play-panel"><div class="sim-panel-heading"><div><span>직접 조작해 보세요</span><h2>${escapeHtml(lesson.result)}</h2></div><p>화면의 결과를 본 뒤, 친구에게 이유를 설명하세요.</p></div>${renderSimulation(n)}</section><section class="sim-panel sim-explain"><div><span class="sim-step">생각 열기</span><h2>${escapeHtml(lesson.question)}</h2></div><div class="block-story" aria-label="MakeCode 블록 순서">${lesson.block.map((block,i)=>`<span><b>${String(i+1).padStart(2,'0')}</b>${escapeHtml(block)}</span>`).join('')}</div></section></div><aside><section class="sim-side-card"><span>오늘의 성공 기준</span><h2>${escapeHtml(lesson.goal)}</h2><p>실험을 마친 뒤 어떤 조작이 결과를 바꿨는지 짝에게 설명해 보세요.</p></section>${simProgressBar()}<section class="sim-side-card soft"><span>결과 카드 저장</span><p>미션을 하나 이상 완료하면 <a href="#simlab">8차시 맵</a>에서 지금까지의 기록을 PNG로 저장할 수 있어요.</p></section></aside></div>
    <div class="lesson-bottom-nav sim-bottom-nav">${n>1?`<a class="btn btn-outline" href="#lesson-${n-1}">← MISSION ${String(n-1).padStart(2,'0')}</a>`:'<a class="btn btn-outline" href="#simlab">← 8차시 맵</a>'}${n<8?`<a class="btn btn-dark" href="#lesson-${n+1}">MISSION ${String(n+1).padStart(2,'0')} →</a>`:`<button type="button" class="btn btn-dark" data-sim-action="download-card" ${simCompleteCount()?'':'disabled'}>결과 카드 PNG 저장 ↓</button>`}</div>`;
}

function runBadge() {
  const input=$('#badge-name');
  const name=(input?.value.trim() || 'NOVA').toUpperCase().replace(/\s+/g,'').slice(0,8);
  if (input) input.value=name;
  clearSimTimers();
  let frame=0;
  const matrix=$('[data-led-matrix]');
  const ticker=$('#badge-ticker');
  let timer=null;
  const playFrame=()=>{
    const letter=name[frame];
    paintLed(matrix,letterPatterns[letter] ? letter : 'spark');
    if (ticker) ticker.textContent=[...name].map((char,index)=>index===frame?`[ ${char} ]`:char).join('  ');
    frame+=1;
    if (frame>=name.length) {
      if (timer) stopSimInterval(timer);
      markSimComplete(1,`${name} LED 탐사대 배지`);
    }
  };
  playFrame();
  if (name.length>1) timer=setSimInterval(playFrame,420);
}
function runHeart() {
  clearSimTimers();
  const speed=Number($('#heart-speed')?.value || 500);
  const matrix=$('[data-led-matrix]');
  let beat=0;
  const beatOnce=()=>{
    paintLed(matrix,beat%2===0?'heart':'smallHeart');
    beat+=1;
    if (beat>=6) {
      stopSimInterval(timer);
      markSimComplete(2,`${speed}ms 박자의 하트 애니메이션`);
    }
  };
  beatOnce();
  const timer=setSimInterval(beatOnce,speed);
  setSimResult(2,'큰 하트와 작은 하트가 반복되고 있어요. 박자를 눈으로 세어 보세요.');
}
function triggerEmotion(type) {
  const happy=type==='a';
  paintLed($('[data-led-matrix]'),happy?'happy':'sad');
  const label=$('#emotion-label');
  if (label) label.textContent=happy?'A EVENT · OK':'B EVENT · HELP';
  simRuntime.emotions.add(type);
  if (simRuntime.emotions.size===2) markSimComplete(3,'A/B 버튼에 서로 다른 감정 신호 연결');
  else setSimResult(3,`${happy?'A':'B'} 버튼 사건을 확인했어요. 다른 버튼도 눌러 비교하세요.`);
}
function shakeSteps() {
  simRuntime.steps+=1;
  const count=$('#step-count');
  if (count) count.textContent=simRuntime.steps;
  paintLed($('[data-led-matrix]'),simRuntime.steps%2?'beacon':'spark');
  $('#step-device')?.classList.add('is-shaking');
  setTimeout(()=>$('#step-device')?.classList.remove('is-shaking'),260);
  if (simRuntime.steps>=5) markSimComplete(4,`${simRuntime.steps}번의 흔들림을 변수에 기록`);
  else setSimResult(4,`${simRuntime.steps}번 기록됨 · 다섯 번까지 흔들어 보세요.`);
}
function resetSteps() {
  simRuntime.steps=0;
  const count=$('#step-count');
  if (count) count.textContent='0';
  paintLed($('[data-led-matrix]'),'blank');
  setSimResult(4,'steps 변수를 0으로 초기화했어요. 다시 흔들어 보세요.');
}
function updateNightLight() {
  const light=Number($('#light-level')?.value || 0);
  const threshold=Number($('#light-threshold')?.value || 0);
  const isDark=light<threshold;
  $('#light-level-value').textContent=String(light);
  $('#light-threshold-value').textContent=String(threshold);
  $('#night-device-label').textContent=`LIGHT ${light} · 기준 ${threshold}`;
  $('#night-sky')?.classList.toggle('is-dark',isDark);
  paintLed($('[data-led-matrix]'),isDark?'full':'blank');
  simRuntime.night[isDark?'dark':'bright']=true;
  if (simRuntime.night.dark && simRuntime.night.bright) markSimComplete(5,`밝기 ${threshold}를 기준으로 자동 야간등 시험`);
  else setSimResult(5,isDark?'어두움 감지 · 조건이 참이라 LED가 켜졌어요.':'아직 밝음 · 조건이 거짓이라 LED가 꺼졌어요. 반대 상태도 만들어 보세요.');
}
function chooseRps() {
  const choice=Math.floor(Math.random()*3);
  const labels=['바위','보','가위'];
  const patterns=['rock','paper','scissors'];
  simRuntime.rps[choice]+=1;
  paintLed($('[data-led-matrix]'),patterns[choice]);
  $('#rps-choice').textContent=`${choice+1} · ${labels[choice]}`;
  simRuntime.rps.forEach((total,index)=>{ const node=$(`#rps-${index}`); if (node) node.textContent=total; });
  const total=simRuntime.rps.reduce((sum,value)=>sum+value,0);
  if (total>=6) markSimComplete(6,`${total}회 무작위 선택 기록 · ${simRuntime.rps.join(' / ')}`);
  else setSimResult(6,`${labels[choice]} 선택! 현재 ${total}회 · 6회까지 더 시험해 보세요.`);
}
function beaconStrength() {
  const position=Number($('#receiver-position')?.value || 0);
  return Math.min(9,Math.round(Math.abs(position-76)/8));
}
function updateBeacon() {
  const position=Number($('#receiver-position')?.value || 0);
  const strength=beaconStrength();
  $('#receiver-position-value').textContent=String(position);
  const receiver=$('#beacon-receiver');
  if (receiver) receiver.style.left=`${position}%`;
  $('#signal-value').textContent=String(strength);
  $('#beacon-field')?.style.setProperty('--signal-opacity',String((9-strength)/9));
  setSimResult(7,strength<=1?'비콘이 아주 가까워요! 이제 위치를 기록하세요.':`신호 세기 ${strength} · 숫자가 더 작은 곳을 찾아 이동하세요.`);
}
function recordBeacon() {
  const strength=beaconStrength();
  if (strength<=1) markSimComplete(7,`신호 세기 ${strength}에서 비콘 위치 확인`);
  else setSimResult(7,`신호 세기 ${strength}는 아직 약해요. 0 또는 1 근처를 찾은 뒤 기록하세요.`);
}
function drawRescueGame() {
  const game=simRuntime.game;
  const screen=$('[data-game-screen]');
  if (!game || !screen) return;
  screen.querySelectorAll('.rescue-cell').forEach((cell,index)=>{
    const x=index%5,y=Math.floor(index/5);
    cell.className='rescue-cell';
    if (x===game.ship && y===4) cell.classList.add('ship');
    if (x===game.meteor.x && y===game.meteor.y) cell.classList.add('meteor');
  });
  $('#game-score').textContent=`구조 ${game.saved} · 충돌 ${game.hits}`;
}
function finishRescueGame(message,won=false) {
  const game=simRuntime.game;
  if (!game) return;
  game.running=false;
  if (game.timer) stopSimInterval(game.timer);
  $('#game-state').textContent=won?'구조 성공!':'다시 도전';
  if (won) markSimComplete(8,`구조 드론 장애물 ${game.saved}회 통과`);
  else setSimResult(8,message);
}
function startRescueGame() {
  clearSimTimers();
  simRuntime.game={ship:2,meteor:{x:Math.floor(Math.random()*5),y:-1},saved:0,hits:0,running:true,timer:null};
  $('#game-state').textContent='비행 중';
  drawRescueGame();
  setSimResult(8,'장애물이 내려옵니다. A/B 버튼으로 이동하세요.');
  simRuntime.game.timer=setSimInterval(()=>{
    const game=simRuntime.game;
    if (!game?.running) return;
    game.meteor.y+=1;
    if (game.meteor.y>=4) {
      if (game.meteor.x===game.ship) game.hits+=1;
      else game.saved+=1;
      if (game.hits>=2) { drawRescueGame(); finishRescueGame('충돌이 2번이에요. 드론을 더 일찍 움직여 다시 도전하세요.'); return; }
      if (game.saved>=8) { drawRescueGame(); finishRescueGame('구조 성공! 어떤 입력과 조건이 드론을 살렸는지 말해 보세요.',true); return; }
      game.meteor={x:Math.floor(Math.random()*5),y:-1};
    }
    drawRescueGame();
  },620);
}
function moveRescueGame(direction) {
  const game=simRuntime.game;
  if (!game?.running) { setSimResult(8,'먼저 “구조 드론 출발”을 누르세요.'); return; }
  game.ship=Math.max(0,Math.min(4,game.ship+direction));
  drawRescueGame();
}
function downloadSimCard() {
  const completed=simCompleteCount();
  if (!completed) return;
  const canvas=document.createElement('canvas');
  canvas.width=1600; canvas.height=900;
  const context=canvas.getContext('2d');
  const gradient=context.createLinearGradient(0,0,1600,900);
  gradient.addColorStop(0,'#081a38'); gradient.addColorStop(1,'#315079');
  context.fillStyle=gradient; context.fillRect(0,0,1600,900);
  context.fillStyle='#dff374'; context.font='700 34px sans-serif'; context.fillText('MICRO:BIT LIVE SIM · MISSION LOG',105,115);
  context.fillStyle='#ffffff'; context.font='800 90px sans-serif'; context.fillText('우주기지 구조 작전',105,230);
  context.fillStyle='#c7d9ed'; context.font='400 37px sans-serif'; context.fillText(`${completed} / 8 미션을 직접 조작하고 결과를 관찰했어요.`,108,300);
  simLessons.forEach((lesson,index)=>{
    const x=110+(index%4)*365, y=395+Math.floor(index/4)*190;
    context.fillStyle=simProgress[lesson.n]?'#dff374':'#4c6685'; context.fillRect(x,y,290,108);
    context.fillStyle=simProgress[lesson.n]?'#162b43':'#d6e4ef'; context.font='800 23px sans-serif'; context.fillText(`MISSION ${String(lesson.n).padStart(2,'0')}`,x+18,y+36);
    context.font='700 28px sans-serif'; context.fillText(lesson.short,x+18,y+78);
  });
  context.fillStyle='#c7d9ed'; context.font='400 25px sans-serif'; context.fillText('결과 카드는 이 브라우저에서 만든 학습 기록입니다.',108,830);
  canvas.toBlob(blob=>{
    if (!blob) return;
    const link=document.createElement('a');
    const url=URL.createObjectURL(blob);
    link.href=url; link.download='microbit-live-sim-mission-card.png'; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  },'image/png');
}
function handleSimAction(action) {
  if (action==='badge-run') runBadge();
  else if (action==='heart-run') runHeart();
  else if (action==='emotion-a') triggerEmotion('a');
  else if (action==='emotion-b') triggerEmotion('b');
  else if (action==='step-shake') shakeSteps();
  else if (action==='step-reset') resetSteps();
  else if (action==='rps-shake') chooseRps();
  else if (action==='beacon-record') recordBeacon();
  else if (action==='game-start') startRescueGame();
  else if (action==='game-left') moveRescueGame(-1);
  else if (action==='game-right') moveRescueGame(1);
  else if (action==='download-card') downloadSimCard();
}

const titles = {simlab:'Live Simulation Lab', mars:'Mars Survival', guide:'Teacher Handbook'};
function closeMenu() {
  $('#sidebar').classList.remove('visible');
  $('#mobile-menu').setAttribute('aria-expanded','false');
}
function switchPage() {
  clearSimTimers();
  simRuntime={emotions:new Set(),steps:0,rps:[0,0,0],night:{dark:false,bright:false},game:null};
  const target = location.hash.slice(1);
  const lessonMatch = /^lesson-([1-8])$/.exec(target);
  const page = lessonMatch || Object.hasOwn(titles, target) ? target : 'simlab';
  const title = lessonMatch ? `Mission ${lessonMatch[1]}` : titles[page];
  $('#current-page').textContent = title;
  document.title = `${title} | 마이크로비트 MISSION CONTROL`;
  document.querySelectorAll('[data-nav]').forEach(a=>{
    const active = a.dataset.nav===page;
    a.classList.toggle('active',active);
    if (active) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  $('#app-content').innerHTML = lessonMatch ? renderLesson(Number(lessonMatch[1])) :
    page==='guide' ? renderGuide() : page==='mars' ? renderMars() : renderSimLab();
  closeMenu();
  window.scrollTo(0,0);
}

document.addEventListener('click',event=>{
  const simAction=event.target.closest('[data-sim-action]');
  if (simAction) { handleSimAction(simAction.dataset.simAction); return; }
  if (event.target.closest('#sidebar a')) closeMenu();
});
document.addEventListener('input',event=>{
  if (['heart-speed','light-level','light-threshold','receiver-position'].includes(event.target.id)) {
    if (event.target.id==='heart-speed') $('#heart-speed-value').textContent=`${event.target.value} ms`;
    if (['light-level','light-threshold'].includes(event.target.id)) updateNightLight();
    if (event.target.id==='receiver-position') updateBeacon();
  }
});
document.addEventListener('keydown',event=>{
  if (event.key==='Escape') closeMenu();
});
$('#mobile-menu').addEventListener('click',()=>{
  const show = !$('#sidebar').classList.contains('visible');
  $('#sidebar').classList.toggle('visible',show);
  $('#mobile-menu').setAttribute('aria-expanded',String(show));
});
window.addEventListener('hashchange',switchPage);
switchPage();
