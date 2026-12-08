# Урок 04: Масиви и Функционални методи в JavaScript

> **Цел на урока:** Да овладеем вътрешното устройство на масивите в JavaScript, разликата между мутиращи и немутиращи (ES2023+) методи, функционалните методи от висок ред (`map`, `filter`, `reduce`, `find`, `some`, `every`) и деструктурирането. В края на урока сравняваме JS масивите с **C# (`T[]`, `List<T>` и LINQ)**.

---

## Част I: Как работят масивите в JavaScript (ES2025+)

### 1. Динамична природа, деструктуриране и Spread (`...`)

В JavaScript масивите (`Array`) са **динамични обекти** с променлива дължина, които могат да съхраняват елементи от всякакъв тип и се индексират от `0`.

```javascript
const numbers =;

// Деструктуриране (Array Destructuring)
const [first, second, ...rest] = numbers;
console.log(first);  // 10
console.log(second); // 20
console.log(rest);   // [30, 40]

// Плитко копиране и сливане със Spread оператор (...)
const copy = [...numbers];
const merged = [...numbers, 50, 60];
```

---

### 2. Мутиращи срещу Немутиращи методи

Различаването на методите, които променят оригиналния масив на място (in-place), от тези, които връщат нов масив, е ключово за избягване на странични ефекти:

#### Мутиращи методи (променят оригиналния масив):
* `push(...items)` / `pop()` — добавя / премахва елемент в **края** ($O(1)$).
* `unshift(...items)` / `shift()` — добавя / премахва елемент в **началото** ($O(n)$).
* `splice(start, deleteCount, ...items)` — изтрива, заменя или вмъква елементи на произволен индекс.
* `sort(compareFn)` / `reverse()` — сортира или обръща масива **на място**.

#### Немутиращи методи (връщат нов масив, без да пипат оригинала):
* `slice(start, end)` — изрязва подмасив от `start` до `end` (без `end`).
* `concat(...arrays)` — обединява масиви.
* **Модерни ES2023+ немутиращи аналози:** `toSorted(compareFn)`, `toReversed()`, `toSpliced(...)`, `with(index, value)`.

```javascript
const nums =;

// Внимание: без подаден компаратор .sort() сортира лексикографски (като низове)!
const sortedAsc = nums.toSorted((a, b) => a - b); // [1, 2, 3]
console.log(nums); // [3, 1, 2] (оригиналът остава непокътнат)
```

---

### 3. Функционални методи от висок ред (`map`, `filter`, `reduce`, `find`)

Функционалните методи приемат callback функция `(element, index, array) => ...` и позволяват декларативно верижно извикване (*Method Chaining*):

```javascript
const rawInput = ["10", "25", "7", "40", "15"];

const evenDoubledSum = rawInput
  .map(Number)                  // [10, 25, 7, 40, 15] -> преобразува всеки елемент
  .filter(n => n % 2 === 0)     // [10, 40] -> оставя само четните числа
  .map(n => n * 2)              // [20, 80] -> удвоява ги
  .reduce((acc, n) => acc + n, 0); // 100 -> акумулира в една обща стойност

console.log(evenDoubledSum); // 100
```

#### Методи за търсене и проверка:
* `includes(value)` — връща `true`/`false` дали елементът съществува (използва SameValueZero, намира и `NaN`).
* `indexOf(value)` — връща първия индекс на елемента или `-1`, ако липсва.
* `find(predicate)` / `findIndex(predicate)` — връща първия елемент (или индекса му), отговарящ на условието (`undefined` / `-1` при липса).
* `some(predicate)` — връща `true`, ако **поне един** елемент отговаря на условието.
* `every(predicate)` — връща `true`, ако **всички** елементи отговарят на условието.

---

### 4. Капан при премахване на елементи в цикъл

Никога не изтривайте елементи със `splice()` в стандартно `for (let i = 0; i < arr.length; i++)` без да коригирате индекса `i`, защото при изтриване следващият елемент се измества наляво и бива прескочен!

```javascript
// Безопасен подход при премахване с splice:
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) {
    arr.splice(i, 1);
    i--; // Връщаме индекса с 1 назад, за да не прескочим следващия елемент
  }
}
```

---

## Част II: Сравнение между JavaScript и C#

| Характеристика | JavaScript (ES2025+) | C# (.NET) |
| :--- | :--- | :--- |
| **Фиксиран срещу динамичен размер** | Единствен тип `Array` — винаги динамичен (като `List<T>`) | Разделени: `T[]` (фиксиран размер) и `List<T>` (динамичен) |
| **Сортиране на числа по подразбиране** | `arr.sort()` сортира **като текст** (`[10, 2]` → `[10, 2]`); изисква `(a, b) => a - b` | `Array.Sort(arr)` / `list.Sort()` сортира числово по подразбиране |
| **Трансформация на елементи** | `arr.map(x => x * 2)` | `list.Select(x => x * 2)` (LINQ) |
| **Филтриране на елементи** | `arr.filter(x => x > 5)` | `list.Where(x => x > 5)` (LINQ) |
| **Агрегация / Сумиране** | `arr.reduce((acc, x) => acc + x, 0)` | `list.Aggregate(0, (acc, x) => acc + x)` или `list.Sum()` (LINQ) |
| **Търсене на първи съвпадащ** | `arr.find(x => x > 5)` (`undefined` при липса) | `list.FirstOrDefault(x => x > 5)` (`default(T)` при липса) |
| **Проверка за наличие / условие** | `arr.includes(x)`, `arr.some(...)`, `arr.every(...)` | `list.Contains(x)`, `list.Any(...)`, `list.All(...)` (LINQ) |
| **Изрязване / Изтриване на диапазон** | `arr.slice(start, end)` / `arr.splice(idx, count)` | `arr[start..end]` (Range) / `list.RemoveRange(idx, count)` |
| **Обединяване в низ** | `arr.join(", ")` | `string.Join(", ", arr)` |
| **Лениво срещу незабавно изпълнение** | **Eager (незабавно):** всеки `.map()` / `.filter()` създава нов масив веднага | **Deferred (лениво):** LINQ заявките се изпълняват чак при `.ToList()` / `foreach` |

### Паралелен пример: C# (LINQ) срещу JavaScript

**C# код:**
```csharp
int[] numbers = { 1, 2, 3, 4, 5, 6 };

int result = numbers
    .Where(n => n % 2 == 0)
    .Select(n => n * 10)
    .Sum();

Console.WriteLine(result); // 120
```

**Еквивалентен JavaScript код:**
```javascript
const numbers =;

const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 10)
  .reduce((sum, n) => sum + n, 0);

console.log(result); // 120
```
