# Лабораторная работа №4
## Продвинутые объекты в JavaScript

**Студент:** _(Еребакан Виталий)_  
**Группа:** _(I2502)_  

---

## Цель работы

Познакомиться с классами и объектами в JavaScript: научиться создавать классы, использовать конструкторы и методы, а также реализовать наследование.

---

## Ход работы

### Шаг 1. Создание класса `Item`

Создан класс `Item`, который представляет обычный предмет в инвентаре.

**Поля класса:**
- `name` — название предмета
- `weight` — вес предмета
- `rarity` — редкость предмета (`common`, `uncommon`, `rare`, `legendary`)

**Методы:**
- `getInfo()` — возвращает строку с информацией о предмете
- `setWeight(newWeight)` — изменяет вес предмета

**Код:**

```js
class Item {
  constructor(name, weight, rarity) {
    this.name   = name;
    this.weight = weight;
    this.rarity = rarity;
  }

  getInfo() {
    return `Название: ${this.name}, Вес: ${this.weight} кг, Редкость: ${this.rarity}`;
  }

  setWeight(newWeight) {
    this.weight = newWeight;
  }
}
```

**Тест:**

```js
const sword = new Item("Steel Sword", 3.5, "rare");
console.log(sword.getInfo());
sword.setWeight(4.0);
console.log(sword.getInfo());
```

**Вывод в консоль:**

```
Название: Steel Sword, Вес: 3.5 кг, Редкость: rare
Название: Steel Sword, Вес: 4 кг, Редкость: rare
```

---

### Шаг 2. Создание класса `Weapon`

Создан класс `Weapon`, который наследует класс `Item` с помощью ключевого слова `extends`.

**Дополнительные поля:**
- `damage` — урон оружия
- `durability` — прочность (от 0 до 100)

**Методы:**
- `getInfo()` — переопределяет родительский метод, добавляя урон и прочность
- `use()` — уменьшает прочность на 10; если прочность равна 0 — использование заблокировано
- `repair()` — восстанавливает прочность до 100

**Код:**

```js
class Weapon extends Item {
  constructor(name, weight, rarity, damage, durability) {
    super(name, weight, rarity);
    this.damage     = damage;
    this.durability = durability;
  }

  getInfo() {
    return `${super.getInfo()}, Урон: ${this.damage}, Прочность: ${this.durability}`;
  }

  use() {
    if (this.durability <= 0) {
      console.log(`${this.name} сломано, нужен ремонт!`);
      return;
    }
    this.durability = this.durability - 10;
    console.log(`${this.name} использовано. Прочность: ${this.durability}`);
  }

  repair() {
    this.durability = 100;
    console.log(`${this.name} отремонтировано. Прочность: ${this.durability}`);
  }
}
```

**Тест:**

```js
const bow = new Weapon("Longbow", 2.0, "uncommon", 15, 100);
console.log(bow.getInfo());
bow.use();
bow.use();
console.log(bow.durability);
bow.repair();
console.log(bow.durability);
```

**Вывод в консоль:**

```
Название: Longbow, Вес: 2 кг, Редкость: uncommon, Урон: 15, Прочность: 100
Longbow использовано. Прочность: 90
Longbow использовано. Прочность: 80
80
Longbow отремонтировано. Прочность: 100
100
```

---

### Шаг 3. Тестирование нескольких объектов

Созданы несколько объектов классов `Item` и `Weapon`, вызваны их методы.

**Код:**

```js
const potion = new Item("Health Potion", 0.3, "common");
const axe    = new Weapon("Battle Axe", 5.0, "legendary", 80, 100);
const dagger = new Weapon("Dagger", 0.8, "uncommon", 20, 30);

console.log(potion.getInfo());
console.log(axe.getInfo());
console.log(dagger.getInfo());

axe.use();
axe.use();

dagger.use(); // 20
dagger.use(); // 10
dagger.use(); // 0
dagger.use(); // сломан
```

**Вывод в консоль:**

```
Название: Health Potion, Вес: 0.3 кг, Редкость: common
Название: Battle Axe, Вес: 5 кг, Редкость: legendary, Урон: 80, Прочность: 100
Название: Dagger, Вес: 0.8 кг, Редкость: uncommon, Урон: 20, Прочность: 30
Battle Axe использовано. Прочность: 90
Battle Axe использовано. Прочность: 80
Dagger использовано. Прочность: 20
Dagger использовано. Прочность: 10
Dagger использовано. Прочность: 0
Dagger сломано, нужен ремонт!
```

---

### Шаг 4А. Опциональная цепочка `?.`

Инвентарь может содержать пустые слоты (`null`). При обращении к методу пустого слота без `?.` программа упала бы с ошибкой. Опциональная цепочка `?.` решает эту проблему: если объект равен `null` или `undefined`, выражение просто возвращает `undefined` вместо ошибки.

**Код:**

```js
const inventory = [
  new Item("Shield", 4.0, "rare"),
  null,
  new Weapon("Spear", 3.0, "common", 25, 100),
  null,
];

for (let i = 0; i < inventory.length; i++) {
  const info = inventory[i]?.getInfo();

  if (info) {
    console.log(`Слот ${i}: ${info}`);
  } else {
    console.log(`Слот ${i}: пусто`);
  }
}
```

**Вывод в консоль:**

```
Слот 0: Название: Shield, Вес: 4 кг, Редкость: rare
Слот 1: пусто
Слот 2: Название: Spear, Вес: 3 кг, Редкость: common, Урон: 25, Прочность: 100
Слот 3: пусто
```

---

### Шаг 4Б. Функции-конструкторы (ES5)

Классы `Item` и `Weapon` переписаны с использованием функций-конструкторов — старого способа создания объектов в JavaScript (до появления `class` в ES6).

Ключевые отличия от классов:
- Методы добавляются через `prototype`, а не внутри тела класса
- Наследование настраивается вручную: `ItemFn.call(this, ...)` и `Object.create(...)`

**Код:**

```js
function ItemFn(name, weight, rarity) {
  this.name   = name;
  this.weight = weight;
  this.rarity = rarity;
}

ItemFn.prototype.getInfo = function () {
  return `Название: ${this.name}, Вес: ${this.weight} кг, Редкость: ${this.rarity}`;
};

ItemFn.prototype.setWeight = function (newWeight) {
  this.weight = newWeight;
};

function WeaponFn(name, weight, rarity, damage, durability) {
  ItemFn.call(this, name, weight, rarity);
  this.damage     = damage;
  this.durability = durability;
}

WeaponFn.prototype = Object.create(ItemFn.prototype);
WeaponFn.prototype.constructor = WeaponFn;

WeaponFn.prototype.getInfo = function () {
  return `${ItemFn.prototype.getInfo.call(this)}, Урон: ${this.damage}, Прочность: ${this.durability}`;
};

WeaponFn.prototype.use = function () {
  if (this.durability <= 0) {
    console.log(`${this.name} сломано!`);
    return;
  }
  this.durability = this.durability - 10;
  console.log(`${this.name} использовано. Прочность: ${this.durability}`);
};

WeaponFn.prototype.repair = function () {
  this.durability = 100;
  console.log(`${this.name} отремонтировано. Прочность: ${this.durability}`);
};
```

**Тест:**

```js
const helmet = new ItemFn("Iron Helmet", 2.5, "common");
const mace   = new WeaponFn("Mace", 4.0, "rare", 35, 100);

console.log(helmet.getInfo());
console.log(mace.getInfo());
mace.use();
mace.repair();
```

**Вывод в консоль:**

```
Название: Iron Helmet, Вес: 2.5 кг, Редкость: common
Название: Mace, Вес: 4 кг, Редкость: rare, Урон: 35, Прочность: 100
Mace использовано. Прочность: 90
Mace отремонтировано. Прочность: 100
```

---

## Ответы на контрольные вопросы

**1. Какое значение имеет `this` в методах класса?**

`this` — это ссылка на тот объект, у которого был вызван метод. Например, если написать `sword.getInfo()`, то внутри метода `this` будет равно `sword`. Благодаря этому метод «знает», с данными какого именно объекта он работает.

**2. Как работает модификатор доступа `#` в JavaScript?**

Поля, объявленные с символом `#`, становятся приватными. Это значит, что их можно читать и изменять только внутри самого класса. Снаружи обратиться к ним не получится — JavaScript выдаст ошибку. Это называется инкапсуляцией.

Пример:
```js
class Example {
  #secret = 42;

  getSecret() {
    return this.#secret; // внутри класса — можно
  }
}

const e = new Example();
console.log(e.getSecret()); // 42
console.log(e.#secret);     // Ошибка! Снаружи нельзя
```

**3. В чём разница между классами и функциями-конструкторами?**

Функции-конструкторы — старый способ создания объектов (ES5), классы — новый (ES6). По сути они делают одно и то же, но классы удобнее писать и читать:

| | Классы (`class`) | Функции-конструкторы |
|---|---|---|
| Синтаксис | Современный, понятный | Старый, громоздкий |
| Наследование | `extends` и `super` | `call()` и `Object.create()` вручную |
| Вызов без `new` | Ошибка (защита) | Не вызовет ошибку (опасно) |
| Поднятие (hoisting) | Нет | Да |

Классы — это просто более удобный синтаксис поверх той же самой системы прототипов.

---

## Вывод

В ходе лабораторной работы были изучены:
- создание классов с полями и методами
- наследование классов с помощью `extends` и `super`
- переопределение методов родительского класса
- опциональная цепочка `?.` для безопасного доступа к свойствам
- функции-конструкторы как альтернатива классам (ES5-стиль)
- документирование кода с помощью JSDoc
