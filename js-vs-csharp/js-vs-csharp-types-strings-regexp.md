# Сравнителна таблица: Типове данни, Низове (`String`) и Регулярни изрази (`RegExp`) — JavaScript (ES2025+) срещу C# (.NET)

> Пълен справочник на примитивните и референтните типове данни, методите за текстообработка (`String`) и регулярните изрази (`RegExp`) между **JavaScript (ES2025+)** и **C# (.NET)**, включващ критични капани, гранични случаи и решения (`Fix`).

---

## 1. Типове данни и проверки (`Data Types & Type Checking`)

| Категория | JavaScript (ES2025+) | C# (.NET) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **Типова система** | Динамична и слаба (стойностите имат типове, не променливите) | Статична и силна (всяка променлива има фиксиран тип при компилация) | **Капан:** `"5" - 2 === 3`, но `"5" + 2 === "52"`.<br>**Fix:** Винаги преобразувайте изрично с `Number(x)` или `String(x)`. |
| **Цели числа** | `number` (до $\pm(2^{53}-1)$) и `bigint` (`100n` за произволна точност) | `byte`, `short`, `int`, `long`, `BigInteger` | **Капан:** Числа над `Number.MAX_SAFE_INTEGER` (`9007199254740991`) губят точност.<br>**Fix:** Ползвайте `BigInt` (`123n` или `BigInt(str)`). |
| **Дробни числа** | `number` (64-битов IEEE 754 `double`) | `float`, `double`, `decimal` (128-битов точен финансов тип) | **Капан:** `0.1 + 0.2 === 0.30000000000000004` (няма вграден `decimal`).<br>**Fix:** Работете в стотинки (цели числа) или закръгляйте с `Number(x.toFixed(2))`. |
| **Текстов тип** | Само `string` (няма отделен тип `char`; единичен символ е `string` с дължина `1`) | `string` (референтен) и `char` (16-битов UTF-16 символ в единични кавички `'a'`) | **Капан:** `'a'` и `"a"` са абсолютно еднакви в JS (`typeof 'a' === "string"`).<br>**Fix:** За ASCII код ползвайте `str.charCodeAt(0)` или `str.codePointAt(0)`. |
| **Булев тип** | `boolean` (`true` / `false`) + концепция за *Truthy* / *Falsy* стойности | `bool` (`true` / `false`) — няма неявно преобразуване в `if` | **Капан:** `0`, `""`, `NaN`, `null`, `undefined` са *falsy*; `"0"` и `[]` са *truthy*!<br>**Fix:** За булево преобразуване ползвайте `Boolean(val)` или `!!val`. |
| **Липса на стойност** | `undefined` (неинициализирана/липсваща) и `null` (умишлено празна) | Само `null` (и `Nullable<T>` / `T?` за стойностни типове) | **Капан:** `typeof null === "object"` (исторически бъг в JS).<br>**Fix:** Проверявайте за `null` директно с `val === null` или `val == null` (хваща и двете). |
| **Уникални идентификатори** | `symbol` (`Symbol("id")`) — гарантирано уникален ключ за обекти | `Guid` (`Guid.NewGuid()`) | **Капан:** `Symbol("a") === Symbol("a")` е `false`; не се сериализира в JSON.<br>**Fix:** Ползвайте `crypto.randomUUID()` за стандартни UUID низове. |
| **Проверка на тип** | `typeof x` (за примитиви), `Array.isArray(x)`, `obj instanceof Class` | `x is int`, `x.GetType()`, `typeof(T)` | **Капан:** `typeof [] === "object"` и `typeof NaN === "number"`.<br>**Fix:** Ползвайте `Array.isArray(x)` за масиви и `Number.isNaN(x)` за `NaN`. |
| **Парсване към число** | `Number("42")`, `parseInt("42px", 10)`, `parseFloat("3.14")` | `int.Parse(s)`, `int.TryParse(s, out val)`, `double.Parse(s)` | **Капан:** `Number("") === 0` и `Number(" ") === 0`, докато `parseInt("")` е `NaN`.<br>**Fix:** Проверявайте `str.trim() !== "" && !Number.isNaN(Number(str))`. |

---

## 2. Низове (`String`) — Свойства и методи

| Операция / Метод | JavaScript (ES2025+) | C# (.NET) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **Дължина на низ** | `str.length` (свойство) | `str.Length` (свойство) | **Капан:** Емоджита (напр. `"😀".length`) връщат `2` (UTF-16 surrogate pairs).<br>**Fix:** За реален брой Unicode символи ползвайте `[...str].length`. |
| **Достъп до символ / код** | `str[i]`, `str.at(-1)`, `str.charCodeAt(i)`, `str.codePointAt(i)` | `str[i]`, `(int)str[i]` | **Капан:** `str[0] = 'X'` **не променя** низа (низовете са immutable!).<br>**Fix:** Сглобете нов низ чрез `str.slice()` или масив + `.join("")`. |
| **Създаване от код** | `String.fromCharCode(65)` → `"A"`, `String.fromCodePoint(0x1F600)` | `((char)65).ToString()` или `char.ConvertFromUtf32(...)` | **Капан:** `fromCharCode` реже кодове над `65535`.<br>**Fix:** Ползвайте `String.fromCodePoint(...)` за емоджита и специални символи. |
| **Интерполация на низове** | `` `Здравей, ${name}! Сума: ${a + b}` `` (backticks) | `$"Здравей, {name}! Сума: {a + b}"` | **Капан:** Използването на нормални кавички `"${name}"` не интерполира.<br>**Fix:** Винаги ползвайте обратни кавички `` `...` ``. |
| **Многоредови низове** | `` `Ред 1\nРед 2` `` (template literals) | `"""..."""` (Raw string literals) или `@"..."` | **Капан:** Template literals пазят водещите интервали (indentation).<br>**Fix:** Изчистете ги или ползвайте `.trim()`. |
| **Изрязване на подниз** | `str.slice(startIndex, endIndex)` (поддържа и отрицателни индекси) | `str.Substring(startIndex, length)` или `str[start..end]` | **Капан:** В C# вторият параметър е **дължина**, а в JS е **краен индекс**!<br>**Fix:** В JS пишете `str.slice(start, start + length)`. |
| **Търсене на индекс** | `str.indexOf(sub, pos)`, `str.lastIndexOf(sub)` (`-1` при липса) | `str.IndexOf(sub)`, `str.LastIndexOf(sub)` (`-1` при липса) | **Капан:** `if (str.indexOf("a"))` е `false`, когато `"a"` е на индекс `0`!<br>**Fix:** Ползвайте `str.includes("a")` или `str.indexOf("a") !== -1`. |
| **Проверка за съдържание** | `str.includes(sub)`, `str.startsWith(sub)`, `str.endsWith(sub)` | `str.Contains(sub)`, `str.StartsWith(sub)`, `str.EndsWith(sub)` | **Капан:** В JS `includes` не приема `StringComparison.OrdinalIgnoreCase`.<br>**Fix:** Сравнявайте с `str.toLowerCase().includes(sub.toLowerCase())`. |
| **Регистър на буквите** | `str.toUpperCase()`, `str.toLowerCase()`, `str.toLocaleUpperCase()` | `str.ToUpper()`, `str.ToLower()`, `str.ToUpperInvariant()` | **Капан:** В турска локал `"i".toLocaleUpperCase("tr")` става `"İ"`.<br>**Fix:** За програмни ключове ползвайте стандартните `toUpperCase()` / `toLowerCase()`. |
| **Сравняване на низове** | `a === b`, `a.localeCompare(b, undefined, { sensitivity: "base" })` | `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)` | **Капан:** `a > b` сравнява UTF-16 кодове (`"Z" < "a"`).<br>**Fix:** Винаги сортирайте текст с `a.localeCompare(b)`. |
| **Премахване на интервали** | `str.trim()`, `str.trimStart()`, `str.trimEnd()` | `str.Trim()`, `str.TrimStart()`, `str.TrimEnd()` | **Капан:** JS `trim()` **не приема аргументи** (не може `str.trim('*')` като в C#).<br>**Fix:** За премахване на конкретни символи ползвайте RegExp: `str.replace(/^\*+|\*+$/g, "")`. |
| **Допълване (Padding)** | `str.padStart(len, padStr)`, `str.padEnd(len, padStr)` | `str.PadLeft(len, padChar)`, `str.PadRight(len, padChar)` | **Капан:** В JS вторият аргумент може да е цял низ (напр. `"0".padStart(4, "ab")` → `"aba0"`).<br>**Fix:** Подавайте еднобуквен низ като `"0"` или `" "`. |
| **Повтаряне на низ** | `str.repeat(count)` | `new string('x', count)` или `string.Concat(Enumerable.Repeat(s, n))` | **Капан:** `str.repeat(-1)` или `str.repeat(Infinity)` хвърля `RangeError`.<br>**Fix:** Уверете се, че `count >= 0` (при `0` връща `""`). |
| **Замяна на подниз** | `str.replace(search, repl)` (само **първото**!) и `str.replaceAll(search, repl)` | `str.Replace(oldVal, newVal)` (заменя **всички** срещания!) | **Капан:** `str.replace("a", "b")` в JS заменя **само първото `"a"`**!<br>**Fix:** Ползвайте `str.replaceAll("a", "b")` (ES2021+) или `/a/g`. |
| **Разделяне и съединяване** | `str.split(sep)` и `arr.join(sep)` | `str.Split(sep)` и `string.Join(sep, arr)` | **Капан:** `"".split(",")` в JS връща `[""]` (масив с 1 празен низ), а не `[]`.<br>**Fix:** Филтрирайте празните елементи: `str.split(",").filter(Boolean)`. |

---

## 3. Регулярни изрази (`RegExp`) — Синтаксис, Флагове и Методи

| Характеристика / Метод | JavaScript (ES2025+) | C# (`System.Text.RegularExpressions`) | Капан / Грешка при преход от C# и решение (Fix) |
| :--- | :--- | :--- | :--- |
| **Създаване на шаблон** | Литерал `/pattern/flags` или `new RegExp("pattern", "flags")` | `new Regex(@"pattern", RegexOptions.None)` | **Капан:** В `new RegExp("\\d+")` наклонените черти трябва да се екранират двойно.<br>**Fix:** Предпочитайте литерал `/\d+/`, освен ако шаблонът не е динамичен низ. |
| **Екраниране на специален текст** | `RegExp.escape(str)` (ES2025) | `Regex.Escape(str)` | **Капан:** В по-стари среди без `RegExp.escape`, символи като `.`, `$`, `+` чупят шаблона.<br>**Fix:** `str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")`. |
| **Флагове / Опции** | `g` (global), `i` (ignoreCase), `m` (multiline), `s` (dotAll), `u` / `v` (unicode) | `RegexOptions.IgnoreCase`, `Multiline`, `Singleline` (dotAll), `Compiled` | **Капан:** Без флаг `g`, `.replace(/a/, "b")` и `.match(/a/)` спират на **първото** съвпадение.<br>**Fix:** Добавете `g` за глобално търсене. |
| **Проверка за съвпадение** | `regex.test(str)` → `boolean` | `regex.IsMatch(str)` → `bool` | **Капан:** Ако `regex` има флаг `g`, `regex.test(str)` променя вътрешния `regex.lastIndex`!<br>**Fix:** **Никога** не слагайте флаг `g` на regex, който ползвате с `.test()`. |
| **Единично съвпадение с групи** | `str.match(regex)` (без флаг `g`) или `regex.exec(str)` | `regex.Match(str)` (`Match` обект) | **Капан:** `str.match(/(\d+)/g)` (с флаг `g`) връща само пълните съвпадения **без групите**!<br>**Fix:** Махнете `g` за едно съвпадение с групи или ползвайте `matchAll()`. |
| **Всички съвпадения с групи** | `str.matchAll(regex)` (връща итератор; **изисква** флаг `g`) | `regex.Matches(str)` (`MatchCollection`) | **Капан:** `str.matchAll(/\d+/)` без флаг `g` хвърля `TypeError` по време на изпълнение!<br>**Fix:** Винаги добавяйте `g`: `[...str.matchAll(/(?<num>\d+)/g)]`. |
| **Именувани групи** | `(?<name>pattern)` → достъп чрез `match.groups.name` | `(?<name>pattern)` → достъп чрез `match.Groups["name"].Value` | **Капан:** Ако незадължителна група не съвпадне, стойността ѝ е `undefined` (не `""`).<br>**Fix:** Ползвайте `match.groups?.name ?? ""`. |
| **Backreferences (Обратни препратки)** | `\1` (номерирана) и `\k<name>` (именувана) в шаблона; `$1` / `$<name>` при `replace` | `\1` и `\k<name>` в шаблона; `$1` и `${name}` при `Replace` | **Капан:** В C# заместването с именувана група е `${name}`, а в JS е **`$<name>`**!<br>**Fix:** `str.replace(/(?<w>\w+)/g, "[$<w>]")`. |
| **Намиране на първи индекс** | `str.search(regex)` (`-1` при липса; игнорира флаг `g`) | `regex.Match(str).Index` (ако `match.Success`) | **Капан:** За разлика от `indexOf`, `str.search()` не приема начален индекс.<br>**Fix:** Ползвайте `str.slice(offset).search(regex)` при нужда от отместване. |
| **Замяна с callback функция** | `str.replaceAll(regex, (match, g1, offset, str) => ...)` | `Regex.Replace(str, pattern, match => ...)` | **Капан:** При именувани групи обектът `groups` е **последният** аргумент на callback-а.<br>**Fix:** `(match, ...args) => { const groups = args.at(-1); ... }`. |
| **Lookbehind / Lookahead** | `(?<=...)`, `(?<!...)`, `(?=...)`, `(?!...)` (пълна поддръжка в ES2018+) | `(?<=...)`, `(?<!...)`, `(?=...)`, `(?!...)` (поддържа променлива дължина) | **Капан:** Стари браузъри (Safari < 16.4) не поддържаха Lookbehind.<br>**Fix:** В ES2025+ и Node 22+ работи навсякъде без ограничения. |
