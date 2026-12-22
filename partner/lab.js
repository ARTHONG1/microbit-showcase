const teacher = document.body.dataset.role === 'teacher';
const assets = teacher ? 'assets/' : '../assets/';
const {title, question, examples, extra, tests, prompts} = experiment;
const buttons = ['AI 예측 확인하기', `${extra.robot} ${extra.seconds}초 예시 추가하기`, '새 신호로 시험하기', '처음부터 다시'];
const main = document.querySelector('main');
main.innerHTML = `
  <header><strong>✦ &nbsp;별빛 탐사대 <small>V3</small></strong>
    <span>${teacher ? '교사용' : '학생용'} · 실험 미리보기</span>
    ${teacher ? '<a href="experience/index.html">학생 화면 보기 ↗</a>' : ''}</header>
  <section><div class="intro"><div><b>AI 실험실 &nbsp; / &nbsp; 신호 분류</b>
    <h1>${title}</h1><p>${question}</p></div><img alt="" width="118" height="118"></div>
    <div id="scene" aria-live="polite"></div>
    <footer><button type="button"></button><span>수업용 가상 데이터</span></footer>
  </section>`;
let step = 0;
const button = main.querySelector('button');
function render() {
  const training = step < 2 ? examples : [...examples, extra];
  const test = tests[step === 3 ? 1 : 0];
  // 1-NN: 시험 대상의 정답은 예측에 사용하지 않는다. 거리가 같으면 먼저 등록한 예시를 고른다.
  const distance = item => Math.abs(test.seconds - item.seconds);
  const nearest = training.reduce((a,b) => distance(a) <= distance(b) ? a : b);
  const correct = nearest.robot === test.robot;
  const scale = Math.max(...[...training, test].map(item => item.seconds));
  function signal(item, name, color) {
    return `<div class="signal"><strong>${name}</strong><div class="track"><div style="width:${item.seconds / scale * 100}%;background:${color}"></div></div><strong>${item.seconds}초</strong></div>`;
  }
  main.querySelector('img').src = assets + (step > 0 && correct ? 'commander-happy.webp' : 'commander-thinking.webp');
  main.querySelector('#scene').innerHTML = `
    <div class="panel"><h2>AI가 배운 예시</h2>
    ${training.map(item => signal(item,item.robot,item.robot === examples[0].robot ? '#64dcff' : '#c4a1ff')).join('')}
    <hr>${signal(test, '시험 신호','#fbc65b')}</div>
    ${step ? `<p class="result">AI 예측 <strong>${nearest.robot}</strong> · 실제 발신 <strong>${test.robot}</strong>　${correct ? '맞혔어요!' : '다시 가르쳐 볼까요?'}</p>
    <p>가장 가까운 예시는 ${nearest.robot}의 ${nearest.seconds}초 신호예요. ${distance(nearest)}초 차이예요.</p>` : ''}
    <p class="prompt">${teacher ? '<b>교사 발문</b> ' : ''}${prompts[step]}</p>`;
  button.textContent = buttons[step];
}
button.addEventListener('click', () => { step = (step + 1) % buttons.length; render(); });
render();
