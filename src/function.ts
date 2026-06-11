// ディスプレイ表示を制限する関数
export function getDisplay(pressed: string, current: string): string {
  let result: string;

  //"-"の後に数字を押したら負数
  if (current === "-") {
    return current + pressed;
  }

  // 先頭の 0 を新しい数字に置き換える
  if (current === "0" && pressed !== ".") {
    return pressed;
  }

  const currentWithoutDecimalPoint = current.replace(".", "").replace("-", "");

  // 小数点を除いた桁数が8未満か確認
  if (currentWithoutDecimalPoint.length < 8) {
    //8桁未満なら入力値を追加
    result = current + pressed;

    //8桁以上なら現在の値を保持
  } else {
    result = current;
  }

  return result;
}

// 計算結果の表示形式を整える関数
export function formatResult(result: number): string {
  let resultText = String(result);

  //小数点を除いて8桁超えたら指数表示
  if (resultText.replace(".", "").replace("-", "").length > 8) {
    return result.toExponential(7);
  }

  return resultText;
}

// 0 で割っているか判定する関数
export function isDivideByZero(operator: string, second: number): boolean {
  return operator === "/" && second === 0;
}

// 演算子に応じて計算を行う関数
export function calculate(
  first: number,
  second: number,
  operator: string
): number {
  if (operator === "+") return first + second; //足し算
  if (operator === "-") return first - second; //引き算
  if (operator === "*") return first * second; //掛け算
  if (operator === "/") return first / second; //割り算
  // 条件に一致しない場合は 0 を返す
  return 0;
}

// 演算子を表示用に変換する関数
export function formatOperator(operator: string): string {
  // ”*” を "×" に変換
  if (operator === "*") {
    return "×";
  }
  // "/" を "÷" に変換
  if (operator === "/") {
    return "÷";
  }
  return operator; //それ以外の演算子はそのまま返す
}
