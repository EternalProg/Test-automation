// Вимірювання з кроків 1 і 9: скільки місць у тестах доведеться змінити
// при зміні конкретного елемента, та чи немає локаторів у файлах тестів.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk('tests').filter((file) => file.endsWith('.ts'));
const count = (list, pattern) =>
  list.reduce(
    (sum, file) =>
      sum + (readFileSync(file, 'utf8').match(pattern) ?? []).length,
    0,
  );
const where = (list, pattern) =>
  list.filter(
    (file) => (readFileSync(file, 'utf8').match(pattern) ?? []).length > 0,
  );

const specs = files.filter((file) => file.endsWith('.spec.ts'));
const objects = files.filter((file) =>
  /tests\/(pages|components)\//.test(file),
);

const username = /getByPlaceholder\('Username'\)/g;
const card = /getByTestId\('inventory-item'\)/g;
const anyLocator = /\.(getBy\w+|locator|frameLocator)\(/g;

console.log(
  `Поле імені користувача, getByPlaceholder('Username'): ${count(files, username)}`,
);
console.log(`  файли: ${where(files, username).join(', ') || '-'}`);
console.log(
  `Картка товару, getByTestId('inventory-item'): ${count(files, card)}`,
);
console.log(`  файли: ${where(files, card).join(', ') || '-'}`);
console.log(
  `Виклики локаторів у файлах *.spec.ts: ${count(specs, anyLocator)}`,
);
console.log(
  `Виклики expect( у сторінкових і компонентних об'єктах: ${count(objects, /expect\(/g)}`,
);
