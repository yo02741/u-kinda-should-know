export default {
  id: 'delay-model-choice', order: 40, group: 'prediction', title: '延遲預警用淺樹或 MLP', en: 'Delay model selection',
  level: 2, week: 28, skills: ['ml-linear-tree', 'ml-validation', 'dl-mlp', 'dl-training'], lab: 'DelayModelScenarioLab',
  summary: '同一批訂單的兩份排名，依名額、漏報和維護成本選擇模型。',
  situation: '二十筆訂單中有六筆延遲。排班主管拿到兩組預先指定的驗證分數排名，白班與夜班能追的數量不同。每次切換模型都要重新比較入選者。',
  constraints: ['同一班使用相同截止時間、相同訂單與標籤。', '每班只能處理排名最前且在名額內的訂單。', '教材設定維護成本為淺樹一單位、MLP 三單位。'],
  options: [
    { id: 'tree', name: '保留淺樹', summary: '以少量分裂條件產生排序。', pros: ['可逐節點重播', '維護成本較低'], cons: ['同葉訂單常同分'] },
    { id: 'mlp', name: '採用 MLP', summary: '以隱藏層特徵替當班訂單排序。', pros: ['部分名額下可救回更多延遲單'], cons: ['多兩單位維護成本', '需要額外保留權重與前處理快照'] },
  ],
  tradeoffs: { axes: ['成本（教材單位）', '名額三筆', '名額六筆'], rows: [
    { option: 'tree', cells: ['1', '抓到 1、2 號', '抓到 1、2、5 號'] },
    { option: 'mlp', cells: ['3', '抓到 2、7 號', '抓到 2、7、8、9 號'] },
  ] },
  decisions: [
    { id: 'budget', situation: '維護預算最多兩單位，哪個方案可執行？', options: ['tree','mlp'], answer: 'tree', explain: 'MLP 需要三單位，超出可用預算。' },
    { id: 'recall', situation: '名額六筆且預算三單位，首要目標是減少這份驗證紀錄上的漏報。', options: ['mlp','tree'], answer: 'mlp', explain: '兩份名單各抓三與四筆，這個限制下 MLP 少漏一筆。' },
    { id: 'tie', situation: '名額三筆，命中數相同時取成本較低者。', options: ['tree','mlp'], answer: 'tree', explain: '兩者都抓到兩筆，但命中編號不同，依題定規則選淺樹。' },
  ],
  switchIf: [{ when: '維護預算足夠且六個名額下需要至少抓到四筆', then: '選 mlp，在同一驗證日可列出四個命中編號。' }],
  alternative: { option: 'tree', holdsWhen: '名額改成三筆且兩種錯分代價相同時，可用較低成本達到相同命中數。' },
  challenge: { task: '依模擬器替三個與六個名額各選一次。', deliver: '兩張入選名單與各方案漏報及成本。', check: ['每張表都註明模型、名額與漏報編號。','同分時用預先約定的成本條件裁決。'], twist: '改成某一張延遲單的漏報代價是其他單的五倍，檢查原本的選擇。' },
  implementation: [{ title: '比較同一班的兩份排序', lang: 'python', code: 'def audit(ranking, late, limit):\n    chosen = set(ranking[:limit])\n    return sorted(late - chosen), sorted(chosen - late)' }],
  refs: [],
}
