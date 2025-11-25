// DOM取得
const namesInput = document.getElementById("names");
const uniqueCheckbox = document.getElementById("unique-names");
const drawButton = document.getElementById("draw-button");
const resetButton = document.getElementById("reset-button");
const resultList = document.getElementById("result-list");
const message = document.getElementById("message");
const timestamp = document.getElementById("timestamp");

// ローカルストレージキー
const STORAGE_KEY = "presentation-lottery-names";

// ページ読み込み時に前回の参加者リストを復元
window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    namesInput.value = saved;
  }
});

// Fisher–Yates シャッフル
function shuffle(array) {
  const arr = array.slice(); // 元を破壊しない
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0〜i
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// くじ引きメイン処理
function drawLottery() {
  // 入力から名前配列を作る
  const rawText = namesInput.value || "";
  const lines = rawText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0); // 空行は除外

  if (lines.length === 0) {
    message.textContent = "参加者が入力されていません。";
    resultList.innerHTML = "";
    timestamp.textContent = "";
    return;
  }

  let names = lines;

  // 重複をまとめるオプション
  if (uniqueCheckbox.checked) {
    const set = new Set(names);
    names = Array.from(set);
  }

  // シャッフル
  const shuffled = shuffle(names);

  // 結果表示をクリア
  resultList.innerHTML = "";

  shuffled.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    resultList.appendChild(li);
  });

  message.textContent = `全${shuffled.length}人の発表順をランダムに決めました。`;

  // 実行時刻を表示
  const now = new Date();
  const formatted = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(
    now.getHours()
  ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  timestamp.textContent = `くじ引き実行時刻: ${formatted}`;

  // 入力内容を保存
  localStorage.setItem(STORAGE_KEY, rawText);
}

// リセット処理
function resetAll() {
  namesInput.value = "";
  resultList.innerHTML = "";
  message.textContent = "まだくじは引かれていません。";
  timestamp.textContent = "";
  uniqueCheckbox.checked = false;
  localStorage.removeItem(STORAGE_KEY);
}

// イベント登録
drawButton.addEventListener("click", () => {
  drawLottery();
});

resetButton.addEventListener("click", () => {
  resetAll();
});

// Enterキーでくじ実行したい場合（任意）
// namesInput.addEventListener("keydown", (e) => {
//   if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
//     drawLottery();
//   }
// });
