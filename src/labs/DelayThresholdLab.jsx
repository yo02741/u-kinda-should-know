import React, { useState } from 'react'
import { Lab, LabControls, LabGrid, LabStage, LabExplain, Slider, Callout } from './ui.jsx'

// 同分的訂單刻意成對，保留排序鍵以便逐筆重播。
const late = new Set([2, 5, 12, 21, 76])
const orders = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1, score: 98 - 2 * Math.floor(i / 2), late: late.has(i + 1),
}))

export default function DelayThresholdLab() {
  const [threshold, setThreshold] = useState(100)
  const [limit, setLimit] = useState(20)
  const eligible = orders.filter(row => row.score >= threshold)
  const selected = eligible.slice(0, limit)
  const hits = selected.filter(row => row.late).length
  const falseAlarms = selected.length - hits
  return <Lab accent="orange" kicker="ML LAB" title="門檻與混淆矩陣" blurb="一天有 100 筆訂單，其中 5 筆延遲。先篩門檻，再按分數由高到低派工，同分時先處理編號小的訂單。">
    <LabControls>
      <Slider label="最低分數" min={0} max={100} step={1} value={threshold} onChange={setThreshold} />
      <Slider label="每日名額" min={1} max={20} step={1} value={limit} onChange={setLimit} />
    </LabControls>
    <LabGrid>
      <LabStage caption="人工追蹤結果（筆）">
        <table className="dtable"><thead><tr><th>派工</th><th>實際延遲</th><th>實際準時</th></tr></thead>
          <tbody><tr><th>追蹤</th><td>TP {hits}</td><td>FP {falseAlarms}</td></tr>
          <tr><th>未追蹤</th><td>FN {5 - hits}</td><td>TN {95 - falseAlarms}</td></tr></tbody></table>
        <p>入選編號：{selected.map(row => row.id).join('、') || '無'}</p>
        <p>實際延遲編號：2、5、12、21、76。編號 1、2 同為 98 分，每兩筆再降 2 分。</p>
      </LabStage>
      <div className="lab-stack">
        <LabExplain title={eligible.length > limit ? '名額用完' : '門檻決定名單'}>
          達門檻 {eligible.length} 筆，派工 {selected.length} 筆。抓到 {hits} / 5 筆延遲，正確率 {hits + 95 - falseAlarms}%。
          {eligible.length > limit ? '繼續降低門檻只會加長候補名單。' : '分數剛好等於門檻的訂單也有資格。'}
        </LabExplain>
        <Callout title="工作上什麼時候用">排班前先報預計追蹤量，送達後再用完整標籤計算漏報。</Callout>
      </div>
    </LabGrid>
  </Lab>
}
