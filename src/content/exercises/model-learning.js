export default [
  {
    "id": "ml-data-split-1",
    "skill": "ml-data-split",
    "title": "跨組訂單稽核",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `overlap(groups)`。groups 是三份可為空的訂單 ID 串列。回傳至少出現在兩組的字串 ID，去重並遞增排序。只在同一組重複出現的明細不算洩漏。",
    "hints": [
      "先把每一組轉成集合，再累計每個鍵出現過幾組。"
    ],
    "starter": "def overlap(groups):\n    pass",
    "solution": "def overlap(groups):\n    seen = set()\n    shared = set()\n    for group in groups:\n        ids = set(group)\n        shared.update(seen & ids)\n        seen.update(ids)\n    return sorted(shared)",
    "tests": [
      {
        "name": "同組明細",
        "code": "assert overlap([[\"B\",\"B\"],[\"A\"],[]]) == []"
      },
      {
        "name": "非相鄰組",
        "code": "assert overlap([[\"C\",\"A\",\"B\"],[\"B\"],[\"C\",\"A\"]]) == [\"A\",\"B\",\"C\"]"
      },
      {
        "name": "三組同鍵",
        "code": "assert overlap([[\"A\"],[\"A\",\"A\"],[\"A\"]]) == [\"A\"]"
      }
    ]
  },
  {
    "id": "ml-regression-1",
    "skill": "ml-regression",
    "title": "計算配送時數 MAE",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `mae(actual, predicted)`。兩列為等長非空的配送時數，回傳平均絕對誤差。空輸入或列數不同時丟出 ValueError。",
    "hints": [
      "相減後先取絕對值，再除以原始筆數。"
    ],
    "starter": "def mae(actual, predicted):\n    pass",
    "solution": "def mae(actual, predicted):\n    if not actual or len(actual) != len(predicted):\n        raise ValueError(\"需要等長非空資料\")\n    return sum(abs(y-p) for y, p in zip(actual, predicted)) / len(actual)",
    "tests": [
      {
        "name": "誤差方向相反",
        "code": "assert mae([1,5],[3,3]) == 2"
      },
      {
        "name": "包含完全命中",
        "code": "assert mae([0,2,4],[1,2,3]) == 2/3"
      },
      {
        "name": "筆數不符",
        "code": "def raises(call):\n    try:\n        call()\n    except ValueError:\n        return True\n    return False\nassert raises(lambda: mae([1,2],[1]))"
      },
      {
        "name": "沒有訂單",
        "code": "def raises(call):\n    try:\n        call()\n    except ValueError:\n        return True\n    return False\nassert raises(lambda: mae([],[]))"
      }
    ]
  },
  {
    "id": "ml-threshold-1",
    "skill": "ml-threshold",
    "title": "按門檻與名額挑單",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `pick(orders, threshold, k)`。orders 是同一天的 (整數編號, 分數) 清單，編號唯一。取分數大於等於 threshold 的訂單，分數降序、同分編號遞增，最多回傳 k 個編號。k 為非負整數。",
    "hints": [
      "先篩過門檻，再用兩個排序鍵排候選名單。"
    ],
    "starter": "def pick(orders, threshold, k):\n    pass",
    "solution": "def pick(orders, threshold, k):\n    eligible = [(i, score) for i, score in orders if score >= threshold]\n    eligible.sort(key=lambda row: (-row[1], row[0]))\n    return [i for i, score in eligible[:k]]",
    "tests": [
      {
        "name": "同分與等號",
        "code": "assert pick([(9,0.5),(2,0.5),(8,0.9)],0.5,2) == [8,2]"
      },
      {
        "name": "名額多於候選",
        "code": "assert pick([(3,0.1),(1,0.8)],0.8,10) == [1]"
      },
      {
        "name": "零名額與空單",
        "code": "assert pick([(1,1)],0,0) == [] and pick([],0,9) == []"
      }
    ]
  },
  {
    "id": "dl-tensors-1",
    "skill": "dl-tensors",
    "title": "推導矩陣乘積形狀",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `product_shape(x, w)`。x 與 w 各是兩個正整數組成的 (列, 欄)。回傳 XW 的二維形狀 tuple；共用軸長不同時丟出 ValueError。",
    "hints": [
      "在消去內側的軸之前，先確認兩邊長度一致。"
    ],
    "starter": "def product_shape(x, w):\n    pass",
    "solution": "def product_shape(x, w):\n    batch, features = x\n    inputs, outputs = w\n    if features != inputs:\n        raise ValueError(\"內維不符\")\n    return batch, outputs",
    "tests": [
      {
        "name": "一般批次",
        "code": "assert product_shape((4,3),(3,2)) == (4,2)"
      },
      {
        "name": "單筆單輸出",
        "code": "assert product_shape((1,3),(3,1)) == (1,1)"
      },
      {
        "name": "拒絕轉置",
        "code": "def raises(call):\n    try:\n        call()\n    except ValueError:\n        return True\n    return False\nassert raises(lambda: product_shape((2,3),(2,3)))"
      }
    ]
  },
  {
    "id": "dl-gradients-1",
    "skill": "dl-gradients",
    "title": "單一步平方損失更新",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `update(w, x, y, rate)`。模型預測 wx，損失 (wx−y)²。用單筆的解析梯度更新一次，回傳新權重，輸入皆為有限實數。",
    "hints": [
      "從輸出傳回權重時，還要乘上輸入 x。"
    ],
    "starter": "def update(w, x, y, rate):\n    pass",
    "solution": "def update(w, x, y, rate):\n    error = w*x - y\n    gradient = 2*error*x\n    return w - rate*gradient",
    "tests": [
      {
        "name": "反向傳回輸入",
        "code": "assert abs(update(1,2,6,0.05)-1.8) < 1e-9"
      },
      {
        "name": "負特徵",
        "code": "assert abs(update(1,-2,4,0.1)+1.4) < 1e-9"
      },
      {
        "name": "零特徵",
        "code": "assert update(3,0,7,0.2) == 3"
      }
    ]
  },
  {
    "id": "dl-convolution-1",
    "skill": "dl-convolution",
    "title": "滑動視窗的卷積回應",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `correlate(signal, kernel, stride)`。輸入是一維數值串列、非空核和正整數步長。不翻核、不補邊，只保留完整視窗，回傳各位置的加權和。",
    "hints": [
      "讓最後一個合法起點等於輸入長度減核長度。"
    ],
    "starter": "def correlate(signal, kernel, stride):\n    pass",
    "solution": "def correlate(signal, kernel, stride):\n    output = []\n    for start in range(0, len(signal)-len(kernel)+1, stride):\n        value = sum(signal[start+j]*weight for j, weight in enumerate(kernel))\n        output.append(value)\n    return output",
    "tests": [
      {
        "name": "邊緣方向",
        "code": "assert correlate([0,0,1,1,0],[-1,1],1) == [0,1,0,-1]"
      },
      {
        "name": "跨格與尾端",
        "code": "assert correlate([1,2,4,8,16],[2,1],2) == [4,16]"
      },
      {
        "name": "核長與輸入相等",
        "code": "assert correlate([3,2],[2,-1],2) == [4]"
      },
      {
        "name": "無完整視窗",
        "code": "assert correlate([1],[1,1],1) == []"
      }
    ]
  },
  {
    "id": "dl-attention-1",
    "skill": "dl-attention",
    "title": "穩定的遮罩注意力",
    "kind": "python",
    "level": 2,
    "prompt": "實作 `attention(scores, values, allowed)`。一列已縮放的分數、純量 value 與布林遮罩，三列等長且數值有限。回傳遮罩 softmax 後的加權和。全遮或空列回傳 0；允許分數可大至 1000。",
    "hints": [
      "只在開放位置取最大分數，減掉它再做指數運算。"
    ],
    "starter": "def attention(scores, values, allowed):\n    pass",
    "solution": "def attention(scores, values, allowed):\n    from math import exp\n    active = [(s, v) for s, v, ok in zip(scores, values, allowed) if ok]\n    if not active:\n        return 0.0\n    shift = max(s for s, v in active)\n    terms = [(exp(s-shift), v) for s, v in active]\n    return sum(t*v for t, v in terms) / sum(t for t, v in terms)",
    "tests": [
      {
        "name": "遮住高分位置",
        "code": "assert attention([0,0,1000],[2,6,99],[True,True,False]) == 4"
      },
      {
        "name": "穩定指數",
        "code": "assert abs(attention([999,1000],[0,1],[True,True])-0.7310585786300049) < 1e-9"
      },
      {
        "name": "全遮與空列",
        "code": "assert attention([10],[5],[False]) == 0 and attention([],[],[]) == 0"
      }
    ]
  }
]
