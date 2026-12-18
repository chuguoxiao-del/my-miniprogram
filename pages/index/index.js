const QUESTIONS = [
  {
    tiles: ['1万', '2万', '5万', '6万', '3条', '4条', '5条', '7筒', '8筒', '9筒', '2筒', '2筒', '8万', '8万'],
    answerKeys: ['1万'],
    answerText: '1万',
    explain: '12万是边张搭子，只进3万；56万是两面搭子，进4万和7万。拆边张留两面，进张效率更高。',
    fav: false
  },
  {
    tiles: ['2筒', '4筒', '6筒', '7筒', '1条', '2条', '3条', '4万', '5万', '6万', '9条', '9条', '中', '中'],
    laiKeys: ['中'],
    answerKeys: ['2筒', '4筒'],
    answerText: '2筒 或 4筒',
    explain: '24筒是嵌张搭子（只进3筒），67筒是两面搭子（进5筒和8筒）。有红中赖子时优先保留两面搭子。',
    fav: false
  },
  {
    tiles: ['1条', '2条', '4万', '6万', '2筒', '3筒', '4筒', '6筒', '7筒', '8筒', '5万', '5万', '8条', '8条'],
    answerKeys: ['1条'],
    answerText: '1条',
    explain: '12条只能等3条且改良少；46万摸到3万或7万还能变成两面搭子，改良潜力更大。',
    fav: false
  },
  {
    tiles: ['2筒', '3筒', '4筒', '5筒', '6筒', '7万', '8万', '9万', '3条', '4条', '5条', '9万', '9万', '9条'],
    answerKeys: ['9条'],
    answerText: '9条',
    explain: '9条是孤张且靠边难连顺子；优先切掉孤张保留23456筒复合连形。',
    fav: false
  },
  {
    tiles: ['5条', '5条', '7条', '8条', '1万', '2万', '3万', '4筒', '5筒', '6筒', '3筒', '3筒', '7万', '7万'],
    answerKeys: ['5条'],
    answerText: '5条',
    explain: '已有将牌时，两面搭子78条（进6条9条）的自摸进张宽于多余的对子55条。',
    fav: false
  }
];

function parseTile(raw, idx, answerKeys, laiKeys) {
  let label = raw;
  let suitName = '';
  let suitClass = 'suit-zi';
  if (raw.endsWith('万')) {
    label = raw[0];
    suitName = '万';
    suitClass = 'suit-wan';
  } else if (raw.endsWith('条')) {
    label = raw[0];
    suitName = '条';
    suitClass = 'suit-tiao';
  } else if (raw.endsWith('筒')) {
    label = raw[0];
    suitName = '筒';
    suitClass = 'suit-tong';
  }
  return {
    raw,
    idx,
    label,
    suitName,
    suitClass,
    isAnswer: answerKeys.includes(raw),
    lai: (laiKeys || []).includes(raw)
  };
}

Page({
  data: {
    questions: QUESTIONS,
    total: QUESTIONS.length,
    currentIndex: 0,
    current: QUESTIONS[0],
    row1: [],
    row2: [],
    selectedIdx: -1,
    resultMsg: '',
    showAnswer: false,
    showExplain: false,
    showPicker: false,
    correctCount: 0,
    answeredMap: {}
  },

  onLoad() {
    this.loadQuestion(0);
  },

  loadQuestion(index) {
    const q = this.data.questions[index];
    const parsed = q.tiles.map((t, i) => parseTile(t, i, q.answerKeys, q.laiKeys));
    this.setData({
      currentIndex: index,
      current: q,
      row1: parsed.slice(0, 7),
      row2: parsed.slice(7),
      selectedIdx: -1,
      resultMsg: '',
      showAnswer: false,
      showExplain: false
    });
  },

  tapTile(e) {
    const idx = e.currentTarget.dataset.idx;
    const raw = this.data.current.tiles[idx];
    const isCorrect = this.data.current.answerKeys.includes(raw);
    const key = 'q_' + this.data.currentIndex;
    let correctCount = this.data.correctCount;
    const answeredMap = this.data.answeredMap;

    if (isCorrect && !answeredMap[key]) {
      correctCount += 1;
      answeredMap[key] = true;
    }

    this.setData({
      selectedIdx: idx,
      resultMsg: isCorrect ? `答对了！打出「${raw}」是最佳选择` : `打出「${raw}」不太理想，再想想或点上方“答案”`,
      showExplain: isCorrect ? true : this.data.showExplain,
      showAnswer: isCorrect ? true : this.data.showAnswer,
      correctCount,
      answeredMap
    });
  },

  toggleAnswer() {
    this.setData({ showAnswer: !this.data.showAnswer });
  },

  toggleExplain() {
    this.setData({ showExplain: !this.data.showExplain });
  },

  toggleFav() {
    const list = this.data.questions;
    const idx = this.data.currentIndex;
    list[idx].fav = !list[idx].fav;
    this.setData({
      questions: list,
      current: list[idx]
    });
  },

  resetCurrent() {
    this.setData({
      selectedIdx: -1,
      resultMsg: '',
      showAnswer: false,
      showExplain: false
    });
  },

  prevQuestion() {
    const prev = (this.data.currentIndex - 1 + this.data.total) % this.data.total;
    this.loadQuestion(prev);
  },

  nextQuestion() {
    const next = (this.data.currentIndex + 1) % this.data.total;
    this.loadQuestion(next);
  },

  openPicker() {
    this.setData({ showPicker: true });
  },

  closePicker() {
    this.setData({ showPicker: false });
  },

  jumpTo(e) {
    const idx = e.currentTarget.dataset.index;
    this.setData({ showPicker: false });
    this.loadQuestion(idx);
  },

  noop() {}
});
