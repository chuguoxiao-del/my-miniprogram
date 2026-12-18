const QUESTIONS = [
  {
    title: '边张 vs 两面搭子',
    tiles: [
      { num: '1', suit: '万', focus: true },
      { num: '2', suit: '万', focus: true },
      { num: '5', suit: '万', focus: true },
      { num: '6', suit: '万', focus: true },
      { num: '3', suit: '条' },
      { num: '4', suit: '条' },
      { num: '5', suit: '条' }
    ],
    question: '已有1组顺子，其余4张为2个搭子，需要拆一个留一个，优先打哪张？',
    options: [
      { label: '打 1万（拆边张）', value: '1w' },
      { label: '打 5万（拆两面）', value: '5w' },
      { label: '打 6万（拆两面）', value: '6w' }
    ],
    answer: '1w',
    answerLabel: '打 1万',
    explain: '12万是边张搭子，只进3万；56万是两面搭子，进4万和7万。先拆边张留两面，进张翻倍。'
  },
  {
    title: '嵌张 vs 两面搭子',
    tiles: [
      { num: '2', suit: '筒', focus: true },
      { num: '4', suit: '筒', focus: true },
      { num: '6', suit: '筒', focus: true },
      { num: '7', suit: '筒', focus: true },
      { num: '8', suit: '万' },
      { num: '8', suit: '万' }
    ],
    question: '将牌已定，需要拆掉一个搭子，优先打哪张？',
    options: [
      { label: '打 2筒（拆嵌张）', value: '2t' },
      { label: '打 6筒（拆两面）', value: '6t' },
      { label: '打 7筒（拆两面）', value: '7t' }
    ],
    answer: '2t',
    answerLabel: '打 2筒',
    explain: '24筒是嵌张，只进3筒；67筒是两面，进5筒和8筒。优先保留两面搭子。'
  },
  {
    title: '边张 vs 嵌张改良',
    tiles: [
      { num: '1', suit: '条', focus: true },
      { num: '2', suit: '条', focus: true },
      { num: '4', suit: '万', focus: true },
      { num: '6', suit: '万', focus: true },
      { num: '7', suit: '筒' },
      { num: '8', suit: '筒' },
      { num: '9', suit: '筒' }
    ],
    question: '12条和46万必须拆一个，通常先拆哪边？',
    options: [
      { label: '先拆 12条（打1条）', value: '1s' },
      { label: '先拆 46万（打4万）', value: '4w' }
    ],
    answer: '1s',
    answerLabel: '先拆 12条',
    explain: '12条改良空间小；46万摸到3万或7万还能变成两面搭子，潜力更大。'
  },
  {
    title: '五连形拆法',
    tiles: [
      { num: '2', suit: '筒', focus: true },
      { num: '3', suit: '筒', focus: true },
      { num: '4', suit: '筒', focus: true },
      { num: '5', suit: '筒', focus: true },
      { num: '6', suit: '筒', focus: true },
      { num: '9', suit: '万' },
      { num: '9', suit: '万' }
    ],
    question: '23456筒里选一张打出，哪个拆法最伤效率？',
    options: [
      { label: '打 2筒（留3456筒）', value: '2t' },
      { label: '打 4筒（割裂连形）', value: '4t' },
      { label: '打 6筒（留2345筒）', value: '6t' }
    ],
    answer: '4t',
    answerLabel: '打 4筒',
    explain: '拆中间的4筒会把连形割裂；留2345或3456筒更灵活。'
  },
  {
    title: '对子 vs 两面搭子',
    tiles: [
      { num: '5', suit: '条', focus: true },
      { num: '5', suit: '条', focus: true },
      { num: '7', suit: '条', focus: true },
      { num: '8', suit: '条', focus: true },
      { num: '3', suit: '筒' },
      { num: '3', suit: '筒' }
    ],
    question: '已有33筒做将，55条和78条只需留一组面子，优先拆哪组？',
    options: [
      { label: '拆 55条（打5条）', value: '5s' },
      { label: '拆 78条（打7条）', value: '7s' }
    ],
    answer: '5s',
    answerLabel: '拆 55条',
    explain: '将牌已定时，两面搭子78条进张更宽，优先保留。'
  }
];

Page({
  data: {
    questions: QUESTIONS,
    total: QUESTIONS.length,
    currentIndex: 0,
    current: QUESTIONS[0],
    selected: '',
    answered: false,
    correctCount: 0,
    finished: false,
    accuracy: 0
  },
  chooseOption(e) {
    if (this.data.answered) return;
    const value = e.currentTarget.dataset.value;
    const isCorrect = value === this.data.current.answer;
    this.setData({
      selected: value,
      answered: true,
      correctCount: isCorrect ? this.data.correctCount + 1 : this.data.correctCount
    });
  },
  nextQuestion() {
    const nextIdx = this.data.currentIndex + 1;
    if (nextIdx >= this.data.total) {
      this.setData({
        finished: true,
        accuracy: Math.round((this.data.correctCount / this.data.total) * 100)
      });
      return;
    }
    this.setData({
      currentIndex: nextIdx,
      current: this.data.questions[nextIdx],
      selected: '',
      answered: false
    });
  },
  restart() {
    this.setData({
      currentIndex: 0,
      current: this.data.questions[0],
      selected: '',
      answered: false,
      correctCount: 0,
      finished: false,
      accuracy: 0
    });
  }
});
