# JavaScript Основи – Урок 05: Обекти, Прототипи и Класове (Objects, Prototypes & Classes)

Документация, теоретичен урок със сравнение между **JavaScript (ES2025+)** и **C#**, анализ на капани, гранични случаи и поправки, и решения към 7 комплексни практически задачи, обхващащи обектни литерали, динамични свойства, `Object.keys`/`values`/`entries`, деструктуриране, прототипно наследяване, ES6+ класове (`class`, `constructor`, `#private` полета, `getters`/`setters`, `static` методи) и сортиране на колекции от обекти.

---

## Съдържание

### Теория, сравнение и дебъгване
* [Урок 05: Обекти, Прототипи и Класове в JavaScript (JS + сравнение с C# + капани и грешки)](./00-lesson-objects-prototypes-classes.md)

### Практически задачи (1 – 7)
1. [Служители (Employees)](#1-служители-employees)
2. [Градове (Towns)](#2-градове-towns)
3. [Складова наличност (Store Provision)](#3-складова-наличност-store-provision)
4. [Филми (Movies)](#4-филми-movies)
5. [Инвентар на герои (Inventory)](#5-инвентар-на-герои-inventory)
6. [Каталог (Catalogue)](#6-каталог-catalogue)
7. [Клас Превозно средство (Class Vehicle)](#7-клас-превозно-средство-class-vehicle)

---

## Задачи за упражнение

### 1. Служители (Employees)
* **Условие:** Напишете функция `solve(names)`, която приема масив от имена на служители. За всеки служител трябва да създадете обект със свойства `name` и `personalNum`, където личният номер е равен на дължината на името (брой символи). Отпечатайте информацията за всеки служител във формат: `"Name: {employeeName} -- Personal Number: {personalNum}"`.
* **Вход:** Масив от низове (имена на служители).
* **Изход:** За всеки служител съответният форматиран ред.
* **Примерен вход и изход:**

| Вход | Изход |
| :--- | :--- |
| `["Silas Butler", "Adnaan Buckley", "Juan Peterson", "Brendan Villarreal"]` | `Name: Silas Butler -- Personal Number: 12`<br>`Name: Adnaan Buckley -- Personal Number: 14`<br>`Name: Juan Peterson -- Personal Number: 13`<br>`Name: Brendan Villarreal -- Personal Number: 18` |

* **Решение:** [Виж кода](./01-employees.js)

---

### 2. Градове (Towns)
* **Условие:** Напишете функция `solve(rows)`, която получава масив от низове, представляващи таблични редове във формат `"{town} | {latitude} | {longitude}"`. Парснете всеки ред до обект със свойства `town`, `latitude` и `longitude`, като географските координати трябва да бъдат форматирани до втория знак след десетичната запетая (като низове) и отпечатайте всеки обект на конзолата.
* **Вход:** Масив от низове.
* **Изход:** За всеки ред — обектът с форматираните данни.
* **Примерен вход и изход:**

| Вход | Изход |
| :--- | :--- |
| `["Sofia \| 42.696552 \| 23.32601", "Beijing \| 39.913818 \| 116.363625"]` | `{ town: 'Sofia', latitude: '42.70', longitude: '23.33' }`<br>`{ town: 'Beijing', latitude: '39.91', longitude: '116.36' }` |

* **Решение:** [Виж кода](./02-towns.js)

---

### 3. Складова наличност (Store Provision)
* **Условие:** Напишете функция `solve(currentStock, delivery)`, която приема два масива от низове. Във всеки масив на **четен индекс** стои име на продукт, а на **нечетен индекс** — неговото количество. Обновете текущата наличност с доставените стоки (ако продуктът вече съществува, увеличете количеството му; ако не съществува, добавете го) и отпечатайте всички продукти във формат `"{product} -> {quantity}"`.
* **Вход:** Два масива от низове (`currentStock` и `delivery`).
* **Изход:** Всеки продукт и общото му количество на нов ред.
* **Примерен вход и изход:**

| Вход | Изход |
| :--- | :--- |
| `["Chips", "5", "CocaCola", "9", "Bananas", "14", "Pasta", "4", "Beer", "2"],`<br>`["Flour", "44", "Oil", "12", "Pasta", "7", "Tomatoes", "70", "Bananas", "30"]` | `Chips -> 5`<br>`CocaCola -> 9`<br>`Bananas -> 44`<br>`Pasta -> 11`<br>`Beer -> 2`<br>`Flour -> 44`<br>`Oil -> 12`<br>`Tomatoes -> 70` |

* **Решение:** [Виж кода](./03-store-provision.js)

---

### 4. Филми (Movies)
* **Условие:** Напишете функция `solve(commands)`, която съхранява информация за филми (`name`, `director`, `date`) чрез масив от команди:
  * `"addMovie {movieName}"` — добавя филма в списъка.
  * `"{movieName} directedBy {director}"` — ако филмът съществува в списъка, добавя режисьора му.
  * `"{movieName} onDate {date}"` — ако филмът съществува в списъка, добавя датата му.
  * Накрая отпечатайте в **JSON формат** (`JSON.stringify`) само тези филми, които имат попълнени и трите свойства (`name`, `director` и `date`).
* **Вход:** Масив от низове с команди.
* **Изход:** За всеки завършен филм — неговото JSON представяне на нов ред.
* **Примерен вход и изход:**

| Вход | Изход |
| :--- | :--- |
| `["addMovie Fast and Furious", "addMovie Godfather", "Inception directedBy Christopher Nolan", "Godfather directedBy Francis Ford Coppola", "Godfather onDate 29.07.2018", "Fast and Furious onDate 30.07.2018", "Batman onDate 01.08.2018", "Fast and Furious directedBy Rob Cohen"]` | `{"name":"Fast and Furious","date":"30.07.2018","director":"Rob Cohen"}`<br>`{"name":"Godfather","director":"Francis Ford Coppola","date":"29.07.2018"}` |

* **Решение:** [Виж кода](./04-movies.js)

---

### 5. Инвентар на герои (Inventory)
* **Условие:** Напишете функция `solve(input)`, която създава регистър на герои от масив с низове във формат `"{HeroName} / {heroLevel} / {item1}, {item2}, ..."`. Съхранете всеки герой като обект, сортирайте героите по **ниво (`level`) във възходящ ред** и ги отпечатайте в посочения формат.
* **Вход:** Масив от низове.
* **Изход:** Информацията за всеки сортиран герой.
* **Примерен вход и изход:**

| Вход | Изход |
| :--- | :--- |
| `["Isacc / 25 / Apple, GravityGun", "Derek / 12 / BarrelVest, DestructionSword", "Hes / 1 / Desolator, Sentinel, Antara"]` | `Hero: Hes`<br>`level => 1`<br>`items => Desolator, Sentinel, Antara`<br>`Hero: Derek`<br>`level => 12`<br>`items => BarrelVest, DestructionSword`<br>`Hero: Isacc`<br>`level => 25`<br>`items => Apple, GravityGun` |

* **Решение:** [Виж кода](./05-inventory.js)

---

### 6. Каталог (Catalogue)
* **Условие:** Напишете функция `solve(input)`, която приема масив от низове във формат `"{productName} : {productPrice}"`. Съхранете продуктите, сортирайте ги **по азбучен ред (без значение от главни/малки букви)** и ги отпечатайте групирани по начална буква (главна буква на нов ред, последвана от продуктите с отстъп от два интервала: `"  {productName}: {productPrice}"`).
* **Вход:** Масив от низове.
* **Изход:** Групираният и сортиран каталог.
* **Примерен вход и изход:**

| Вход | Изход |
| :--- | :--- |
| `["Appricot : 20.4", "Fridge : 1500", "TV : 1499", "Deodorant : 10", "Boiler : 300", "Apple : 1.25", "Anti-Bug Spray : 15", "T-Shirt : 10"]` | `A`<br>`  Anti-Bug Spray: 15`<br>`  Apple: 1.25`<br>`  Appricot: 20.4`<br>`B`<br>`  Boiler: 300`<br>`D`<br>`  Deodorant: 10`<br>`F`<br>`  Fridge: 1500`<br>`T`<br>`  T-Shirt: 10`<br>`  TV: 1499` |

* **Решение:** [Виж кода](./06-catalogue.js)

---

### 7. Клас Превозно средство (Class Vehicle)
* **Условие:** Дефинирайте клас `Vehicle`, който има следните свойства и методи:
  * `type` — низ
  * `model` — низ
  * `parts` — обект с ключове `engine` (число) и `power` (число), към който автоматично се добавя и изчислено свойство `quality` (`engine * power`)
  * `fuel` — число
  * Метод `drive(fuelLoss)`, който намалява наличното гориво `fuel` с подадената стойност `fuelLoss`.
* **Вход:** Конструктор `new Vehicle(type, model, parts, fuel)` и извикване на `vehicle.drive(loss)`.
* **Изход:** Проверете коректността на свойствата `fuel` и `parts.quality`.
* **Примерен вход и изход:**

| Примерен код | Очакван изход |
| :--- | :--- |
| `let parts = { engine: 6, power: 100 };`<br>`let vehicle = new Vehicle('a', 'b', parts, 200);`<br>`vehicle.drive(100);`<br>`console.log(vehicle.fuel);`<br>`console.log(vehicle.parts.quality);` | `100`<br>`600` |

* **Решение:** [Виж кода](./07-class-vehicle.js)
