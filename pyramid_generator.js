function pyramid(char, rows, inverted) {
  let result = "\n";

  for (let i = 0; i < rows; i++) {
    let level = inverted ? rows - 1 - i : i;

    let spaces = rows - 1 - level;
    let chars = 2 * level + 1;

    result += " ".repeat(spaces);
    result += char.repeat(chars);
    result += "\n";
  }

  return result;
}