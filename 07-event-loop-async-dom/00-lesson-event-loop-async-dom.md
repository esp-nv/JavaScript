# Урок 07: Event Loop, Асинхронно програмиране и DOM в JavaScript

> **Цел на урока:** Да разберем как еднонишковият JavaScript обработва асинхронни операции чрез Event Loop, Microtasks и Macrotasks, как да пишем чист асинхронен код с `Promise` и `async`/`await`, и как да манипулираме ефективно браузърния DOM. В края на урока сравняваме модела с **C# (`Task`, `async`/`await`)** и разглеждаме критични капани, гранични случаи и решения.

---

## Част I: Как работят Event Loop, Async/Await и DOM в JavaScript (ES2025+)

### 1. Еднонишков модел и Event Loop

JavaScript изпълнява кода си в **една основна нишка (Single-Threaded)** с един стек за извиквания (**Call Stack**). Въпреки това той не блокира при мрежови заявки или таймери, защото браузърът / Node.js предоставя външни API-та (Web APIs / libuv), а координацията се извършва от **Event Loop**:

1. **Call Stack:** Изпълнява целия синхронен код ред по ред до пълното изпразване на стека.
2. **Microtask Queue (Опашка с висок приоритет):** Съдържа callback-ите от `Promise.then / catch / finally`, `await` и `queueMicrotask()`. Изпразва се **докрай** веднага след всяка синхронна задача, преди да се мине към макрозадачи или рендиране на екрана!
3. **Macrotask Queue (Task Queue):** Съдържа `setTimeout`, `setInterval`, DOM събития (`click`, `input`), I/O операции. Изпълнява се по **една** макрозадача на цикъл, след което отново се проверява Microtask Queue.

```javascript
console.log("1. Sync");

setTimeout(() => console.log("4. Macrotask (setTimeout)"), 0);

Promise.resolve().then(() => console.log("3. Microtask (Promise)"));

console.log("2. Sync");
// Изход: 1. Sync -> 2. Sync -> 3. Microtask (Promise) -> 4. Macrotask (setTimeout)
```

---

### 2. `Promise`, `async / await` и комбинатори

Един `Promise` представлява бъдеща стойност и има 3 състояния: `pending` (в очакване), `fulfilled` (успешно завършен) и `rejected` (отхвърлен с грешка).

* **`async` функция** винаги връща `Promise`.
* **`await`** спира изпълнението *само на текущата `async` функция* (без да блокира основната нишка), докато `Promise`-ът се разреши.
* **Комбинатори за паралелизъм:**
  * `Promise.all([p1, p2])` — чака **всички** да успеят; ако един се провали, отхвърля веднага (*fail-fast*).
  * `Promise.allSettled([p1, p2])` — чака **всички** да приключат и връща масив от `{ status: 'fulfilled' | 'rejected', value | reason }`.
  * `Promise.race([p1, p2])` — връща резултата (или грешката) на **най-бързия** `Promise` (идеално за таймаути).

```javascript
async function fetchDashboardData() {
  try {
    // Паралелно изпълнение (много по-бързо от два последователни await-а!)
    const [usersRes, postsRes] = await Promise.all([
      fetch("https://example.com"),
      fetch("https://example.com"),
    ]);

    if (!usersRes.ok || !postsRes.ok) {
      throw new Error("HTTP грешка при зареждане на данните");
    }

    const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()]);
    return { users, posts };
  } catch (error) {
    console.error("Неуспешно зареждане:", error.message);
    return null;
  }
}
```

---

### 3. Браузърен DOM и Event Delegation

**DOM (Document Object Model)** е дървовидното представяне на HTML документа в паметта.

* **Селектори:** `document.querySelector(cssSelector)` (връща първия елемент или `null`) и `document.querySelectorAll(cssSelector)` (връща статичен `NodeList`).
* **Безопасно добавяне на текст:** Използвайте `element.textContent = userText`, а **не** `innerHTML` при потребителски вход (предпазва от XSS атаки).
* **Event Delegation (Делегиране на събития):** Вместо да закачате 1000 слушателя на 1000 `<li>` елемента, закачате **един** слушател на родителския `<ul>` и проверявате `event.target` (благодарение на *Event Bubbling*):

```javascript
const list = document.querySelector("#shopping-list");

list.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest(".delete-btn");
  if (!deleteBtn) return;

  const listItem = deleteBtn.closest("li");
  listItem?.remove();
});
```

---

## Част II: Сравнение между JavaScript и C#

| Характеристика | JavaScript (ES2025+) | C# (.NET) |
| :--- | :--- | :--- |
| **Модел на многонишковост** | Еднонишков Event Loop (неблокиращ I/O; Web Workers за паралелни нишки) | Многонишков Thread Pool (TPL — Task Parallel Library) |
| **Тип за асинхронна операция** | `Promise` (`Promise<T>` в TypeScript) | `Task` и `Task<TResult>` (или `ValueTask<T>`) |
| **Стартиране на задача** | Еager: `new Promise(...)` започва изпълнението **веднага при създаване** | Hot tasks: `Task.Run(...)` / async методите започват веднага до първия `await` |
| **Изчакване на множество задачи** | `await Promise.all([t1, t2])` | `await Task.WhenAll(t1, t2)` |
| **Първа завършила задача** | `await Promise.race([t1, t2])` | `await Task.WhenAny(t1, t2)` |
| **Отмяна на заявка / Timeout** | `AbortController` + `AbortSignal.timeout(ms)` | `CancellationTokenSource` + `CancellationToken` |
| **Обработка на грешки при `async`** | `try { await fn(); } catch (err) { ... }` | `try { await FnAsync(); } catch (Exception ex) { ... }` |
| **HTTP клиент** | Вграден глобален `fetch(url, options)` | `HttpClient` (`GetAsync`, `PostAsJsonAsync`) |

### Паралелен пример: C# срещу JavaScript

**C# код:**
```csharp
public async Task<string[]> LoadAllUsersAsync(int[] ids)
{
    IEnumerable<Task<string>> tasks = ids.Select(id => FetchUserAsync(id));
    string[] results = await Task.WhenAll(tasks);
    return results;
}
```

**Еквивалентен JavaScript код:**
```javascript
async function loadAllUsers(ids) {
  const tasks = ids.map((id) => fetchUser(id));
  const results = await Promise.all(tasks);
  return results;
}
```

---

## Част III: Капани, гранични случаи, грешки и как да ги оправим

### Капан 1: Използване на `await` вътре в `.forEach()` (Цикълът НЕ изчаква!)
* **Проблемът:** В C# `foreach (var id in ids) { await FetchAsync(id); }` изчаква всяка итерация. В JavaScript методът `Array.prototype.forEach` е синхронен и **не изчаква `async` callback-ите** — той ги изстрелва наведнъж и приключва веднага, преди заявките да са завършили!
* **Къде възниква грешката:**
  ```javascript
  const results = [];
  [1, 2, 3].forEach(async (id) => {
    const user = await fetchUser(id);
    results.push(user);
  });
  console.log(results); // [] (Празен масив! Изпълнява се преди заявките да приключат)
  ```
* **Как да го оправим:** Използвайте **`for (const id of ids)`** за последователно изчакване или **`await Promise.all(ids.map(...))`** за паралелно изчакване:
  ```javascript
  const results = await Promise.all([1, 2, 3].map((id) => fetchUser(id)));
  ```

---

### Капан 2: `fetch()` НЕ хвърля грешка при HTTP 404 или 500!
* **Проблемът:** В C# `httpClient.GetStringAsync(url)` автоматично хвърля `HttpRequestException` при статус 404 или 500. В JavaScript `fetch()` отхвърля `Promise`-а **само при мрежов срив** (липса на интернет / DNS грешка), но при HTTP 404/500 влиза в успешния блок с `response.ok === false`!
* **Къде възниква грешката:**
  ```javascript
  try {
    const res = await fetch("/api/missing-item"); // Връща 404, но НЕ влиза в catch!
    const data = await res.json(); // Гърми чак тук със SyntaxError при парсване на HTML 404 страница!
  } catch (err) { ... }
  ```
* **Как да го оправим:** Винаги проверявайте изрично **`if (!res.ok)`** преди да четете тялото на отговора:
  ```javascript
  const res = await fetch("/api/missing-item");
  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }
  const data = await res.json();
  ```

---

### Капан 3: Забравен `await` при връщане или сравнение на `Promise`
* **Проблемът:** Тъй като `Promise` е обект, в булев контекст `if (asyncCheck())` винаги е `true` (*Truthy*), дори ако функцията ще върне `false`!
* **Къде възниква грешката:**
  ```javascript
  async function isUserAdmin() { return false; }

  if (isUserAdmin()) { // Винаги влиза тук, защото Promise обектът е truthy!
    grantAccess();
  }
  ```
* **Как да го оправим:** Винаги поставяйте `await` пред извикването на асинхронна функция: `if (await isUserAdmin())`.

---

### Капан 4: XSS уязвимост при използване на `innerHTML` с потребителски вход
* **Проблемът:** Вмъкването на потребителски текст чрез `li.innerHTML = userInput` позволява изпълнение на злонамерен `<script>` или `<img onerror="...">` код.
* **Как да го оправим:** Винаги използвайте **`element.textContent = userInput`** за текстово съдържание.

---

### Капан 5: Скриптът се зарежда преди DOM елементите (`Cannot read properties of null`)
* **Проблемът:** Ако `<script src="app.js"></script>` е поставен в `<head>` без атрибут `defer`, `document.querySelector("#btn")` връща `null`, защото HTML тялото още не е парснато.
* **Как да го оправим:** Добавяйте **`defer`** (`<script src="app.js" defer></script>`) или `type="module"` (който е `defer` по подразбиране).
