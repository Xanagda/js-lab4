// ============================================
// Лабораторная работа №4
// Продвинутые объекты в JavaScript
// ============================================


// ============================================
// ШАГ 1 — Класс Item (предмет)
// ============================================

/**
 * Класс Item — обычный предмет в инвентаре.
 */
class Item {
  /**
   * @param {string} name   - название предмета
   * @param {number} weight - вес предмета
   * @param {string} rarity - редкость предмета
   */
  constructor(name, weight, rarity) {
    this.name   = name;
    this.weight = weight;
    this.rarity = rarity;
  }

  /**
   * Возвращает строку с информацией о предмете.
   * @returns {string}
   */
  getInfo() {
    return `Название: ${this.name}, Вес: ${this.weight} кг, Редкость: ${this.rarity}`;
  }

  /**
   * Изменяет вес предмета.
   * @param {number} newWeight - новый вес
   */
  setWeight(newWeight) {
    this.weight = newWeight;
  }
}

// --- Тест Item ---
const sword = new Item("Steel Sword", 3.5, "rare");
console.log(sword.getInfo());
// Название: Steel Sword, Вес: 3.5 кг, Редкость: rare

sword.setWeight(4.0);
console.log(sword.getInfo());
// Название: Steel Sword, Вес: 4 кг, Редкость: rare


// ============================================
// ШАГ 2 — Класс Weapon (оружие)
// ============================================

/**
 * Класс Weapon — оружие, расширяет Item.
 * Добавляет урон и прочность.
 */
class Weapon extends Item {
  /**
   * @param {string} name       - название оружия
   * @param {number} weight     - вес оружия
   * @param {string} rarity     - редкость оружия
   * @param {number} damage     - урон оружия
   * @param {number} durability - прочность (0–100)
   */
  constructor(name, weight, rarity, damage, durability) {
    super(name, weight, rarity); // вызываем конструктор родителя (Item)
    this.damage     = damage;
    this.durability = durability;
  }

  /**
   * Возвращает информацию об оружии.
   * @returns {string}
   */
  getInfo() {
    return `${super.getInfo()}, Урон: ${this.damage}, Прочность: ${this.durability}`;
  }

  /**
   * Использует оружие — уменьшает прочность на 10.
   * Если прочность уже 0 — использовать нельзя.
   */
  use() {
    if (this.durability <= 0) {
      console.log(`${this.name} сломано, нужен ремонт!`);
      return;
    }
    this.durability = this.durability - 10;
    console.log(`${this.name} использовано. Прочность: ${this.durability}`);
  }

  /**
   * Ремонтирует оружие — восстанавливает прочность до 100.
   */
  repair() {
    this.durability = 100;
    console.log(`${this.name} отремонтировано. Прочность: ${this.durability}`);
  }
}

// --- Тест Weapon ---
console.log("---");

const bow = new Weapon("Longbow", 2.0, "uncommon", 15, 100);
console.log(bow.getInfo());
// Название: Longbow, Вес: 2 кг, Редкость: uncommon, Урон: 15, Прочность: 100

bow.use();   // Прочность: 90
bow.use();   // Прочность: 80
console.log(bow.durability); // 80

bow.repair();
console.log(bow.durability); // 100


// ============================================
// ШАГ 3 — Несколько объектов
// ============================================

console.log("---");

const potion = new Item("Health Potion", 0.3, "common");
const axe    = new Weapon("Battle Axe", 5.0, "legendary", 80, 100);
const dagger = new Weapon("Dagger", 0.8, "uncommon", 20, 30);

console.log(potion.getInfo());
console.log(axe.getInfo());
console.log(dagger.getInfo());

axe.use();
axe.use();

// Доламываем кинжал
dagger.use(); // 20
dagger.use(); // 10
dagger.use(); // 0
dagger.use(); // сломан


// ============================================
// ШАГ 4А — Опциональная цепочка (?.)
// ============================================

console.log("---");

// Иногда в инвентаре слот может быть пустым (null)
const inventory = [
  new Item("Shield", 4.0, "rare"),
  null,
  new Weapon("Spear", 3.0, "common", 25, 100),
  null,
];

// Без ?. была бы ошибка: Cannot read properties of null
// С ?. — если объект null, просто вернёт undefined
for (let i = 0; i < inventory.length; i++) {
  const info = inventory[i]?.getInfo();

  if (info) {
    console.log(`Слот ${i}: ${info}`);
  } else {
    console.log(`Слот ${i}: пусто`);
  }
}


// ============================================
// ШАГ 4Б — Функции-конструкторы (старый стиль ES5)
// ============================================

console.log("---");

/**
 * Функция-конструктор Item (аналог класса Item).
 * @param {string} name   - название
 * @param {number} weight - вес
 * @param {string} rarity - редкость
 */
function ItemFn(name, weight, rarity) {
  this.name   = name;
  this.weight = weight;
  this.rarity = rarity;
}

/** Метод getInfo для ItemFn */
ItemFn.prototype.getInfo = function () {
  return `Название: ${this.name}, Вес: ${this.weight} кг, Редкость: ${this.rarity}`;
};

/** Метод setWeight для ItemFn */
ItemFn.prototype.setWeight = function (newWeight) {
  this.weight = newWeight;
};

/**
 * Функция-конструктор Weapon (аналог класса Weapon).
 * @param {string} name       - название
 * @param {number} weight     - вес
 * @param {string} rarity     - редкость
 * @param {number} damage     - урон
 * @param {number} durability - прочность
 */
function WeaponFn(name, weight, rarity, damage, durability) {
  ItemFn.call(this, name, weight, rarity); // наследуем поля от ItemFn
  this.damage     = damage;
  this.durability = durability;
}

// Настраиваем наследование методов
WeaponFn.prototype = Object.create(ItemFn.prototype);
WeaponFn.prototype.constructor = WeaponFn;

/** Метод getInfo для WeaponFn */
WeaponFn.prototype.getInfo = function () {
  return `${ItemFn.prototype.getInfo.call(this)}, Урон: ${this.damage}, Прочность: ${this.durability}`;
};

/** Метод use для WeaponFn */
WeaponFn.prototype.use = function () {
  if (this.durability <= 0) {
    console.log(`${this.name} сломано!`);
    return;
  }
  this.durability = this.durability - 10;
  console.log(`${this.name} использовано. Прочность: ${this.durability}`);
};

/** Метод repair для WeaponFn */
WeaponFn.prototype.repair = function () {
  this.durability = 100;
  console.log(`${this.name} отремонтировано. Прочность: ${this.durability}`);
};

// --- Тест функций-конструкторов ---
const helmet  = new ItemFn("Iron Helmet", 2.5, "common");
const mace    = new WeaponFn("Mace", 4.0, "rare", 35, 100);

console.log(helmet.getInfo());
console.log(mace.getInfo());

mace.use();
mace.repair();


// ============================================
// ОТВЕТЫ НА КОНТРОЛЬНЫЕ ВОПРОСЫ
// ============================================

/*
  Вопрос 1: Какое значение имеет this в методах класса?

  this — это ссылка на тот объект, у которого вызвали метод.
  Например:
    const sword = new Item("Sword", 3, "rare");
    sword.getInfo(); // внутри метода this === sword
  Так метод "знает", к какому именно объекту он обращается.


  Вопрос 2: Как работает модификатор # в JavaScript?

  Поля с # становятся приватными — их можно читать и менять
  только внутри самого класса. Снаружи они недоступны.
  Пример:
    class Example {
      #secret = 42;          // приватное поле
      getSecret() {
        return this.#secret; // внутри класса — можно
      }
    }
    const e = new Example();
    console.log(e.#secret);  // ОШИБКА — снаружи нельзя


  Вопрос 3: В чём разница между классами и функциями-конструкторами?

  Функции-конструкторы — старый способ (ES5), классы — новый (ES6).
  Классы удобнее читать и писать, особенно при наследовании:
    - В классах пишем extends и super — всё понятно.
    - В функциях-конструкторах надо вручную настраивать прототипы.
  По сути они делают одно и то же, классы — это просто
  более удобный синтаксис поверх той же прототипной системы.
*/