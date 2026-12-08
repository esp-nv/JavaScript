# Урок 06: Колекции (`Map`, `Set`), Текстообработка и Регулярни изрази в JavaScript

> **Цел на урока:** Да овладеем специализираните вградени колекции `Map` и `Set` в JavaScript, неизменяемата текстообработка с модерните методи на `String` и работата с регулярни изрази (`RegExp`, именувани групи, `matchAll`). В края на урока сравняваме тези структури с **C#** и разглеждаме критични капани, гранични случаи и решения.

---

## Част I: Как работят колекциите, низовете и RegExp в JavaScript (ES2025+)

### 1. Асоциативни колекции: `Map` и `Set`

В модерен JavaScript, освен обикновените обекти `{}` и масиви `[]`, разполагаме с оптимизирани структури от данни с $O(1)$ средна сложност за търсене, добавяне и изтриване:

#### `Map` (Речник от двойки ключ–стойност)
* Ключовете могат да бъдат от **всякакъв тип** (низове, числа, обекти, функции), не само низове/символи.
* Пази **строгия ред на вмъкване** на елементите.
* Има директно свойство `.size` и чисти методи `.set(k, v)`, `.get(k)`, `.has(k)`, `.delete(k)`.

```javascript
const resources = new Map();
resources.set("Gold", 155);
resources.set("Gold", (resources.get("Gold") ?? 0) + 15); // 170

for (const [resource, amount] of resources) {
  console.log(`${resource} -> ${amount}`);
}
```

#### `Set` (Колекция от уникални стойности)
* Автоматично елиминира дубликати (използва алгоритъма *SameValueZero*, при който `NaN === NaN`).
* Идеален за премахване на повтарящи се елементи от масив или низ: `new Set(iterable)`.

```javascript
const uniqueChars = new Set("ASDASD");
console.log(uniqueChars.size); // 3 ('A', 'S', 'D')
```

---

### 2. Работа с низове (`String`)

Низовете в JavaScript са **неизменяеми (immutable)** — всеки метод на `String` връща **нов низ**, без да променя оригинала.

* **Търсене и извличане:**
  * `str.includes(sub)`, `str.startsWith(sub)`, `str.endsWith(sub)`
  * `str.indexOf(sub)` / `str.lastIndexOf(sub)` — връщат индекса или `-1`.
  * `str.slice(start, end)` — предпочитан метод за изрязване (поддържа и отрицателни индекси, напр. `str.slice(-4)`).
* **Трансформация и форматиране:**
  * `str.toUpperCase()` / `str.toLowerCase()`
  * `str.trim()` / `str.trimStart()` / `str.trimEnd()`
  * `str.repeat(count)` — повтаря низа `count` пъти (при `0` връща `""`).
  * `str.padStart(len, char)` / `str.padEnd(len, char)` — допълва низа до зададена дължина.
  * `str.replaceAll(search, replacement)` — заменя всички срещания (ES2021+).

```javascript
const path = "C:\\Projects\\App.test.js";
const lastSlash = path.lastIndexOf("\\");
const lastDot = path.lastIndexOf(".");

const fileName = path.slice(lastSlash + 1, lastDot); // "App.test"
const extension = path.slice(lastDot + 1);           // "js"
```

---

### 3. Регулярни изрази (`RegExp`)

В JavaScript регулярните изрази са вграден обект и могат да се пишат като литерал `/pattern/flags` или с конструктор `new RegExp(pattern, flags)`:

* **Основни флагове:**
  * `g` (*global*) — търси всички съвпадения, а не само първото.
  * `i` (*case-insensitive*) — игнорира главни/малки букви.
  * `m` (*multiline*) — `^` и `$` важат за всеки ред.
  * `u` (*unicode*) — пълна поддръжка на Unicode символи и емоджита.
* **Именувани групи (`(?<name>...)`) и `matchAll()`:**
  `str.matchAll(regex)` връща итератор от всички съвпадения заедно с техните групи (`match.groups`):

```javascript
const pattern = /%(?<customer>[A-Z][a-z]+)%[^|\(\%.]*<(?<product>[^\vert{}\)%.]+)>[^|\(\%.]*\Vert{}(?<count>\d+)\Vert{}[^\vert{}\)%.\d]*(?<price>\d+(?:\.\d+)?)\$/g;

const line = "%George%<Croissant>|2|10.3\$";
for (const match of line.matchAll(pattern)) {
  const { customer, product, count, price } = match.groups;
  console.log(customer, product, Number(count) * Number(price));
}
```

---

## Част II: Сравнение между JavaScript и C#

| Характеристика | JavaScript (ES2025+) | C# (.NET) |
| :--- | :--- | :--- |
| **Речник (Key-Value колекция)** | `new Map()` (пази реда на вмъкване; ключове от всякакъв тип) | `new Dictionary<TKey, TValue>()` (строго типизиран) |
| **Множество от уникални елементи** | `new Set()` (`.add()`, `.has()`, `.delete()`, `.size`) | `new HashSet<T>()` (`.Add()`, `.Contains()`, `.Remove()`, `.Count`) |
| **Сортиране на `Map` по ключ** | `[...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))` | `SortedDictionary<TKey, TValue>` или `dict.OrderBy(kvp => kvp.Key)` |
| **Динамично сглобяване на низ** | Масив от части + `parts.join("")` или `+=` (V8 оптимизира с ConsString) | `System.Text.StringBuilder` (`.Append()`, `.ToString()`) |
| **Изрязване на подниз** | `str.slice(startIndex, endIndex)` (вторият параметър е **краен индекс**) | `str.Substring(startIndex, length)` (вторият параметър е **дължина**) |
| **Регулярен израз (синтаксис)** | Литерал `/pattern/g` или `new RegExp(...)` | `new Regex(@"pattern")` (verbatim низ `@"..."`) |
| **Всички съвпадения с групи** | `str.matchAll(regex)` (изисква флаг `g`) | `Regex.Matches(str, pattern)` (`MatchCollection`) |
| **Разделяне на низ по разделители** | `str.split(", ")` или `str.split(/\s*,\s*/)` | `str.Split(", ", StringSplitOptions.RemoveEmptyEntries)` |

### Паралелен пример: C# срещу JavaScript

**C# код:**
```csharp
var companyUsers = new Dictionary<string, HashSet<string>>();
if (!companyUsers.ContainsKey(company))
{
    companyUsers[company] = new HashSet<string>();
}
companyUsers[company].Add(employeeId);

foreach (var (name, ids) in companyUsers.OrderBy(c => c.Key))
{
    Console.WriteLine(name);
    foreach (var id in ids) Console.WriteLine(\$"-- {id}");
}
```

**Еквивалентен JavaScript код:**
```javascript
const companyUsers = new Map();
if (!companyUsers.has(company)) {
  companyUsers.set(company, new Set());
}
companyUsers.get(company).add(employeeId);

const sorted = [...companyUsers.entries()].sort((a, b) => a[0].localeCompare(b[0]));
for (const [name, ids] of sorted) {
  console.log(name);
  for (const id of ids) console.log(`-- ${id}`);
}
```

---

## Част III: Капани, гранични случаи, грешки и как да ги оправим

### Капан 1: `str.slice(start, end)` срещу C# `str.Substring(start, length)`
* **Проблемът:** В C# вторият аргумент на `Substring(start, length)` е **брой символи**. В JavaScript вторият аргумент на `slice(start, end)` и `substring(start, end)` е **краен индекс (не включително)**!
* **Къде възниква грешката:**
  ```javascript
  const text = "Hello World";
  // Опит да вземем 5 символа, започвайки от индекс 6:
  console.log(text.slice(6, 5)); // "" (празен низ, защото end < start!)
  ```
* **Как да го оправим:** Използвайте `slice(start, start + length)`:
  ```javascript
  console.log(text.slice(6, 6 + 5)); // "World"
  ```

---

### Капан 2: Състоянието `lastIndex` при глобален `RegExp` с `.exec()` или `.test()` в цикъл
* **Проблемът:** Когато един `RegExp` има флаг `g` (напр. `const re = /\d+/g`), той е **stateful** обект — пази вътрешен указател `re.lastIndex` след всяко извикване на `.test()` или `.exec()`. При повторно използване върху друг низ търсенето започва от средата на новия низ и пропуска съвпадения!
* **Къде възниква грешката:**
  ```javascript
  const re = /[@#\(^]{6,}/g; console.log(re.test("@@@@@@")); // true (lastIndex става 6) console.log(re.test("\)\$\$\$\$\$")); // false! (започва търсенето от индекс 6!)
  ```
* **Как да го оправим:** Не използвайте флаг `g` при единична проверка с `.test()`/`.match()`, или използвайте `str.matchAll(re)`, който автоматично клонира regex-а с `lastIndex = 0`.

---

### Капан 3: `JSON.stringify(new Map())` или `new Set()` връща `"{}"`
* **Проблемът:** За разлика от обикновените обекти и масиви, `Map` и `Set` съхраняват елементите си във вътрешни слотове, които `JSON.stringify` не сериализира директно.
* **Къде възниква грешката:**
  ```javascript
  const mySet = new Set([1, 2, 3]);
  console.log(JSON.stringify(mySet)); // "{}"!
  ```
* **Как да го оправим:** Преобразувайте ги предварително в масив със Spread оператора:
  ```javascript
  console.log(JSON.stringify([...mySet]));           // "[1,2,3]"
  console.log(JSON.stringify([...myMap.entries()])); // '[["a",1]]'
  ```

---

### Капан 4: Опит за директна промяна на символ в низ (`str[0] = 'A'`)
* **Проблемът:** В C# `char[]` може да се променя по индекс, докато в JavaScript низовете са строго **immutable**. В нестриктен режим `str[0] = 'A'` се игнорира тихо без грешка, а в `'use strict'` режим хвърля `TypeError`.
* **Как да го оправим:** Сглобявайте нов низ чрез масив `chars.push(...)` + `chars.join("")`, или използвайте `.slice()` / `.replace()`.

---

### Капан 5: Сортиране на `Map` по ключ като числа (`[10, 2]` вместо `[2, 10]`)
* **Проблемът:** Ако ключовете в `Map` са низове (напр. от входен масив), `[...map.entries()].sort()` без компаратор ги сортира лексикографски (`"10"` преди `"2"`).
* **Как да го оправим:** Ако ключовете са числови, парсвайте ги с `Number(key)` при вмъкване в `Map` (защото `Map` поддържа числови ключове!) и сортирайте с `(a, b) => a[0] - b[0]`.
