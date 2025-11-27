const users = [
    { firstname: 'Іван', lastname: 'Петренко', score: 85 },
    { firstname: 'Марія', lastname: 'Коваленко', score: 92 },
    { firstname: 'Олексій', lastname: 'Шевченко', score: 78 },
    { firstname: 'Анна', lastname: 'Бондаренко', score: 95 },
    { firstname: 'Дмитро', lastname: 'Ткаченко', score: 88 },
    { firstname: 'Олена', lastname: 'Мельник', score: 91 },
    { firstname: 'Сергій', lastname: 'Кравченко', score: 76 },
    { firstname: 'Наталія', lastname: 'Захарчук', score: 89 },
    { firstname: 'Андрій', lastname: 'Лисенко', score: 82 },
    { firstname: 'Тетяна', lastname: 'Савченко', score: 94 },
    { firstname: 'Віктор', lastname: 'Романенко', score: 80 },
    { firstname: 'Юлія', lastname: 'Павленко', score: 87 },
    { firstname: 'Ігор', lastname: 'Василенко', score: 79 },
    { firstname: 'Оксана', lastname: 'Гончаренко', score: 93 },
    { firstname: 'Валерій', lastname: 'Яременко', score: 84 },
    { firstname: 'Світлана', lastname: 'Демченко', score: 90 },
    { firstname: 'Михайло', lastname: 'Грищенко', score: 77 },
    { firstname: 'Ірина', lastname: 'Волошин', score: 86 },
    { firstname: 'Роман', lastname: 'Литвиненко', score: 81 },
    { firstname: 'Катерина', lastname: 'Панченко', score: 96 }
];

function fetchUsers() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const shuffled = [...users].sort(() => 0.5 - Math.random());
            resolve(shuffled.slice(0, 10));
        }, 1000);
    });
}

function getNewUsers() {
    return users.slice(0, 5);
}
