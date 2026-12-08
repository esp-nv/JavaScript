# Сравнителна таблица на Колекции и Масиви (с методи): JavaScript (ES2025+) срещу C# (.NET)

> Пълен справочник на методите за работа с **масиви**, **динамични списъци**, **речници (`Map` / `Dictionary`)**, **множества (`Set` / `HashSet`)**, **опашки/стекове** и **функционални заявки (`Array HOFs` / `LINQ`)**, включващ мутиращо поведение, капани и решения.

---

## 1. Преглед на структурите от данни

| Структура | JavaScript (ES2025+) | C# (.NET) | Ключова разлика в поведението |
| :--- | :--- | :--- | :--- |
| **Фиксиран масив** | *Няма* (всички `Array` са динамични; за типизирани буфери се ползва `Int32Array` и др.) | `T[]` (`int[] arr = new int[5];`) | В JS `new Array(5)` създава масив с 5 **празни слота (`empty`)**, а не с нули! Използвайте `Array(5).fill(0)`. |
| **Динамичен списък** | `Array` (`const list = [];`) | `List<T>` (`var list = new List<T>();`) | В JS един масив може да съдържа смесени типове; свойството за дължина е `.length` (в C# е `.Count` за `List<T>` и `.Length` за `T[]`). |
| **Речник (Key-Value)** | `Map` (`new Map()`) и `Object` (`{}`) | `Dictionary<TKey, TValue>` | `Map` в JS **гарантира реда на вмъкване** и приема ключове от всякакъв тип (вкл. обекти и числа). |
| **Сортиран речник** | *Няма вграден* (сортира се чрез `[...map.entries()].sort(...)`) | `SortedDictionary<TKey, TValue>` / `SortedList<TKey, TValue>` | В JS сортирането на `Map` се прави при нужда с компаратор. |
| **Множество (Уникални стойности)** | `Set` (`new Set()`) | `HashSet<T>` | `Set` в JS също **пази реда на добавяне** на елементите и ползва `.size` вместо `.Count`. |
| **Стек (LIFO)** | `Array` с `.push()` и `.pop()` | `Stack<T>` с `.Push()` и `.Pop()` | В JS `arr.at(-1)` чете върха на стека без да го премахва (еквивалент на `stack.Peek()`). |
| **Опашка (FIFO)** | `Array` с `.push()` и `.shift()` | `Queue<T>` с `.Enqueue()` и `.Dequeue()` | В JS `.shift()` е $O(n)$, защото измества всички индекси наляво (при големи опашки се ползва индексен указател). |

---

## 2. Масиви и Списъци (`Array` срещу `T[]` / `List<T>`) — Методи

| Операция | JavaScript (`Array`) | Мутира ли? | C# (`List<T>` / `T[]`) | Капан / Граничен случай и решение (`Fix`) |
| :--- | :--- | :--- | :--- | :--- |
| **Брой елементи** | `arr.length` | — | `list.Count` / `arr.Length` | Присвояването `arr.length = 0` в JS **изтрива** всички елементи на място. |
| **Достъп до последен елемент** | `arr.at(-1)` (или `arr[arr.length - 1]`) | Не | `arr[^1]` (Index from end) | `arr[-1]` в JS връща `undefined`, а не последния елемент! Винаги ползвайте `.at(-1)`. |
| **Добавяне в края** | `arr.push(x, y)` | **Да** | `list.Add(x)` / `list.AddRange(...)` | В JS `.push()` връща **новата дължина** на масива, а не самия масив. |
| **Премахване от края** | `arr.pop()` | **Да** | `list.RemoveAt(list.Count - 1)` | Връща премахнатия елемент или `undefined`, ако масивът е празен. |
| **Добавяне в началото** | `arr.unshift(x)` | **Да** | `list.Insert(0, x)` | Връща новата дължина; сложност $O(n)$. |
| **Премахване от началото** | `arr.shift()` | **Да** | `list.RemoveAt(0)` | Връща премахнатия елемент или `undefined` при празен масив. |
| **Вмъкване / Изтриване на индекс** | `arr.splice(idx, delCount, ...items)` | **Да** | `list.Insert(idx, x)` / `list.RemoveRange(idx, count)` | **Капан:** Отрицателен `idx` в `splice(-2, 1)` трие отзад напред! Ползвайте `Math.max(0, idx)`. |
| **Немутиращо вмъкване/изтриване** | `arr.toSpliced(idx, delCount, ...items)` | Не (ES2023+) | Няма вграден (чрез LINQ / копие) | Връща нов масив, без да променя оригинала. |
| **Замяна на елемент по индекс** | `arr.with(idx, newValue)` | Не (ES2023+) | `list[idx] = newValue` (мутира) | Поддържа и отрицателни индекси (`arr.with(-1, 99)`). |
| **Изрязване на подмасив** | `arr.slice(start, end)` | Не | `arr[start..end]` / `list.GetRange(start, count)` | **Капан:** В JS вторият аргумент е **краен индекс**, а в C# `GetRange` е **брой елементи**! |
| **Обединяване на масиви** | `arr1.concat(arr2)` или `[...arr1, ...arr2]` | Не | `arr1.Concat(arr2).ToArray()` | `[...arr1, ...arr2]` е по-четим и работи с всякакви iterable обекти. |
| **Запълване със стойност** | `arr.fill(val, start, end)` | **Да** | `Array.Fill(arr, val, start, count)` | **Капан:** `Array(3).fill({})` слага **една и съща обектна референция** в 3-те клетки! Ползвайте `Array.from({ length: 3 }, () => ({}))`. |
| **Сортиране на място** | `arr.sort((a, b) => a - b)` | **Да** | `list.Sort()` / `Array.Sort(arr)` | **Капан:** `arr.sort()` без аргумент сортира **като текст** (`[10, 2]` → `[10, 2]`). |
| **Немутиращо сортиране** | `arr.toSorted((a, b) => a - b)` | Не (ES2023+) | `arr.OrderBy(x => x).ToArray()` | Идеално за запазване на входните данни непокътнати. |
| **Обръщане на реда** | `arr.reverse()` / `arr.toReversed()` | **Да** / Не | `list.Reverse()` / `arr.Reverse()` | `toReversed()` връща обърнато копие без мутация. |
| **Обединяване в низ** | `arr.join(", ")` | Не | `string.Join(", ", arr)` | В JS `null` и `undefined` елементите се превръщат в празен низ `""` при `.join()`. |
| **Изравняване на вложени масиви** | `arr.flat(depth)` / `arr.flatMap(fn)` | Не | `list.SelectMany(fn)` | `arr.flat(Infinity)` изравнява произволна дълбочина на влагане. |

---

## 3. Функционални методи (`Array HOFs` срещу `C# LINQ`)

| Операция | JavaScript (`Array.prototype`) | C# (`System.Linq`) | Капан / Разлика в изпълнението |
| :--- | :--- | :--- | :--- |
| **Трансформация (Проекция)** | `arr.map((x, idx) => x * 2)` | `list.Select((x, idx) => x * 2)` | **Eager vs Deferred:** JS изпълнява `.map()` веднага; C# LINQ чака `.ToList()` / `foreach`.<br>**Капан:** `arr.map(parseInt)` подава индекса като `radix` → ползвайте `arr.map(Number)`. |
| **Филтриране** | `arr.filter(x => x > 10)` | `list.Where(x => x > 10)` | В JS `.filter(Boolean)` е бърз трик за премахване на всички *falsy* стойности (`null`, `undefined`, `""`, `0`, `false`). |
| **Агрегация / Редуциране** | `arr.reduce((acc, x) => acc + x, 0)` | `list.Aggregate(0, (acc, x) => acc + x)` / `list.Sum()` | **Капан:** Ако масивът е празен и няма подадена начална стойност `0`, `.reduce()` хвърля `TypeError`! Винаги подавайте `initialValue`. |
| **Първи съвпадащ елемент** | `arr.find(x => x.id === 5)` | `list.FirstOrDefault(x => x.id == 5)` | В JS връща `undefined` при липса (в C# връща `default(T)` — `null` или `0`). |
| **Последен съвпадащ елемент** | `arr.findLast(x => x > 0)` | `list.LastOrDefault(x => x > 0)` | Добавено в ES2023; търси от края към началото. |
| **Индекс на първи съвпадащ** | `arr.findIndex(x => x > 0)` | `list.FindIndex(x => x > 0)` | И двата връщат `-1`, ако не намерят съвпадение. |
| **Индекс на конкретна стойност** | `arr.indexOf(val)` / `arr.lastIndexOf(val)` | `list.IndexOf(val)` / `list.LastIndexOf(val)` | В JS `indexOf(NaN)` винаги връща `-1` (ползва `===`). За `NaN` ползвайте `.includes(NaN)`. |
| **Проверка за съдържание** | `arr.includes(val)` | `list.Contains(val)` | В JS връща `boolean` и намира правилно `NaN`. |
| **Поне един отговаря на условие** | `arr.some(x => x < 0)` | `list.Any(x => x < 0)` | При празен масив връща `false` и в двата езика. |
| **Всички отговарят на условие** | `arr.every(x => x > 0)` | `list.All(x => x > 0)` | **Внимание:** При празен масив `[].every(...)` връща `true` (Vacuous truth), както и `Enumerable.Empty<int>().All(...)`. |
| **Обхождане със страничен ефект** | `arr.forEach(x => console.log(x))` | `list.ForEach(x => Console.WriteLine(x))` | **Капан:** В JS `forEach` **не поддържа `break`/`continue`** и **не изчаква `async/await`**! Използвайте `for (const x of arr)`. |
| **Групиране по критерий** | `Object.groupBy(arr, x => x.type)` / `Map.groupBy(...)` | `list.GroupBy(x => x.Type)` | Ново в **ES2024**: групира елементите директно в обект или `Map`. |

---

## 4. Речници (`Map` срещу `C# Dictionary<TKey, TValue>`) — Методи

| Операция | JavaScript (`Map`) | C# (`Dictionary<TKey, TValue>`) | Капан / Забележка |
| :--- | :--- | :--- | :--- |
| **Създаване / Инициализация** | `new Map([["a", 1], ["b", 2]])` | `new Dictionary<string, int> { ["a"] = 1, ["b"] = 2 }` | `Map` приема масив от `[key, value]` двойки в конструктора. |
| **Добавяне / Обновяване** | `map.set(key, value)` | `dict[key] = value` / `dict.Add(key, value)` | В JS `.set()` **винаги презаписва** съществуващ ключ и връща самия `Map` (позволява chaining). В C# `.Add()` хвърля `ArgumentException` при дубликат! |
| **Четене на стойност** | `map.get(key)` | `dict[key]` / `dict.TryGetValue(key, out val)` | В JS `.get()` връща `undefined` при липсващ ключ (не хвърля грешка като `dict[key]` в C#). |
| **Безопасно четене с default** | `map.get(key) ?? 0` | `dict.GetValueOrDefault(key, 0)` | Идеално за броячи и сумиране (напр. *A Miner Task*). |
| **Проверка за ключ** | `map.has(key)` | `dict.ContainsKey(key)` | Сложност $O(1)$. |
| **Изтриване на ключ** | `map.delete(key)` | `dict.Remove(key)` | Връща `true`, ако ключът е съществувал и е изтрит, или `false`. |
| **Изчистване на всички записи** | `map.clear()` | `dict.Clear()` | Премахва всички двойки; `.size` става `0`. |
| **Брой записи** | `map.size` | `dict.Count` | В JS е свойство (без скоби `()`). |
| **Итерация по двойки / ключове / стойности** | `for (const [k, v] of map)`<br>`map.keys()`, `map.values()`, `map.entries()` | `foreach (var (k, v) in dict)`<br>`dict.Keys`, `dict.Values` | В JS `.keys()`, `.values()` и `.entries()` връщат **Iterator**, а не масив (за `.map()`/`.sort()` ги превърнете с `[...map.entries()]`). |
| **Превръщане в обикновен обект / JSON** | `Object.fromEntries(map)`<br>`JSON.stringify([...map])` | `JsonSerializer.Serialize(dict)` | **Капан:** `JSON.stringify(map)` директно връща `"{}"`! |

---

## 5. Множества (`Set` срещу `C# HashSet<T>`) — Методи и Операции над множества

| Операция | JavaScript (`Set`) | C# (`HashSet<T>`) | Капан / Забележка |
| :--- | :--- | :--- | :--- |
| **Създаване (Премахване на дубликати)** | `const unique = [...new Set(arr)];` | `var unique = arr.ToHashSet();` | Най-бързият и идиоматичен начин за уникални елементи в JS. |
| **Добавяне на елемент** | `set.add(value)` | `set.Add(value)` | В JS връща самия `Set` (не `bool` дали е добавен, както в C#!). |
| **Проверка за наличие** | `set.has(value)` | `set.Contains(value)` | Сложност $O(1)$. |
| **Изтриване на елемент** | `set.delete(value)` | `set.Remove(value)` | Връща `boolean`. |
| **Брой елементи** | `set.size` | `set.Count` | Свойство без скоби. |
| **Обединение ($A \cup B$)** | `setA.union(setB)` *(ES2025)* | `setA.UnionWith(setB)` *(мутира)* | В JS връща **нов `Set`**, без да променя `setA`. |
| **Сечение ($A \cap B$)** | `setA.intersection(setB)` *(ES2025)* | `setA.IntersectWith(setB)` *(мутира)* | Връща нов `Set` с общите елементи. |
| **Разлика ($A \setminus B$)** | `setA.difference(setB)` *(ES2025)* | `setA.ExceptWith(setB)` *(мутира)* | Връща елементите, които са в `setA`, но не и в `setB`. |
| **Симетрична разлика ($A 	riangle B$)** | `setA.symmetricDifference(setB)` *(ES2025)* | `setA.SymmetricExceptWith(setB)` *(мутира)* | Връща елементите, които присъстват само в едното от двете множества. |
| **Подмножество / Надмножество** | `setA.isSubsetOf(setB)`<br>`setA.isSupersetOf(setB)` *(ES2025)* | `setA.IsSubsetOf(setB)`<br>`setA.IsSupersetOf(setB)` | Връщат `boolean`. |
