## 過擬合、時間驗證與選模的例子

把同一批訂單交給深度 1、3、8 的樹。訓練錯誤一路下降，較晚一週的漏報卻是 8、5、9 筆。每日追蹤名額相同，深度 8 擅長重現訓練資料，在下一週反而漏掉更多延遲。

| 名詞 | 在這次決策中的意義 |
|---|---|
| 容量 | 模型能表示的規則複雜度，樹深是其中一個限制。 |
| 過擬合 | 模型貼合訓練期細節，對較晚資料的表現變差。 |
| 時間驗證 | 每一輪只用該次驗證期間之前的已知資料訓練。 |
| 選模指標 | 比較前先約定的數字，這裡用固定名額下的漏報數。 |

## 逐步驗算

一個月切成四週。用第一週訓練、第二週驗證，再用前兩週訓練、第三週驗證。每一折重估補值、縮放和模型，只共享設定。第四週保留到選定深度和名額後才開封。比較表如果只換了深度，樣本、日期、派工上限都應對得起來。

```python run
# 每欄代表一個驗證週，三組設定共用訂單與派工規則。
misses = {1: [8, 7], 3: [5, 6], 8: [9, 4]}
for depth, values in misses.items():
    print(depth, values, sum(values))
print("選擇", min(misses, key=lambda depth: (sum(misses[depth]), depth)))
```

:::stop 能完成「替深度 1、3、8 選一個可交付的版本」後可先停。遇到「尖峰週與選模紀錄」再讀下一節。

## 尖峰週與選模紀錄

兩折驗證的結果分別為一組漏報數。直接加總對應「這兩週一共漏掉多少件」，先算各週召回率再平均則對應「每週同權重」。延遲特別多的節慶週會使兩種排名分歧。先依實際決策選指標，在表格保留分折原始計數，讓讀者可用不同權重重算，也看得到某個模型是否只靠一個尖峰週勝出。

選定深度後可按部署流程用更多已取得標籤的資料重新訓練，但應先鎖定可重跑的做法。若重訓後分數分布移動，別直接用保留測試的簽收去重調門檻。可在開發期預留一段校準資料，或先在各時間折模擬重訓後的選擇，再將最後一次評估套用同一流程。

## 不同基準不必共用一個分數尺度

固定名額下，常數基準每天給所有單同一個風險，排序退化成同分裁決。若另設最低分數而常數低於它，基準會完全不派工。試算時同時記名額、最低分數、實際追蹤量與延遲總數。只看漏報會看不出一個模型是否多用了十個名額；只看每次派工命中率則可能偏好永遠只抓最明顯的一筆。

作業的生成器固定隨機種子，每一天五十張單，輸入為距離與搭船旗標。延遲以帶噪音的機率產生，即使兩張單的特徵很像，結果也可能不同。這讓比較表能檢查不同模型對特徵交互作用的利用，同時保留無法靠輸入消除的錯誤。不要把決定標籤的亂數或已知風險直接放回特徵，否則作業會變成重現生成器。

將同一訓練流程重跑兩次，先確認名單與錯分訂單編號完全一致。調一個超參數後，把變動的訂單鍵集合另存，檢查改善是來自救回漏報還是多派人工。若規則要求每班最多五筆，就在各天各自裁切；不能把六天的名額合併後一次拿分數最高的三十筆。

## 跨課作業用的訂單與模型

下方是[延遲預警作業](#/assignment/delay-forecast)共用的完整程式。預設印出六個驗證日的派工結果。每張單都有台北時間的成立時刻，四月一日至三十日每天五十筆，編號全期唯一；標籤有隨機性，請保留種子以重播相同訂單。固定各版設定後，再依作業指定切到保留期。

```python run
# 固定模型、門檻與名額之後才把 phase 改成 "test"，同時填入 picked。
# 第 26 週只比較前三列，第 28 週把 MLP 加入同一張表。
from math import exp, tanh
from random import Random
from datetime import datetime, timedelta, timezone
from typing import NamedTuple

phase, picked = "validation", "tree"
floor, slots = 0.30, 20
if phase not in ("validation", "test") or picked not in ("base", "linear", "tree", "MLP"):
    raise ValueError("請指定 validation 或 test，以及已選定的模型")

class Order(NamedTuple):
    created_at: datetime
    id: int
    distance: float
    ferry: int
    late: int

rng = Random(412)
start = datetime(2026, 4, 1, 9, tzinfo=timezone(timedelta(hours=8)))
rows = []
for day in range(1, 31):
    for serial in range(50):
        distance = rng.random()  # 單位為百公里，成立時已知
        ferry = rng.randrange(2)
        risk = 0.04 + 0.20 * distance + 0.45 * (ferry and distance > 0.55)
        stamp = start + timedelta(days=day-1, minutes=serial)
        rows.append(Order(stamp, 50*(day-1)+serial, distance, ferry, int(rng.random() < risk)))

validation_start = start + timedelta(days=18)
test_start = start + timedelta(days=24)
train = [r for r in rows if r.created_at < validation_start]
# 此資料的標籤在隔日派工前已回填。第 19–24 日驗證，第 25–30 日保留。
if phase == "validation":
    evaluation = [r for r in rows if validation_start <= r.created_at < test_start]
else:
    evaluation = [r for r in rows if r.created_at >= test_start]

def positive_rate(data):
    return sum(r.late for r in data) / len(data)

base = positive_rate(train)
def sigmoid(z):
    return 1 / (1 + exp(-z))

# 限深二的樹；從訓練資料挑使葉內平方誤差最小的分裂。
def fit_tree(data, depth):
    p = positive_rate(data)
    best_loss = len(data)*p*(1-p)
    split = None
    if depth:
        for col, cuts in [("distance", (0.25, 0.5, 0.55, 0.75)), ("ferry", (0.5,))]:
            for cut in cuts:
                left = [r for r in data if getattr(r, col) < cut]
                right = [r for r in data if getattr(r, col) >= cut]
                if min(len(left), len(right)) < 15:
                    continue
                loss = sum(len(g)*positive_rate(g)*(1-positive_rate(g)) for g in [left, right])
                if loss < best_loss:
                    best_loss, split = loss, (col, cut, left, right)
    if split is None:
        return lambda r: p
    col, cut, left, right = split
    a, b = fit_tree(left, depth-1), fit_tree(right, depth-1)
    return lambda r: a(r) if getattr(r, col) < cut else b(r)

def fit_network(hidden):
    # 沒有隱藏層時是 logistic regression；有隱藏層時用 tanh 與單一 sigmoid 輸出。
    init = Random(73)
    first = [[init.uniform(-0.5, 0.5) for _ in range(3)] for _ in range(hidden)]
    last = [0.0] * ((hidden or 2) + 1)
    def forward(r):
        x = [1, r.distance, r.ferry]
        h = [tanh(sum(a*b for a,b in zip(w,x))) for w in first] if hidden else x[1:]
        return x, h, sigmoid(last[0] + sum(w*v for w,v in zip(last[1:],h)))
    for epoch in range(16):
        for r in train:
            x, h, p = forward(r)
            delta = p-r.late  # sigmoid 與二元交叉熵對 logit 的導數
            for j, w in enumerate(first):
                grad = delta * last[j+1] * (1-h[j]**2)
                for k in range(3):
                    w[k] -= 0.03 * grad * x[k]
            last[0] -= 0.03 * delta
            for j, v in enumerate(h):
                last[j+1] -= 0.03 * delta * v
    return lambda r: forward(r)[2]

models = {"base": lambda r: base, "linear": fit_network(0),
          "tree": fit_tree(train, 2), "MLP": fit_network(4)}
for name, score in models.items():
    if phase == "test" and name != picked:
        continue
    sent = set()
    for day in sorted({r.created_at.date() for r in evaluation}):
        eligible = [(score(r), r.id) for r in evaluation if r.created_at.date() == day and score(r) >= floor]
        eligible.sort(key=lambda pair: (-pair[0], pair[1]))
        sent.update(i for _, i in eligible[:slots])
    missed = [r for r in evaluation if r.late and r.id not in sent]
    false_alarms = [r for r in evaluation if not r.late and r.id in sent]
    print(phase, name, "追蹤、漏報、誤報", len(sent), len(missed), len(false_alarms))
    for error in (missed[:1] + false_alarms[:1]):
        print(error.created_at.isoformat(), error.id, error.distance, error.ferry,
              "標籤", error.late, "分數", round(score(error), 4))
```

## 常見錯誤與判讀

| 條件 | 容易誤選的結果或做法 | 校正依據 |
|---|---|---|
| 固定名額下深度 1、3、8 的驗證漏報數為 8、5、9，先選哪個？ | 深度 8 | 預先指定的目標是減少驗證漏報，在相同訂單和限制下五筆最少。 |
| 時間驗證第二折加入前一週的新資料，補值器怎麼處理？ | 使用未來兩週的整體中位數 | 每一折模擬當時可取得的資料，連前處理也要在那個範圍內擬合。 |
| 看完測試誤差又調樹深，還能如何取得獨立估計？ | 繼續重複計算相同測試指標 | 只要測試結果影響選擇，它已參與開發；新的未使用期間才能提供獨立檢查。 |

## 動手驗收

1. **容量**　在相同日期比較深度，記錄訓練與驗證各自的漏報。
2. **時間折**　畫出兩折的起迄日，確認每折補值器只看該折訓練列。
3. **選擇**　寫下同分的裁決規則，例如漏報相同選較淺的樹。

交付物是兩折比較表、簡單基準與保留測試期的日期。接著改一個條件：下一週遇到大型活動，重新分週報告，不把一次尖峰當成穩定提升。
