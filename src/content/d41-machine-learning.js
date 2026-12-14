export default {
  "id": "machine-learning",
  "track": "ai",
  "no": 41,
  "title": "機器學習",
  "en": "MACHINE LEARNING",
  "color": "orange",
  "tagline": "用成立當下的訂單資料預測延遲，依時間切分、比較基準與模型，再依名額派工。",
  "skills": [
    {
      "id": "ml-prediction",
      "title": "預測時刻、標籤與基準",
      "en": "Prediction targets and baselines",
      "level": 1,
      "summary": "為同一批訂單各定義分類與回歸目標。",
      "example": {
        "primary": "下單快照與逾期一分鐘的簽收"
      },
      "keywords": [
        "Python",
        "機器學習",
        "特徵"
      ]
    },
    {
      "id": "ml-data-split",
      "title": "時間切分、群組與資料洩漏",
      "en": "Time and group splits",
      "level": 2,
      "summary": "對兩張跨日更新的訂單重播一次週一訓練。",
      "example": {
        "primary": "跨日更新的一單三筆明細"
      },
      "keywords": [
        "Python",
        "機器學習",
        "群組鍵"
      ]
    },
    {
      "id": "ml-regression",
      "title": "配送時數的回歸與 MAE",
      "en": "Regression and absolute error",
      "level": 1,
      "summary": "用三筆配送量出模型比中位數少錯幾小時。",
      "example": {
        "primary": "以中位數 8 小時預估三張單"
      },
      "keywords": [
        "Python",
        "機器學習",
        "殘差"
      ]
    },
    {
      "id": "ml-threshold",
      "title": "分類門檻與混淆矩陣",
      "en": "Thresholds and confusion matrices",
      "level": 2,
      "summary": "用同一組分數替白班與夜班各排一份名單。",
      "example": {
        "primary": "100 筆訂單中的 5 筆延遲"
      },
      "keywords": [
        "Python",
        "機器學習",
        "門檻"
      ],
      "lab": "DelayThresholdLab"
    },
    {
      "id": "ml-preprocess",
      "title": "缺值補齊、類別編碼與前處理",
      "en": "Fitted preprocessing",
      "level": 2,
      "summary": "重播一張缺距離的渡輪單，記錄模型收到的向量。",
      "example": {
        "primary": "未知渡輪與零公里的輸入向量"
      },
      "keywords": [
        "Python",
        "機器學習",
        "缺值指標"
      ]
    },
    {
      "id": "ml-linear-tree",
      "title": "線性分類器與淺層決策樹",
      "en": "Linear scores and shallow trees",
      "level": 2,
      "summary": "為同一筆渡輪訂單分別寫出兩種模型的分數來源。",
      "example": {
        "primary": "30 公里渡輪單的 logit 和樹路徑"
      },
      "keywords": [
        "Python",
        "機器學習",
        "Logit"
      ]
    },
    {
      "id": "ml-validation",
      "title": "過擬合、時間驗證與選模",
      "en": "Temporal model selection",
      "level": 2,
      "summary": "替深度 1、3、8 選一個可交付的版本。",
      "example": {
        "primary": "跨週比較深度 1、3、8 的樹"
      },
      "keywords": [
        "Python",
        "機器學習",
        "過擬合"
      ]
    },
    {
      "id": "ml-clustering",
      "title": "配送站分群與特徵尺度",
      "en": "Clustering and feature scales",
      "level": 2,
      "summary": "將四站分兩群並為調度員解釋哪兩站移動。",
      "example": {
        "primary": "四個站點的公里數與件數"
      },
      "keywords": [
        "Python",
        "機器學習",
        "中心"
      ]
    }
  ]
}
