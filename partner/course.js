// 준비용 공통 데이터. 첫 정식 차시의 주제나 전체 차시 수를 고정하지 않는다.
const experiment = {
  title: '누가 보낸 빛 신호일까?',
  question: 'AI는 빛이 켜진 시간이 가장 비슷한 예시를 찾아요.',
  examples: [{seconds: 2, robot: '루나'}, {seconds: 10, robot: '노바'}],
  extra: {seconds: 7, robot: '노바'},
  tests: [{seconds: 5, robot: '노바'}, {seconds: 4, robot: '루나'}],
  prompts: [
    '두 예시 중 어느 쪽에 더 가까울까요? 짝과 먼저 예상해 보세요.',
    '어떤 예시를 더 보여 주면 예측이 달라질까요?',
    '신호는 똑같은데 왜 예측이 바뀌었을까요?',
    '처음 보는 신호에서도 맞힐까요? 한 번의 성공으로 무엇까지 알 수 있을까요?'
  ]
};
