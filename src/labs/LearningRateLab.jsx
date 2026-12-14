import React, { useState } from 'react'
import { Lab, LabControls, LabStage, LabExplain, Seg, Slider, Callout } from './ui.jsx'

// y = w x，每組兩筆。較晚一批訂單的標籤斜率不同，便於觀察驗證最低點。
const train = [[1, 2], [-1, -2], [1, 2.4], [-1, -2.4]]
const valid = [[1, 1.5], [-1, -1.5]]
const mse = (rows, w) => rows.reduce((sum, [x, y]) => sum + (w * x - y) ** 2, 0) / rows.length

function history(rate) {
  let w = 0
  const rows = []
  for (let epoch = 0; epoch <= 15; epoch++) {
    rows.push({ w, train: mse(train, w), valid: mse(valid, w) })
    for (const batch of [train.slice(0, 2), train.slice(2)]) {
      const gradient = batch.reduce((sum, [x, y]) => sum + 2 * x * (w * x - y), 0) / batch.length
      w -= rate * gradient
    }
  }
  return rows
}

export default function LearningRateLab() {
  const [rate, setRate] = useState(0.05)
  const [epoch, setEpoch] = useState(5)
  const rows = history(rate)
  const best = rows.slice(0, epoch + 1).reduce((index, row, i) => row.valid < rows[index].valid ? i : index, 0)
  const max = Math.max(...rows.flatMap(row => [row.train, row.valid]))
  const x = i => 12 + 276 * i / 15
  const y = v => 125 - 115 * v / max
  const curve = key => rows.map((r, i) => [x(i), y(r[key])].join(',')).join(' ')
  return <Lab accent="violet" kicker="DL LAB" title="學習率與驗證曲線" blurb="同一個線性層，每輪依序更新兩個 mini-batch。實線是訓練 MSE，虛線是較晚一批資料的驗證 MSE。">
    <LabControls>
      <Seg label="學習率" value={rate} onChange={setRate} options={[0.05, 0.25, 1.05].map(value => ({ value, label: String(value) }))} />
      <Slider label="讀取 epoch" min={0} max={15} step={1} value={epoch} onChange={setEpoch} />
    </LabControls>
    <LabStage caption={'橫軸 epoch 0–15，縱軸 MSE 0–' + max.toFixed(2)}>
      <svg viewBox="0 0 300 140" role="img" aria-label="訓練與驗證均方誤差隨 epoch 變化">
        <path d="M12 10 V125 H288" fill="none" stroke="var(--hairline)" />
        <polyline points={curve('train')} stroke="var(--c-blue)" fill="none" strokeWidth="2" />
        <polyline points={curve('valid')} stroke="var(--c-orange)" strokeDasharray="4 3" fill="none" strokeWidth="2" />
        <line x1={x(epoch)} x2={x(epoch)} y1="10" y2="125" stroke="var(--ink-3)" />
        <circle cx={x(epoch)} cy={y(rows[epoch].valid)} r="3" fill="var(--c-orange)" />
      </svg>
    </LabStage>
    <LabExplain title={'Epoch ' + epoch}>權重 {rows[epoch].w.toFixed(3)}，訓練 MSE {rows[epoch].train.toFixed(3)}，驗證 MSE {rows[epoch].valid.toFixed(3)}。
      到這一輪為止，最低驗證 MSE 在 epoch {best}（{rows[best].valid.toFixed(3)}）。切換學習率時縱軸會隨整段曲線重新定標。</LabExplain>
    <Callout title="工作上什麼時候用">保留驗證誤差最低那輪的權重，才能在停止訓練後重現那個分數。</Callout>
  </Lab>
}
