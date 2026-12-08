# Урок 05: Обекти, Прототипи и Класове в JavaScript

> **Цел на урока:** Да овладеем работата с обекти в JavaScript като референтни структури от двойки ключ–стойност, прототипното наследяване (Prototypal Inheritance), модерния синтаксис за класове (`class`, `#private` полета, `get`/`set`, `static`, `extends`) и JSON сериализацията. В края на урока сравняваме JS обектния модел с **C#** и разглеждаме критични капани, гранични случаи и поправки.

---

## Част I: Как работят обектите, прототипите и класовете в JavaScript (ES2025+)

### 1. Обектни литерали, динамични свойства и деструктуриране

В JavaScript обектите са динамични колекции от свойства (`key: value`). Можем да добавяме, променяме и изтриваме свойства по всяко време:

```javascript
const keyName = "role";

const user = {
  name: "Елена",
  age: 28,
  [keyName]: "Developer", // Computed Property Name
  greet() {               // Shorthand Method
    return `Здравей, аз съм ${this.name}`;
  },
};

// Деструктуриране с преименуване и стойност по подразбиране
const { name: userName, country = "Bulgaria" } = user;
console.log(userName, country); // "Елена" "Bulgaria"

// Проверка и изтриване на свойство
console.log("role" in user); // true
delete user.age;
```

#### Обхождане и трансформация на обекти:
* `Object.keys(obj)` → връща масив от собствените ключове на обекта.
* `Object.values(obj)` → връща масив от стойностите.
* `Object.entries(obj)` → връща масив от двойки `[key, value]`.
* `Object.fromEntries(entries)` → сглобява нов обект от масив с двойки `[key, value]`.

---

### 2. Прототипи и Прототипна верига (Prototype Chain)

JavaScript е език с **прототипно наследяване**. Всеки обект има вътрешна скрита връзка `[[Prototype]]` (достъпна чрез `Object.getPrototypeOf(obj)`), която сочи към друг обект-прототип. Когато потърсим свойство или метод в даден обект и то липсва там, JS двигателят автоматично го търси нагоре по прототипната верига до `Object.prototype` и накрая `null`.

```javascript
const baseConfig = {
  theme: "dark",
  log() {
    console.log(`Текуща тема: ${this.theme}`);
  },
};

// Създаване на нов обект, който наследява директно от baseConfig
const appConfig = Object.create(baseConfig);
appConfig.version = "2.0";

appConfig.log(); // "Текуща тема: dark" (намерено по прототипната верига)
```

---

### 3. Модерни класове (ES6+ / ES2025+)

Ключовата дума `class` в JavaScript е елегантен синтаксис върху прототипния модел, който осигурява ясна структура за конструктори, капсулация и наследяване:

```javascript
class BankAccount {
  // Истинско частно (private) поле — недостъпно извън класа (#)
  #balance = 0;

  static bankName = "JS National Bank";

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.#balance = initialBalance;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Сумата трябва да е положителна.");
    this.#balance += amount;
  }
}

class SavingsAccount extends BankAccount {
  constructor(owner, initialBalance, interestRate) {
    super(owner, initialBalance); // Задължително преди достъп до `this`!
    this.interestRate = interestRate;
  }
}
```

---

## Част II: Сравнение между JavaScript и C#

| Характеристика | JavaScript (ES2025+) | C# (.NET) |
| :--- | :--- | :--- |
| **Обектен модел** | Прототипен (Prototype-based); обекти могат да се създават и без клас (`{}`) | Класово-базиран (Class-based); всеки обект е инстанция на `class` или `struct` |
| **Добавяне на свойства след създаване** | Позволено по всяко време (`obj.newProp = 123`) | Забранено за стандартни класове (изисква `ExpandoObject` или `Dictionary`) |
| **Модификатори за достъп** | Само `public` (по подразбиране) и `#private` (с префикс `#`) | `public`, `private`, `protected`, `internal`, `protected internal` |
| **Конструктор в наследник** | Изисква извикване на `super(...)` вътре в тялото преди `this` | Използва `: base(...)` в сигнатурата на конструктора |
| **Множествено наследяване / Интерфейси** | Няма `interface` в чист JS (само в TypeScript); единично наследяване с `extends` | Няма множествено наследяване на класове, но поддържа множество `interface`-и |
| **JSON Сериализация** | Вграден глобален обект: `JSON.stringify(obj)` и `JSON.parse(str)` | `System.Text.Json.JsonSerializer.Serialize(obj)` / `Deserialize<T>(str)` |
| **Копиране на обекти** | `{ ...obj }` (плитко) или `structuredClone(obj)` (дълбоко) | Записи `record` с `with { ... }`, `MemberwiseClone()` или сериализация |

### Паралелен пример: C# срещу JavaScript

**C# код:**
```csharp
public class Vehicle
{
    public string Type { get; set; }
    public string Model { get; set; }
    public int Fuel { get; set; }

    public Vehicle(string type, string model, int fuel)
    {
        Type = type;
        Model = model;
        Fuel = fuel;
    }

    public void Drive(int fuelLoss) => Fuel -= fuelLoss;
}
```

**Еквивалентен JavaScript код:**
```javascript
class Vehicle {
  constructor(type, model, fuel) {
    this.type = type;
    this.model = model;
    this.fuel = fuel;
  }

  drive(fuelLoss) {
    this.fuel -= fuelLoss;
  }
}
```

---

## Част III: Капани, гранични случаи, грешки и как да ги оправим

### Капан 1: Предаване на метод на клас като callback (Загуба на `this`)
* **Проблемът:** В C# делегат от инстанционен метод (`vehicle.Drive`) автоматично пази референцията към обекта `vehicle`. В JavaScript, когато подадете метод като callback (напр. в `setTimeout` или `.forEach`), той се отделя от обекта и **`this` става `undefined`**.
* **Къде възниква грешката:**
  ```javascript
  const car = new Vehicle("car", "BMW", 100);
  const driveFn = car.drive;
  driveFn(20); // TypeError: Cannot read properties of undefined (reading 'fuel')
  ```
* **Как да го оправим:** Използвайте Arrow функция в класа или обвийте извикването в стрелкова функция / `.bind()`:
  ```javascript
  // Вариант 1: Обвиване при подаване
  setTimeout(() => car.drive(20), 1000);

  // Вариант 2: Изрично свързване с bind
  const boundDrive = car.drive.bind(car);
  boundDrive(20); // Работи коректно!
  ```

---

### Капан 2: Плитко копиране (`{ ...obj }`) при вложени обекти (Мутиране на оригинала)
* **Проблемът:** Spread операторът `{ ...obj }` и `Object.assign({}, obj)` копират само първото ниво на обекта. Вложените обекти и масиви остават **споделени по референция**.
* **Къде възниква грешката:**
  ```javascript
  const original = { model: "Audi", parts: { engine: 6, power: 100 } };
  const clone = { ...original };
  clone.parts.power = 250;

  console.log(original.parts.power); // 250! (Оригиналът е повреден без да искаме)
  ```
* **Как да го оправим:** Използвайте вградената модерна функция **`structuredClone()`** за истинско дълбоко копиране (Deep Copy):
  ```javascript
  const safeClone = structuredClone(original);
  safeClone.parts.power = 250;
  console.log(original.parts.power); // 100 (Оригиналът е защитен)
  ```

---

### Капан 3: Проверка за наличие на свойство при стойност `0`, `false` или `""`
* **Проблемът:** В задачи като *Store Provision* C# разработчиците са свикнали с `dict.ContainsKey(key)`. В JS често се пише `if (store[product])`, което се проваля, когато количеството на продукта е `0` (защото `0` е *falsy*!).
* **Къде възниква грешката:**
  ```javascript
  const store = { Bread: 0 };
  if (store["Bread"]) {
    // Никога не влиза тук, въпреки че ключът съществува!
  }
  ```
* **Как да го оправим:** Използвайте **`Object.hasOwn(obj, key)`** (ES2022+) или `key in obj`:
  ```javascript
  if (Object.hasOwn(store, "Bread")) {
    store["Bread"] += 5; // Работи безопасно дори при стойност 0
  }
  ```

---

### Капан 4: Класовете в JS НЕ се Hoist-ват и достъп до `this` преди `super()`
* **Проблемът:** За разлика от декларациите на функции (`function Foo() {}`), класовете (`class Foo {}`) се намират в *Temporal Dead Zone (TDZ)* до реда на дефиницията си. Освен това в наследяващ клас опитът да използвате `this` преди `super()` хвърля грешка по време на изпълнение.
* **Къде възниква грешката:**
  ```javascript
  const v = new Car(); // ReferenceError: Cannot access 'Car' before initialization
  class Car {}
  ```
* **Как да го оправим:** Винаги дефинирайте класовете преди тяхното инстанциране и поставяйте `super(...)` на **първия ред** в конструктора на наследника.

---

### Капан 5: Сортиране на низове без `localeCompare` при главни и малки букви
* **Проблемът:** Стандартното сравнение `a.name > b.name ? 1 : -1` сравнява ASCII кодовете (`"Z"` идва преди `"a"`), което чупи азбучното сортиране в задачи като *Catalogue*.
* **Как да го оправим:** Винаги използвайте **`localeCompare`**:
  ```javascript
  products.sort((a, b) => a.name.localeCompare(b.name));
  ```
