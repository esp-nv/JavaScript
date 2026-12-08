# Сравнителна таблица: Event Loop, `Promise`, `async/await` и DOM — JavaScript (ES2025+) срещу C# (.NET)

> Детайлен справочник за архитектурата на изпълнение, асинхронното програмиране, мрежовите заявки и работата с потребителския интерфейс (DOM) между **JavaScript (ES2025+)** и **C# (.NET 8/9)**, включващ критични капани, възникващи грешки и техните решения.

---

## 1. Архитектура на изпълнение и Event Loop (Модел на многонишковост)

| Концепция | JavaScript (ES2025+) | C# (.NET) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **Основен модел** | **Еднонишков (Single-Threaded)** с неблокиращ Event Loop (Web APIs / libuv) | **Многонишков (Multi-Threaded)** чрез Thread Pool и Task Parallel Library (TPL) | **Капан:** Тежък синхронен цикъл (напр. 2 млрд. итерации) в JS замразява целия UI / сървър.<br>**Fix:** Изнесете тежките CPU изчисления в `Web Worker` (браузър) или `worker_threads` (Node.js). |
| **Опашки за изпълнение** | **Call Stack** $\rightarrow$ **Microtasks** (`Promise`, `queueMicrotask`) $\rightarrow$ **Macrotasks** (`setTimeout`, DOM events) | **ThreadPool Queue** и `SynchronizationContext` (за UI нишка в WPF/WinForms/MAUI) | **Капан:** Очакване `setTimeout(fn, 0)` да се изпълни преди `Promise.resolve().then(...)`.<br>**Fix:** Микрозадачите винаги изпразват опашката си преди следващата макрозадача. |
| **Блокиране на нишката** | **Няма** `Thread.Sleep()` в основната нишка; ползва се `await new Promise(r => setTimeout(r, ms))` | `Thread.Sleep(ms)` (блокиращо) или `await Task.Delay(ms)` (неблокиращо) | **Капан:** Опит за писане на `while (Date.now() < end) {}` за пауза.<br>**Fix:** Използвайте `await scheduler.wait(ms)` или `await new Promise(r => setTimeout(r, ms))`. |
| **Планиране на микрозадача** | `queueMicrotask(() => { ... })` или `Promise.resolve().then(...)` | `Task.Yield()` (връща управлението към текущия контекст/опашка) | **Капан:** Безкрайно рекурсивно викане на `queueMicrotask()` блокира рендирането и макрозадачите.<br>**Fix:** Използвайте `setTimeout(..., 0)` или `requestAnimationFrame()`, ако трябва UI да се обнови. |

---

## 2. `Promise` и `async / await` (Методи и комбинатори)

| Операция / Метод | JavaScript (ES2025+) | C# (.NET) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **Базов асинхронен тип** | `Promise` (`pending`, `fulfilled`, `rejected`) | `Task` и `Task<TResult>` (или `ValueTask<T>`) | **Капан:** `if (asyncFn())` влиза винаги в `if`, защото `Promise` обектът е *truthy*.<br>**Fix:** Винаги слагайте `await`: `if (await asyncFn())`. |
| **Създаване на завършена задача** | `Promise.resolve(value)` / `Promise.reject(err)` | `Task.FromResult(value)` / `Task.FromException(err)` / `Task.CompletedTask` | **Капан:** `Promise.reject("грешка")` (низ вместо `Error` обект) губи Stack Trace.<br>**Fix:** Винаги подавайте инстанция на грешка: `Promise.reject(new Error("..."))`. |
| **Създаване с външни `resolve`/`reject`** | `const { promise, resolve, reject } = Promise.withResolvers()` (ES2024+) | `var tcs = new TaskCompletionSource<T>()` (`tcs.Task`, `SetResult`, `SetException`) | **Капан:** Ръчно писане на `let res; const p = new Promise(r => res = r)` (многословен шаблон).<br>**Fix:** Използвайте вградения `Promise.withResolvers()`. |
| **Изчакване на всички (Fail-Fast)** | `await Promise.all([p1, p2])` | `await Task.WhenAll(t1, t2)` | **Капан:** Използване на `arr.forEach(async x => await fn(x))` — `.forEach` **не изчаква**!<br>**Fix:** Ползвайте `await Promise.all(arr.map(x => fn(x)))` или `for (const x of arr)`. |
| **Изчакване на всички (без прекъсване)** | `await Promise.allSettled([p1, p2])` $\rightarrow$ `{ status, value \| reason }` | Няма директен единичен метод (изисква обвиване с `try/catch` преди `Task.WhenAll`) | **Капан:** При `Promise.all`, ако 1 от 10 заявки се провали, губите резултатите от останалите 9.<br>**Fix:** Ползвайте `Promise.allSettled()`, когато искате да обработите частичен успех. |
| **Първа завършила задача** | `await Promise.race([p1, p2])` (връща първия settled — успех **или** грешка) | `await Task.WhenAny(t1, t2)` (връща `Task<T>`) | **Капан:** Ако най-бързият Promise в `Promise.race` се отхвърли, целият `race` се отхвърля.<br>**Fix:** Ако търсите първия **успешен** резултат, използвайте `Promise.any([p1, p2])`. |
| **Първа успешна задача** | `await Promise.any([p1, p2])` (игнорира грешките, докато поне един не успее) | Няма вграден еквивалент (изисква помощна логика с `CancellationToken`) | **Капан:** Ако **всички** подадени Promise-и се провалят, `Promise.any` хвърля `AggregateError`.<br>**Fix:** Хващайте `error.errors` (масив от всички причини) в `catch` блока. |
| **Синхронно + Асинхронно хващане** | `Promise.try(() => fn())` (ES2025+) | `Task.Run(() => fn())` или `try { ... } catch` | **Капан:** Ако `fn()` хвърли синхронна грешка преди да върне Promise, `.catch()` не я хваща.<br>**Fix:** Обвийте извикването с `Promise.try(fn)` или в `async` функция. |
| **Асинхронна итерация** | `for await (const chunk of asyncIterable)` | `await foreach (var chunk in asyncEnumerable)` (`IAsyncEnumerable<T>`) | **Капан:** Обикновен `for...of` върху `AsyncGenerator` обхожда самите `Promise` обекти вместо стойностите.<br>**Fix:** Използвайте `for await...of`. |

---

## 3. HTTP Заявки (`fetch`) и Отмяна на операции (`AbortController`)

| Характеристика | JavaScript (ES2025+) | C# (.NET) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **HTTP клиент** | Вграден глобален `fetch(url, options)` | `HttpClient` (`GetAsync`, `PostAsJsonAsync`, `SendAsync`) | **Капан:** `fetch()` **НЕ хвърля грешка при HTTP 404 или 500**!<br>**Fix:** Винаги проверявайте `if (!res.ok) throw new Error(\`HTTP \${res.status}\`)`. |
| **Четене на JSON отговор** | `const data = await res.json()` (връща Promise) | `await res.Content.ReadFromJsonAsync<T>()` | **Капан:** Четене на тялото два пъти (`await res.text()` и после `await res.json()`) хвърля `TypeError` (stream already read).<br>**Fix:** Ползвайте `res.clone()`, ако трябва да прочетете отговора два пъти. |
| **Таймаут и отмяна на заявка** | `fetch(url, { signal: AbortSignal.timeout(5000) })` или `new AbortController()` | `using var cts = new CancellationTokenSource(5000); await client.GetAsync(url, cts.Token);` | **Капан:** Забравен таймаут при висяща заявка държи UI в безкрайно зареждане.<br>**Fix:** Винаги подавайте `{ signal: AbortSignal.timeout(ms) }`. |

---

## 4. Браузърен DOM, Събития и Съхранение (DOM API & Storage)

| Операция | JavaScript (Browser DOM API) | C# Еквивалент (Blazor / WPF / WinForms) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **Намиране на елементи** | `document.querySelector(".item")` (първи или `null`)<br>`document.querySelectorAll(".item")` (`NodeList`) | `FindName("item")` (WPF) / `@ref` (Blazor) | **Капан:** `querySelectorAll` връща `NodeList` (няма `.map()` и `.filter()`).<br>**Fix:** Преобразувайте в масив с `[...document.querySelectorAll(".item")]`. |
| **Създаване и вмъкване в DOM** | `const el = document.createElement("li");`<br>`parent.append(el);` / `parent.replaceChildren(...);` | `new ListBoxItem()` + `list.Items.Add(el)` | **Капан:** Добавяне на 1000 елемента в цикъл директно в DOM предизвиква 1000 Reflow-а.<br>**Fix:** Съберете ги в `document.createDocumentFragment()` и го вмъкнете наведнъж. |
| **Четене и промяна на текст** | `el.textContent = "Здравей"` (безопасно)<br>`el.innerHTML = "<b>Здравей</b>"` (парсва HTML) | `label.Content = "Здравей"` / `InnerText` | **Капан:** `el.innerHTML = userInput` отваря директна **XSS уязвимост**.<br>**Fix:** Винаги използвайте `el.textContent` за потребителски данни. |
| **Манипулация на CSS класове** | `el.classList.add("active")`, `.remove()`, `.toggle()`, `.contains()` | `VisualStateManager` / CSS класове в Blazor | **Капан:** Презаписване на `el.className = "active"` изтрива всички предишни класове на елемента.<br>**Fix:** Ползвайте методите на `el.classList`. |
| **Слушатели и Event Delegation** | `parent.addEventListener("click", (e) => { const btn = e.target.closest(".del"); })` | `button.Click += OnButtonClick;` (Routed Events в WPF) | **Капан:** Закачане на `addEventListener` на динамично добавени елементи след зареждане на страницата.<br>**Fix:** Закачете един listener на статичния родител и ползвайте `e.target.closest(...)`. |
| **Форми и стандартно поведение** | `form.addEventListener("submit", (e) => { e.preventDefault(); new FormData(form); })` | `EditForm OnValidSubmit` (Blazor) | **Капан:** Пропускане на `e.preventDefault()` презарежда страницата и губи цялото JS състояние.<br>**Fix:** Винаги викайте `e.preventDefault()` в началото на `submit` обработчика. |
| **Оптимизация на чести събития** | `debounce(fn, 300)` (при `input` търсене) и `throttle(fn, 100)` (при `scroll`/`resize`) | `DispatcherTimer` / Reactive Extensions (`Throttle`) | **Капан:** Изпращане на API заявка на всяко натискане на клавиш в търсачка.<br>**Fix:** Обвийте обработчика в `debounce(..., 300)`. |
| **Локално съхранение** | `localStorage.setItem("k", JSON.stringify(obj))` (пази само низове) | `Preferences.Set` / `ProtectedLocalStorage` (Blazor) | **Капан:** `localStorage.setItem("user", obj)` записва `"[object Object]"`.<br>**Fix:** Винаги минавайте през `JSON.stringify()` при запис и `JSON.parse()` в `try/catch` при четене. |
