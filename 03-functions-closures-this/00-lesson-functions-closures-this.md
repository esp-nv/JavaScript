# Урок 03: Функции, Closures и `this` в JavaScript

> **Цел на урока:** Да усвоим функциите като „граждани от първи клас“ (First-Class Citizens) в JavaScript, разликите между Function Declaration, Function Expression и Arrow Functions, механизма на Closures (затваряния) и правилата за определяне на контекста `this`. В края на урока правим сравнение между **JavaScript** и **C#**.

---

## Част I: Как работят функциите в JavaScript (ES2025+)

### 1. Трите начина за дефиниране на функции

В JavaScript функциите са **обекти от първи клас** — могат да се присвояват на променливи, да се подават като аргументи и да се връщат като резултат от други функции.

1. **Function Declaration (Декларация на функция):**
   Подлежи на *Hoisting* — може да бъде извикана преди реда, на който е дефинирана.
   ```javascript
   console.log(add(2, 3)); // 5 (работи заради hoisting)

   function add(a, b) {
     return a + b;
   }
   ```

2. **Function Expression (Функционален израз):**
   Присвоява се на променлива (`const`). Не може да се извика преди инициализацията си.
   ```javascript
   const subtract = function (a, b) {
     return a - b;
   };
   ```

3. **Arrow Function (Стрелкова функция — ES6+):**
   Кратък синтаксис с неявен `return` при едноредов израз и **лексикален `this`**.
   ```javascript
   const multiply = (a, b) => a * b;
   const square = x => x * x;
   ```

---

### 2. Параметри по подразбиране, Rest параметри и Рекурсия

* **Default Parameters:** Ако аргументът е пропуснат или е `undefined`, приема стойността по подразбиране.
* **Rest Parameters (`...args`):** Събира произволен брой оставащи аргументи в истински масив.
* **Рекурсия:** Функция, която извиква сама себе си до достигане на базово условие (Base Case).

```javascript
// Параметри по подразбиране и Rest параметри
function formatGreeting(greeting = "Здравей", ...names) {
  return `${greeting}, ${names.join(" и ")}!`;
}
console.log(formatGreeting(undefined, "Иван", "Мария")); // "Здравей, Иван и Мария!"

// Рекурсивно изчисляване на факториел
function factorial(n) {
  if (n <= 1) return 1;      // Базово условие (спира рекурсията)
  return n * factorial(n - 1);
}
```

---

### 3. Higher-Order Functions и Closures (Затваряния)

* **Higher-Order Function (Функция от по-висок ред):** Функция, която приема друга функция като аргумент (callback) или връща нова функция.
* **Closure (Затваряне):** Способността на вътрешна функция да **запомня и достъпва променливите от обхвата (Lexical Scope) на външната функция**, дори след като външната функция вече е приключила изпълнението си.

```javascript
function createCounter(initialValue = 0) {
  let count = initialValue; // Частно (private) състояние в Closure

  return {
    increment: () => ++count,
    decrement: () => --count,
    getValue: () => count,
  };
}

const counter = createCounter(10);
console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.getValue());  // 12
// Директен достъп до `count` отвън е невъзможен!
```

---

### 4. Контекстът `this` (4-те правила на свързване)

За разлика от C#, където `this` винаги сочи към текущата инстанция на класа, в JavaScript стойността на `this` при обикновените функции се определя динамично от **начина, по който функцията е извикана**:

1. **Извикване като метод на обект (`obj.fn()`):** `this` сочи към обекта пред точката (`obj`).
2. **Свободно извикване (`fn()`):** В `'use strict'` режим (и в ES Modules) `this` е `undefined` (в нестриктен режим — глобалния обект `globalThis`).
3. **Изрично свързване (`call`, `apply`, `bind`):** Ние задаваме насила кой обект да бъде `this`.
4. **Arrow функции (`() => {}`):** Нямат собствен `this`! Те наследяват лексикално `this` от заобикалящия ги обхват.

```javascript
const user = {
  name: "Алекс",
  greetRegular() {
    console.log(`Здравей, ${this.name}`);
  },
  greetArrow: () => {
    // Взима `this` от външния обхват (не от `user`!)
    console.log(`Здравей, ${this?.name}`);
  },
};

user.greetRegular(); // "Здравей, Алекс"
user.greetArrow();   // "Здравей, undefined"

// Клониране с bind за запазване на контекста:
const detachedGreet = user.greetRegular.bind(user);
detachedGreet();     // "Здравей, Алекс"
```

---

## Част II: Сравнение между JavaScript и C#

| Характеристика | JavaScript (ES2025+) | C# (.NET) |
| :--- | :--- | :--- |
| **Дефиниране на функции / методи** | Свободни функции на топ ниво или методи в обекти/класове | Методите съществуват само вътре в `class`, `struct` или `interface` (или Local Functions) |
| **Брой подадени аргументи** | Може да подадете повече или по-малко аргументи от дефинираните (липсващите са `undefined`) | Строга проверка при компилация за точния брой и тип на аргументите |
| **Overloading (Претоварване)** | **Не съществува** (втора функция със същото име презаписва първата) | Пълна поддръжка на Method Overloading по брой и тип параметри |
| **Arrow / Lambda синтаксис** | `(x, y) => x + y` | `(x, y) => x + y` (Lambda изрази и делегати `Func<T>`, `Action<T>`) |
| **Closures (Затваряния)** | Вградени във всяка функция; затварят се върху референцията на променливата | Поддържат се при анонимни методи и Lambda изрази |
| **Поведение на `this`** | Динамично според начина на извикване (освен при Arrow функции) | Винаги фиксирано към текущата инстанция на класа/структурата |
| **Произволен брой параметри** | Rest параметър: `function sum(...nums)` | Ключова дума `params`: `int Sum(params int[] nums)` |

### Паралелен пример: C# срещу JavaScript

**C# код (Композиция и локални функции):**
```csharp
static void Solve(int a, int b, int c)
{
    int Sum(int x, int y) => x + y;
    int Subtract(int sumResult, int z) => sumResult - z;

    int result = Subtract(Sum(a, b), c);
    Console.WriteLine(result);
}
```

**Еквивалентен JavaScript код:**
```javascript
function solve(a, b, c) {
  const sum = (x, y) => x + y;
  const subtract = (sumResult, z) => sumResult - z;

  const result = subtract(sum(a, b), c);
  console.log(result);
}
```

## Част III: Капани, гранични случаи, грешки и как да ги оправим

### Капан 1: Презаписване на функции (Липса на Method Overloading в JS)
* **Проблемът:** В C# можете да дефинирате две функции с едно и също име и различни параметри (`Print(int x)` и `Print(string s)`). В JavaScript втората декларация **тихо презаписва първата**.
* **Къде възниква грешката:**
  ```javascript
  function greet(name) { return `Hi, ${name}`; }
  function greet(name, age) { return `Hi, ${name} (${age})`; }

  console.log(greet("Ivan")); // "Hi, Ivan (undefined)" — първата функция е изчезнала!
  ```
* **Как да го оправим:** Използвайте параметри по подразбиране, Rest параметри (`...args`) или проверка на типовете вътре в една функция:
  ```javascript
  function greet(name, age = null) {
    return age !== null ? `Hi, ${name} (${age})` : `Hi, ${name}`;
  }
  ```

---

### Капан 2: Връщане на обект директно от Arrow функция (`() => { ... }`)
* **Проблемът:** В JS фигурните скоби `{ ... }` след `=>` се интерпретират като **тяло на функцията**, а не като обектен литерал. Така функцията връща `undefined` вместо обект.
* **Къде възниква грешката:**
  ```javascript
  const makeUser = (name) => { name: name };
  console.log(makeUser("Ana")); // undefined!
  ```
* **Как да го оправим:** Обвийте обектния литерал в кръгли скоби **`({ ... })`**:
  ```javascript
  const makeUser = (name) => ({ name });
  console.log(makeUser("Ana")); // { name: "Ana" }
  ```

---

### Капан 3: Рекурсия без достижимо базово условие (`RangeError: Maximum call stack size exceeded`)
* **Проблемът:** В задачи като *Factorial Division*, ако подадете отрицателно число или пропуснете `n <= 1`, функцията се извиква до безкрай и препълва стека (еквивалент на `StackOverflowException` в C#).
* **Как да го оправим:** Винаги поставяйте защитен Guard Clause в началото на рекурсивната функция:
  ```javascript
  function factorial(n) {
    if (n < 0) throw new Error("Отрицателните числа нямат факториел.");
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  }
  ```

---

### Капан 4: Използване на Arrow функция като метод на обект, който достъпва `this`
* **Проблемът:** Arrow функциите нямат собствен `this` — те взимат `this` от външния модул/глобален обхват.
* **Как да го оправим:** Дефинирайте методите в обекти с кратък синтаксис `methodName() { ... }`, а не като `methodName: () => { ... }`.
