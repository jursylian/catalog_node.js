//// 2
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "info.txt");
const text = "Node is awesome!";

fs.writeFile(filePath, text, (err) => {
  if (err) {
    return console.error("Ошибка при записи файла:", err);
  }
  console.log('Файл "info.txt" успешно записан.');

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return console.error("Ошибка при чтении файла:", err);
    }
    console.log("Содержимое файла:", data);
  });
});
