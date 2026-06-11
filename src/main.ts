import "./style.css";
import { getDisplay } from "./function";
import { formatResult } from "./function";
import { isDivideByZero } from "./function";
import { calculate } from "./function";
import { formatOperator } from "./function";

// ボタンをすべて取得
const buttons = document.querySelectorAll(
  ".btn"
) as NodeListOf<HTMLButtonElement>;

// ディスプレイ要素を取得
const display = document.getElementById("display-value") as HTMLElement;

// それぞれの状態
let current = "0"; //現在、入力している数字
let previous = ""; //前の数値
let operator = ""; //記号〔演算子〕
let expression = ""; //履歴用
let isAfterCalulator = false; //計算直後かどうかを管理する

// 各ボタンにクリックイベントをつける
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // クリックされたボタンのdata-valueを取得
    const inputValue = button.dataset.value ?? "0";

    // 状態確認用ログ
    console.log("inputValue:", inputValue);
    console.log("current:", current);
    console.log("previous:", previous);
    console.log("operator:", operator);

    // 現在 ディスプレイに表示されている値
    const displayValue = display.textContent;

    // ＝：保存した数値と現在の数値を計算
    let historyList = document.getElementById(
      "history-list"
    ) as HTMLUListElement;

    // 最初の”-”は負数のマイナス記号
    if (
      inputValue === "-" &&
      (current === "" || current === "0") &&
      previous === "" &&
      operator === ""
    ) {
      current = "-";
      display.textContent = current;
      return;
    }

    // "="が押されたら計算する
    if (inputValue === "=") {
      if (previous === "" || operator === "" || current === "") {
        return;
      }

      const first = Number(previous);
      const second = Number(current);

      // ０除算なら「エラー」を表示
      if (isDivideByZero(operator, second)) {
        display.textContent = "エラー";

        current = "0";
        previous = "";
        operator = "";

        return;
      }

      // calculate関数で計算
      const result = calculate(first, second, operator);
      const historyItem = document.createElement("li");
      const displayOperator = formatOperator(operator);

      historyItem.textContent = ` ${expression} ${displayOperator} ${current}`;

      // 前の履歴は消す
      historyList.innerHTML = "";

      // 新しい履歴だけ残す
      historyList.appendChild(historyItem);

      current = formatResult(result);
      previous = "";
      operator = "";
      display.textContent = current;
      isAfterCalulator = true;
      return;
    }

    // 演算子：現在の数値を保存して、次の入力へ
    if (["+", "-", "*", "/"].includes(inputValue)) {
      // 初期状態では "+" "*" "/" を無視
      if (
        current === "0" &&
        previous === "" &&
        operator === "" &&
        ["+", "*", "/"].includes(inputValue)
      ) {
        return;
      }

      // 演算子が連続入力されたら上書きする
      if (operator !== "" && current === "") {
        operator = inputValue;
        return;
      }

      // 前の計算結果を使って連続計算する
      if (previous !== "" && operator !== "" && current !== "") {
        const first = Number(previous);
        const second = Number(current);

        const result = calculate(first, second, operator);
        const displayOperator = formatOperator(operator);

        previous = String(result);
        expression += ` ${displayOperator} ${current}`;
        display.textContent = previous;
      } else {
        // 初回の演算子入力時は現在の数値を保持
        previous = current;
        expression = current;
      } // 演算子を保存して次の入力へ
      operator = inputValue;
      current = "";
      return;
    }

    // C：状態をすべて初期化
    if (inputValue === "C") {
      current = "";
      previous = "";
      operator = "";
      expression = "";
      isAfterCalulator = false;
      display.textContent = "0";

      const historyList = document.getElementById(
        "history-list"
      ) as HTMLUListElement;
      historyList.innerHTML = "";
      return;
    }

    // 初期状態では小数点を無視する
    if (
      inputValue === "." &&
      current === "" &&
      previous === "" &&
      operator === ""
    ) {
      return (display.textContent = "0");
    }

    // 小数点の重複入力を防ぐ
    if (
      inputValue === "." &&
      (displayValue === "" || displayValue?.includes("."))
    ) {
      return;
    }

    // 計算直後に数字が押されたら新しい入力を開始
    if (isAfterCalulator && current !== "-") {
      current = "0";
      isAfterCalulator = false;
    }

    // ディスプレイ表示を更新
    const newDisplay = getDisplay(inputValue, current);
    current = newDisplay;
    display.textContent = current;
  });
});
