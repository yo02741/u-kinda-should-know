import React, { useState } from 'react'
import { Lab, LabControls, LabStage, LabExplain, Seg, Slider, Measure } from '../ui.jsx'

// 教材指定的驗證日排名（20 筆），第五個名額之後兩種模型的取捨會改變。
const rankings = {
  tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  mlp: [2, 7, 3, 8, 4, 9, 10, 11, 12, 13, 1, 5, 6, 14, 15, 16, 17, 18, 19, 20],
}
const late = [1, 2, 5, 7, 8, 9]

export default function DelayModelScenarioLab() {
  const [model, setModel] = useState('tree')
  const [limit, setLimit] = useState(5)
  const picked = rankings[model].slice(0, limit)
  const missed = late.filter(id => !picked.includes(id))
  return <Lab accent="violet" kicker="MODEL SELECTION" title="驗證日的派工名單" blurb="教材設定二十筆訂單的兩組排名，六筆實際延遲。所有訂單都符合最低門檻。">
    <LabControls>
      <Seg label="模型" value={model} onChange={setModel} options={[{ value: 'tree', label: '淺樹' }, { value: 'mlp', label: 'MLP' }]} />
      <Slider label="每日名額" min={1} max={20} step={1} value={limit} onChange={setLimit} />
    </LabControls>
    <LabStage caption="同日、同標籤的排序比較">
      <table className="dtable"><tbody>
        <tr><th>入選編號</th><td>{picked.join('、')}</td></tr>
        <tr><th>實際延遲</th><td>{late.join('、')}</td></tr>
        <tr><th>漏報編號</th><td>{missed.join('、') || '無'}</td></tr>
        <tr><th>漏報／誤報</th><td>{missed.length}／{picked.length - late.length + missed.length}</td></tr>
        <tr><th>維護成本</th><td><Measure kind="set" value={model === 'tree' ? 1 : 3} unit="單位" /></td></tr>
      </tbody></table>
    </LabStage>
    <LabExplain title="派工取捨">保留排名前 {limit} 筆，抓到 {late.length - missed.length} 筆延遲。比較另一個模型時固定名額，再確認額外成本能否換到較少漏報。</LabExplain>
  </Lab>
}
