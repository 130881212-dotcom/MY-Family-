const data = [
  // 第1代：始祖
  { id: 1, name: "公祖易启", parentId: 0, birth: "1910年", death: "1947年", note: "始祖" },

  // 第2代：他的儿子（5个）
  { id: 2, name: "大伯", parentId: 1, birth: "19XX年", note: "长子" },
  { id: 3, name: "父亲", parentId: 1, birth: "19XX年", note: "次子（你父亲）" },
  { id: 4, name: "三叔", parentId: 1, birth: "19XX年", note: "三子" },
  { id: 5, name: "四叔", parentId: 1, birth: "19XX年", note: "四子" },
  // 第5个儿子信息未提供，预留ID 6
  { id: 6, name: "五叔/兄弟", parentId: 1, birth: "19XX年", note: "五子（信息未填）" },

  // 第3代：子女
  // 大伯家
  { id: 7, name: "大伯儿子", parentId: 2, note: "大伯长子" },
  { id: 8, name: "大伯女儿", parentId: 2, note: "大伯长女" },

  // 父亲家（3女2男）
  { id: 9, name: "父亲长女", parentId: 3, note: "大姐" },
  { id: 10, name: "父亲次女", parentId: 3, note: "二姐" },
  { id: 11, name: "父亲三女", parentId: 3, note: "三姐" },
  { id: 12, name: "父亲长子", parentId: 3, note: "大哥" },
  { id: 13, name: "父亲次子", parentId: 3, note: "你/二哥" },

  // 三叔家（3子2女）
  { id: 14, name: "三叔长子", parentId: 4, note: "三叔长子" },
  { id: 15, name: "三叔次子", parentId: 4, note: "三叔次子" },
  { id: 16, name: "三叔三子", parentId: 4, note: "三叔三子" },
  { id: 17, name: "三叔次女", parentId: 4, note: "三叔次女" },
  { id: 18, name: "三叔三女", parentId: 4, note: "三叔三女" },

  // 四叔家（2子1女）
  { id: 19, name: "四叔长子", parentId: 5, note: "四叔长子" },
  { id: 20, name: "四叔次子", parentId: 5, note: "四叔次子" },
  { id: 21, name: "四叔女儿", parentId: 5, note: "四叔女儿" },

  // 第4代：孙辈
  // 大伯孙子孙女
  { id: 22, name: "大伯孙子", parentId: 7, note: "大伯长孙" },
  { id: 23, name: "大伯孙女", parentId: 7, note: "大伯长孙女" },

  // 父亲长子（你大哥）家
  { id: 24, name: "大哥儿子", parentId: 12, note: "大哥儿子" },
  { id: 25, name: "大哥女儿", parentId: 12, note: "大哥女儿" },

  // 父亲次子（你）家
  { id: 26, name: "你的儿子", parentId: 13, note: "你的儿子" },
  { id: 27, name: "你的女儿", parentId: 13, note: "你的女儿" },

  // 三叔长子家
  { id: 28, name: "三叔长子儿子", parentId: 14, note: "三叔长子儿子" },
  { id: 29, name: "三叔长子女儿", parentId: 14, note: "三叔长子女儿" },

  // 三叔次子家
  { id: 30, name: "三叔次子儿子", parentId: 15, note: "三叔次子儿子" },
  { id: 31, name: "三叔次子女儿", parentId: 15, note: "三叔次子女儿" },

  // 四叔长子家
  { id: 32, name: "四叔长子儿子", parentId: 19, note: "四叔长子儿子" },
  { id: 33, name: "四叔长子女儿", parentId: 19, note: "四叔长子女儿" },

  // 四叔次子家
  { id: 34, name: "四叔次子女儿", parentId: 20, note: "四叔次子女儿" }
];
