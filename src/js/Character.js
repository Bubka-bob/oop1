
class Character {
    constructor(name, type) {
        if (!this.validateName(name)) throw new Error("Имя должно содержать от 2 до 10 символов");
        if (!this.isValidType(type)) throw new Error(`Тип ${type} недопустим`);
        
        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
         this.attack = 0; // Начальное значение атаки (будет установлено в наследнике)
        this.defence = 0; // Начальное значение защиты (будет установлено в наследнике)
    }
    
    validateName(name) {
        return typeof name === 'string' && name.length >= 2 && name.length <= 10;
    }
    
    isValidType(type) {
        const validTypes = ['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'];
        return validTypes.includes(type);
    }

    levelUp() {
    if (this.health === 0) {
        throw new Error('Нельзя повысить уровень мёртвого персонажа.');
    }
    
    this.level++;
    this.attack *= 1.2;
    this.defence *= 1.2;
    this.health = 100;
}

    
    
    damage(points) {
    if (typeof points !== 'number') {
        throw new Error('Неверный тип аргумента: количество повреждений должно быть числом.');
    }

    // Вычисляем реальную потерю здоровья с учетом защиты
    this.health -= points * (1 - this.defence / 100);

    // Если здоровье стало отрицательным или равно нулю, ставим его в 0
    if (this.health <= 0) {
        this.health = 0;
    }
}
}


module.exports = Character;