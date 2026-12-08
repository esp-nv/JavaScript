# JavaScript Основи (ES2025+) – Пълен курс, Сравнение с C# и Практически задачи

Цялостно хранилище (repository) за усвояване на модерен **JavaScript (ES2025+)**, структурирано в **7 тематични модула** с теоретични уроци, **49 практически задачи** с решения, и специализирани **сравнителни справочници между JavaScript и C# (.NET)** с анализ на капани, гранични случаи и поправки.

---

## Съдържание на курса

### Тематични модули (Уроци 01 – 07)

| № | Модул | Теоретичен урок | Практически задачи (7 на модул) |
| :--- | :--- | :--- | :--- |
| **01** | **Променливи, Типове и Условия** | [00-lesson-variables-types-conditionals.md](./01-variables-types-conditionals/00-lesson-variables-types-conditionals.md) | [Виж README и 7 задачи](./01-variables-types-conditionals/README.md) |
| **02** | **Цикли и Итерации** | [00-lesson-loops-iteration.md](./02-loops-iteration/00-lesson-loops-iteration.md) | [Виж README и 7 задачи](./02-loops-iteration/README.md) |
| **03** | **Функции, Closures и `this`** | [00-lesson-functions-closures-this.md](./03-functions-closures-this/00-lesson-functions-closures-this.md) | [Виж README и 7 задачи](./03-functions-closures-this/README.md) |
| **04** | **Масиви и Функционални методи** | [00-lesson-arrays-functional-methods.md](./04-arrays-functional-methods/00-lesson-arrays-functional-methods.md) | [Виж README и 7 задачи](./04-arrays-functional-methods/README.md) |
| **05** | **Обекти, Прототипи и Класове** | [00-lesson-objects-prototypes-classes.md](./05-objects-prototypes-classes/00-lesson-objects-prototypes-classes.md) | [Виж README и 7 задачи](./05-objects-prototypes-classes/README.md) |
| **06** | **Колекции, Низове и RegExp** | [00-lesson-collections-strings-regexp.md](./06-collections-strings-regexp/00-lesson-collections-strings-regexp.md) | [Виж README и 7 задачи](./06-collections-strings-regexp/README.md) |
| **07** | **Event Loop, Async/Await и DOM** | [00-lesson-event-loop-async-dom.md](./07-event-loop-async-dom/00-lesson-event-loop-async-dom.md) | [Виж README и 7 задачи](./07-event-loop-async-dom/README.md) |

---

### Сравнителни справочници: JavaScript (ES2025+) срещу C# (.NET)

В папка [`js-vs-csharp/`](./js-vs-csharp/) са отделени детайлни сравнителни таблици между двата езика, включващи вградени методи, капани при преход от C# към JS, възникващи грешки и техните решения (`Fix`):

1. [**Общ преглед на всички 7 урока**](./js-vs-csharp/js-vs-csharp-comparison.md) — синтезирано сравнение по теми и основни капани.
2. [**Типове данни, Низове (`String`) и Регулярни изрази (`RegExp`)**](./js-vs-csharp/js-vs-csharp-types-strings-regexp.md) — примитиви, `NaN`, парсване, методи на низове и `RegExp` флагове/групи.
3. [**Колекции, Масиви (`Array` / LINQ), `Map` и `Set`**](./js-vs-csharp/js-vs-csharp-collections-arrays.md) — мутиращи/немутиращи методи, LINQ еквиваленти и ES2025 операции над множества.
4. [**Функции, Closures, `this`, Обекти и Класове**](./js-vs-csharp/js-vs-csharp-functions-objects-classes.md) — hoisting, динамичен `this`, прототипи, `#private` полета и копиране на обекти.
5. [**Event Loop, `Promise`, `async`/`await` и `DOM`**](./js-vs-csharp/js-vs-csharp-async-eventloop-dom.md) — Call Stack, Microtasks/Macrotasks, `Task.WhenAll` срещу `Promise.all`, `fetch` и DOM сигурност.

---

## Индекс на всички 49 задачи

<details>
<summary><strong>01. Променливи, Типове и Условия (7 задачи)</strong></summary>

1. [Ages](./01-variables-types-conditionals/01-ages.js)
2. [Division](./01-variables-types-conditionals/02-division.js)
3. [Vacation](./01-variables-types-conditionals/03-vacation.js)
4. [Leap Year](./01-variables-types-conditionals/04-leap-year.js)
5. [Sort Numbers](./01-variables-types-conditionals/05-sort-numbers.js)
6. [Gaming Store](./01-variables-types-conditionals/06-gaming-store.js)
7. [Rounding Precision](./01-variables-types-conditionals/07-rounding-precision.js)
</details>

<details>
<summary><strong>02. Цикли и Итерации (7 задачи)</strong></summary>

1. [Print and Sum](./02-loops-iteration/01-print-and-sum.js)
2. [Triangle of Numbers](./02-loops-iteration/02-triangle-of-numbers.js)
3. [Login](./02-loops-iteration/03-login.js)
4. [Strong Number](./02-loops-iteration/04-strong-number.js)
5. [Vending Machine](./02-loops-iteration/05-vending-machine.js)
6. [Spice Must Flow](./02-loops-iteration/06-spice-must-flow.js)
7. [Bitcoin Mining](./02-loops-iteration/07-bitcoin-mining.js)
</details>

<details>
<summary><strong>03. Функции, Closures и <code>this</code> (7 задачи)</strong></summary>

1. [Smallest of Three Numbers](./03-functions-closures-this/01-smallest-of-three-numbers.js)
2. [Add and Subtract](./03-functions-closures-this/02-add-and-subtract.js)
3. [Characters in Range](./03-functions-closures-this/03-characters-in-range.js)
4. [Password Validator](./03-functions-closures-this/04-password-validator.js)
5. [NxN Matrix](./03-functions-closures-this/05-nxn-matrix.js)
6. [Palindrome Integers](./03-functions-closures-this/06-palindrome-integers.js)
7. [Factorial Division](./03-functions-closures-this/07-factorial-division.js)
</details>

<details>
<summary><strong>04. Масиви и Функционални методи (7 задачи)</strong></summary>

1. [Merge Arrays](./04-arrays-functional-methods/01-merge-arrays.js)
2. [Array Rotation](./04-arrays-functional-methods/02-array-rotation.js)
3. [Max Sequence of Equal Elements](./04-arrays-functional-methods/03-max-sequence-of-equal-elements.js)
4. [Magic Sum](./04-arrays-functional-methods/04-magic-sum.js)
5. [Train](./04-arrays-functional-methods/05-train.js)
6. [House Party](./04-arrays-functional-methods/06-house-party.js)
7. [Bomb Numbers](./04-arrays-functional-methods/07-bomb-numbers.js)
</details>

<details>
<summary><strong>05. Обекти, Прототипи и Класове (7 задачи)</strong></summary>

1. [Employees](./05-objects-prototypes-classes/01-employees.js)
2. [Towns](./05-objects-prototypes-classes/02-towns.js)
3. [Store Provision](./05-objects-prototypes-classes/03-store-provision.js)
4. [Movies](./05-objects-prototypes-classes/04-movies.js)
5. [Inventory](./05-objects-prototypes-classes/05-inventory.js)
6. [Catalogue](./05-objects-prototypes-classes/06-catalogue.js)
7. [Class Vehicle](./05-objects-prototypes-classes/07-class-vehicle.js)
</details>

<details>
<summary><strong>06. Колекции, Низове и RegExp (7 задачи)</strong></summary>

1. [A Miner Task](./06-collections-strings-regexp/01-a-miner-task.js)
2. [Company Users](./06-collections-strings-regexp/02-company-users.js)
3. [Extract File](./06-collections-strings-regexp/03-extract-file.js)
4. [String Explosion](./06-collections-strings-regexp/04-string-explosion.js)
5. [SoftUni Bar Income](./06-collections-strings-regexp/05-softuni-bar-income.js)
6. [Winning Ticket](./06-collections-strings-regexp/06-winning-ticket.js)
7. [Rage Quit](./06-collections-strings-regexp/07-rage-quit.js)
</details>

<details>
<summary><strong>07. Event Loop, Async/Await и DOM (7 задачи)</strong></summary>

1. [Sequential vs Parallel Fetch](./07-event-loop-async-dom/01-sequential-vs-parallel-fetch.js)
2. [Retry with Timeout](./07-event-loop-async-dom/02-retry-with-timeout.js)
3. [Task Queue Simulator](./07-event-loop-async-dom/03-task-queue-simulator.js)
4. [Dynamic Shopping List](./07-event-loop-async-dom/04-dynamic-shopping-list.js)
5. [Live Search & Filter](./07-event-loop-async-dom/05-live-search-filter.js)
6. [Form Validation Engine](./07-event-loop-async-dom/06-form-validation-engine.js)
7. [Persistent State Manager](./07-event-loop-async-dom/07-persistent-state-manager.js)
</details>

---

## Изисквания и стартиране

* **Node.js 22+** за директно стартиране на конзолните и асинхронните задачи (с поддръжка на Top-Level `await` и ES2025 методи):
  ```bash
  node ./04-arrays-functional-methods/01-merge-arrays.js
  ```
* **Модерен браузър** (Chrome, Firefox, Edge, Safari) за DOM задачите `04` – `07` в модул `07-event-loop-async-dom/`.
