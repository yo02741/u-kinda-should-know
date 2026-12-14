export default {
  "id": "deep-learning",
  "track": "ai",
  "no": 42,
  "title": "深度學習",
  "en": "DEEP LEARNING",
  "color": "violet",
  "tagline": "從矩陣乘法追到梯度更新，實作卷積、注意力，再重播模型交付後的第一筆預測。",
  "skills": [
    {
      "id": "dl-tensors",
      "title": "張量形狀與前向傳播",
      "en": "Tensor shapes and forward passes",
      "level": 1,
      "summary": "畫出三筆訂單、兩個輸入和四個輸出的層。",
      "example": {
        "primary": "兩筆三欄資料乘上三列兩欄的權重"
      },
      "keywords": [
        "Python",
        "深度學習",
        "Batch 軸"
      ]
    },
    {
      "id": "dl-gradients",
      "title": "損失、梯度與反向傳播",
      "en": "Loss and backpropagation",
      "level": 2,
      "summary": "驗算單一權重的反向傳播結果，找出漏乘輸入的錯誤。",
      "example": {
        "primary": "用中心差分核對平方損失的梯度"
      },
      "keywords": [
        "Python",
        "深度學習",
        "梯度"
      ]
    },
    {
      "id": "dl-mlp",
      "title": "從 XOR 到多層感知器",
      "en": "Nonlinear hidden layers",
      "level": 2,
      "summary": "用兩個隱藏單元實現 XOR，逐筆解釋兩個負例。",
      "example": {
        "primary": "兩個 ReLU 實現四個 XOR 輸入"
      },
      "keywords": [
        "Python",
        "深度學習",
        "ReLU"
      ]
    },
    {
      "id": "dl-training",
      "title": "Mini-batch、學習率與早停",
      "en": "Mini-batches and early stopping",
      "level": 2,
      "summary": "切換三個學習率，找出驗證資料上應保留的 epoch。",
      "example": {
        "primary": "兩批不同斜率的更新與驗證 MSE"
      },
      "keywords": [
        "Python",
        "深度學習",
        "Epoch"
      ],
      "lab": "LearningRateLab"
    },
    {
      "id": "dl-convolution",
      "title": "CNN 的局部視窗與共享權重",
      "en": "Convolution and shared weights",
      "level": 2,
      "summary": "為兩張黑白貼紙各畫一列卷積輸出，標出哪側是亮邊。",
      "example": {
        "primary": "灰階貼紙的明暗邊緣"
      },
      "keywords": [
        "Python",
        "深度學習",
        "Stride"
      ]
    },
    {
      "id": "dl-attention",
      "title": "Embedding、注意力與序列遮罩",
      "en": "Embeddings and masked attention",
      "level": 3,
      "summary": "為第二詞計算一列注意力，對照無遮罩與因果遮罩。",
      "example": {
        "primary": "第二個詞能讀到的前兩個位置"
      },
      "keywords": [
        "Python",
        "深度學習",
        "Query 與 key"
      ]
    },
    {
      "id": "dl-transfer",
      "title": "預訓練、凍結特徵與微調",
      "en": "Transfer learning and fine-tuning",
      "level": 3,
      "summary": "根據人工紀錄，在成本上限二單位與四單位時各選一次。",
      "example": {
        "primary": "受潮貼紙的凍結與解凍紀錄"
      },
      "keywords": [
        "Python",
        "深度學習",
        "骨幹"
      ]
    },
    {
      "id": "dl-inference",
      "title": "推論一致性、漂移與模型交付",
      "en": "Inference parity and drift",
      "level": 3,
      "summary": "寫一份接班者能執行的模型交付與回退紀錄。",
      "example": {
        "primary": "新區訂單的公里與公尺重播"
      },
      "keywords": [
        "Python",
        "深度學習",
        "重播樣本"
      ]
    }
  ]
}
