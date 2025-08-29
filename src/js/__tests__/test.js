const { Character, Bowman, Swordsman, Magician } = require('../../index'); 

describe('Класс Character и его методы', () => {
    describe('Методы класса Character', () => {
        it('метод levelUp должен повышать уровень, увеличивать атаку и защиту, восстанавливать здоровье', () => {
            const bowman = new Bowman('Legolas');
            bowman.levelUp();
            expect(bowman.level).toBe(2);
            expect(bowman.attack).toBeCloseTo(30); // Атаку повысили на 20%
            expect(bowman.defence).toBeCloseTo(30); // Защиту повысили на 20%
            expect(bowman.health).toBe(100); // Здоровье восстановилось до 100
        });

        it('метод levelUp должен выбросить ошибку, если персонаж мёртвый', () => {
            const deadBowman = new Bowman('D.Legol');
            deadBowman.damage(135); // Наносим сильнейший урон
            expect(deadBowman.health).toBe(0); // Убеждаемся, что персонаж мёртв
            expect(() => deadBowman.levelUp()).toThrow('Нельзя повысить уровень мёртвого персонажа.');
        });

        it('метод damage уменьшает здоровье персонажа', () => {
            const bowman = new Bowman('Legolas');
            bowman.damage(50); // Наносим урон
            expect(bowman.health).toBeLessThanOrEqual(100); // Здоровье уменьшится
        });

        it('метод damage сохраняет минимальное значение здоровья (>= 0)', () => {
            const bowman = new Bowman('Legolas');
            bowman.damage(150); // Наносим чрезмерный урон
            expect(bowman.health).toBe(0); // Минимальное значение здоровья
        });

        it('метод damage проверяет тип передаваемого параметра', () => {
            const bowman = new Bowman('Legolas');
            expect(() => bowman.damage('invalid')) // Передача нечислового параметра
        .toThrow('Неверный тип аргумента: количество повреждений должно быть числом.');
        });
    });

    describe('Тестирование других классов', () => {
        it('Bowman должен иметь начальные характеристики', () => {
            const bowman = new Bowman('Legolas');
            expect(bowman.type).toBe('Bowman');
            expect(bowman.attack).toBe(25);
            expect(bowman.defence).toBe(25);
        });

        it('Swordsman должен иметь начальные характеристики', () => {
            const swordsman = new Swordsman('Aragorn');
            expect(swordsman.type).toBe('Swordsman');
            expect(swordsman.attack).toBe(40);
            expect(swordsman.defence).toBe(10);
        });

        it('Magician должен иметь начальные характеристики', () => {
            const magician = new Magician('Gandalf');
            expect(magician.type).toBe('Magician');
            expect(magician.attack).toBe(10);
            expect(magician.defence).toBe(40);
        });
    });
});