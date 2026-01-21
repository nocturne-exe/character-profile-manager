const character = {
  name: "Nocturne",
  level: 1,
  charClass: "Rogue",
  stats: {
    hp: 100,
    mana: 100,
    gold: 100,
  },
  inventory: [],

  levelUp: function () {
    this.level = this.level + 1;
    return this.level;
  },
  addItemToInventory: function (item) {
    this.inventory.push(item);
    return this.inventory;
  },
  deleteItemFromInventory: function (item) {
    const index = this.inventory.indexOf(item);
    if (index !== -1) {
      this.inventory.splice(index, 1);
    }
  },
  showInfo: function () {
    console.log(
      `Character name - ${this.name} ,level = ${this.level} , hero class - ${this.charClass}. \n Currrent stats: HP - ${this.stats.hp}, mana - ${this.stats.mana}.`,
    );
  },
};

character.levelUp();
character.addItemToInventory("Iron Sword");
character.addItemToInventory("Wood Shield");
character.addItemToInventory("Scout Bow");
console.log(character.inventory);
character.deleteItemFromInventory("Wood Shield");
console.log(character.inventory);
character.showInfo();
