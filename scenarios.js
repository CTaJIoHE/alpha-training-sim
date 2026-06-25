const storyData = {
    // === ИСТОРИЯ 1: ИНТЕРНЕТ ===
    net_start: {
        title: "Опасность в сети", icon: "fa-wifi", color: "#4fc3f7",            
        speaker: "Аня", text: "Смотри! Мне ВКонтакте написал какой-то продюсер. Говорит, что ищет актрису для сериала. Но его страница кажется странной...",
        bg: "assets/img/bg_room.jpg", char: "assets/img/anya_confused.png",
        choices: [
            { text: "Давай проверим его страницу!", target: "net_minigame_fake", isError: false }
        ]
    },
    net_minigame_fake: { type: "minigame", gameType: "fake_profile", winTarget: "net_spam_attack" },
    net_spam_attack: {
        speaker: "Аня", text: "Точно! Это <span class='highlight-word' data-word='фейк'>фейк</span>. Я не стала ему отвечать, но теперь он начал присылать мне кучу <span class='highlight-word' data-word='спам'>спам</span>-ссылок без остановки!",
        bg: "assets/img/bg_room.jpg", char: "assets/img/anya_scared.png",
        choices: [
            { text: "Попробуй заблокировать его!", target: "net_minigame_spam", isError: false },
            { text: "Кликни по ссылке, вдруг там правда кино.", target: "net_bad_link", isError: true }
        ]
    },
    net_bad_link: { speaker: "Педагог", text: "ОШИБКА. Клик по неизвестной ссылке может загрузить <span class='highlight-word' data-word='вирус'>вирус</span>.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Нужно просто заблокировать", target: "net_minigame_spam", isError: false } ] },
    net_minigame_spam: { type: "minigame", gameType: "spam", winTarget: "net_hack_attempt", loseTarget: "net_spam_lose" },
    net_spam_lose: { speaker: "Педагог", text: "ОШИБКА. Ты не успел заблокировать, и он завалил тебя <span class='highlight-word' data-word='спам'>спамом</span>. Нужно действовать быстрее!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать еще раз", target: "net_minigame_spam", isError: true } ] },
    net_hack_attempt: {
        speaker: "Аня", text: "Фух, заблокировала. Но мне пришло СМС с кодом! Кто-то пытается зайти в мой <span class='highlight-word' data-word='аккаунт'>аккаунт</span>!",
        bg: "assets/img/bg_room.jpg", char: "assets/img/anya_scared.png",
        choices: [
            { text: "Ничего не делай, само пройдет.", target: "net_bad_ignore", isError: true },
            { text: "Срочно меняй пароль на сложный!", target: "net_minigame_pass", isError: false }
        ]
    },
    net_bad_ignore: { speaker: "Педагог", text: "ОШИБКА. Игнорировать взлом нельзя. Это <span class='highlight-word' data-word='мошенник'>мошенник</span>.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Сменить пароль", target: "net_minigame_pass", isError: false } ] },
    net_minigame_pass: { type: "minigame", gameType: "password", winTarget: "net_win" },
    net_win: { speaker: "Педагог", text: "Молодец! Ты вычислил <span class='highlight-word' data-word='фейк'>фейка</span>, заблокировал <span class='highlight-word' data-word='спам'>спам</span> и поставил надежный пароль. Аня в безопасности.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_smile.png", choices: [ { text: "Завершить историю", action: "end_story" } ] },

    // === ИСТОРИЯ 2: ДВОР ===
    conflict_start: {
        title: "Случай во дворе", icon: "fa-users", color: "#ff8a65",            
        speaker: "Максим", text: "Я шел из магазина, и дорогу мне перекрыли двое хулиганов из чужого района. Смотрят недобро.", // ИСПРАВЛЕНО НА "ДВОЕ"
        bg: "assets/img/bg_supermarket.jpg", 
        char: "assets/img/max_scared.png",
        choices: [
            { text: "Пройти молча мимо них.", target: "conflict_stop", isError: false },
            { text: "Громко спросить «Чё надо?!»", target: "conflict_bad_aggro", isError: true },
            { text: "Сразу развернуться и пойти другим путем.", target: "conflict_smart", isError: false }
        ]
    },
    conflict_bad_aggro: { speaker: "Педагог", text: "ОШИБКА. Агрессия только спровоцирует их. Тебя специально хотят вывести на эмоции.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Лучше попытаться пройти тихо", target: "conflict_stop", isError: false } ] },
    conflict_smart: { speaker: "Максим", text: "Я попытался обойти их, но они догнали и схватили меня за куртку.", bg: "assets/img/bg_supermarket.jpg", char: "assets/img/max_scared.png", choices: [ { text: "Слушать, что им нужно", target: "conflict_stop", isError: false } ] },
    conflict_stop: {
        speaker: "Максим", text: "Главный из них сказал: «Гони все деньги, что у тебя в карманах. Или мы тебя прямо здесь уделаем».",
        bg: "assets/img/bg_supermarket.jpg", char: "assets/img/max_scared.png",
        choices: [
            { text: "Отдать им все деньги из страха.", target: "conflict_bad_give", isError: true },
            { text: "Ударить первого и полезть в драку.", target: "conflict_bad_fight", isError: true },
            { text: "Сделать вид, что достаешь деньги, и резко побежать!", target: "conflict_minigame_run", isError: false },
            { text: "Предложить им свой телефон вместо денег.", target: "conflict_bad_give", isError: true }
        ]
    },
    conflict_bad_give: { speaker: "Педагог", text: "ОШИБКА. Если ты покажешь им, что готов платить, они сделают тебя своей постоянной жертвой.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Тогда надо бежать!", target: "conflict_minigame_run", isError: false } ] },
    conflict_bad_fight: { speaker: "Педагог", text: "ОШИБКА. Их двое, и они старше. Драка приведет к серьезным травмам.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Нужно бежать!", target: "conflict_minigame_run", isError: false } ] }, // ИСПРАВЛЕНО НА "ИХ ДВОЕ"
    conflict_minigame_run: { type: "minigame", gameType: "run", winTarget: "conflict_maze_intro", loseTarget: "conflict_run_lose" },
    conflict_run_lose: { speaker: "Педагог", text: "ОШИБКА. Они догнали тебя. Беги быстрее и зови на помощь!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать еще раз", target: "conflict_minigame_run", isError: true } ] },
    
    conflict_maze_intro: {
        speaker: "Максим", text: "Я оторвался! Но я забежал в чужие гаражи. Куда бежать дальше, чтобы выйти на свет к людям?",
        bg: "assets/img/bg_garages.jpg", 
        char: "assets/img/max_scared.png",
        choices: [ { text: "Найти путь", target: "conflict_minigame_maze", isError: false } ]
    },
    conflict_minigame_maze: { type: "minigame", gameType: "maze", winTarget: "conflict_dial_intro", loseTarget: "conflict_maze_lose" },
    conflict_maze_lose: { speaker: "Педагог", text: "ОШИБКА. Ты запутался и зашел в тупик. Тренируй память и ориентацию!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать снова", target: "conflict_minigame_maze", isError: true } ] },
    
    conflict_dial_intro: {
        speaker: "Максим", text: "Я вышел на освещенную улицу к магазину. Хулиганы отстали. Что делать теперь?",
        bg: "assets/img/bg_supermarket_empty.jpg", 
        char: "assets/img/max_scared.png",
        choices: [
            { text: "Пойти домой молча.", target: "conflict_bad_home", isError: true },
            { text: "Вызвать полицию!", target: "conflict_minigame_dial", isError: false }
        ]
    },
    conflict_bad_home: { speaker: "Педагог", text: "ОШИБКА. Хулиганы останутся безнаказанными и нападут на кого-то еще.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Вызвать полицию", target: "conflict_minigame_dial", isError: false } ] },
    conflict_minigame_dial: { type: "minigame", gameType: "dial", winTarget: "conflict_win" },
    conflict_win: { speaker: "Педагог", text: "Идеально! Ты убежал, нашел безопасный маршрут и вызвал полицию. Хулиганов поймают.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_smile.png", choices: [ { text: "Завершить историю", action: "end_story" } ] },

    // === ИСТОРИЯ 3: МАШИНА ===
    stranger_start: {
        title: "Машина у школы", icon: "fa-car", color: "#ba68c8",            
        speaker: "Денис", text: "Я стоял у ворот школы. Подъехала тонированная машина. Мужчина за рулем открыл окно и позвал меня.",
        bg: "assets/img/bg_school.jpg", char: "assets/img/max_scared.png",
        choices: [
            { text: "Подойти прямо к окну машины.", target: "stranger_bad_window", isError: true },
            { text: "Остаться на месте и спросить издалека.", target: "stranger_talk", isError: false },
            { text: "Сесть в машину, чтобы было лучше слышно.", target: "stranger_bad_in", isError: true }
        ]
    },
    stranger_bad_window: { speaker: "Педагог", text: "ОШИБКА. Подходить близко к машине нельзя — тебя могут силой затащить в салон за секунду.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Отойти на два шага", target: "stranger_talk", isError: false } ] },
    stranger_bad_in: { speaker: "Педагог", text: "КРИТИЧЕСКАЯ ОШИБКА. Садиться в чужую машину — это самое опасное, что можно сделать!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Выйти и отойти", target: "stranger_talk", isError: false } ] },
    stranger_talk: {
        speaker: "Денис", text: "Он просит показать, где ближайшая больница, и предлагает 500 рублей, если я сяду и покажу дорогу.",
        bg: "assets/img/bg_school.jpg", char: "assets/img/max_scared.png",
        choices: [
            { text: "Показать дорогу рукой, но не садиться.", target: "stranger_bad_help", isError: true },
            { text: "Согласиться, ведь он просит о помощи.", target: "stranger_bad_in", isError: true },
            { text: "Сказать «Я не знаю» и быстро уйти, запомнив номер.", target: "stranger_minigame_memory", isError: false }
        ]
    },
    stranger_bad_help: { speaker: "Педагог", text: "Взрослые НИКОГДА не должны просить помощи у детей. Если взрослый заблудился, он спросит другого взрослого. Это ловушка.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Нужно уходить и запомнить номер!", target: "stranger_minigame_memory", isError: false } ] },
    stranger_minigame_memory: { type: "minigame", gameType: "memory", winTarget: "stranger_qte_intro", loseTarget: "stranger_memory_lose" },
    stranger_memory_lose: { speaker: "Педагог", text: "Номер неверный. Постарайся запоминать лучше, это важно для безопасности.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать еще", target: "stranger_minigame_memory", isError: true } ] },
    stranger_qte_intro: {
        speaker: "Денис", text: "Я запомнил номер! Но мужчина вдруг открыл дверь, выскочил и попытался схватить меня за руку!",
        bg: "assets/img/bg_school.jpg", char: "assets/img/max_scared.png",
        choices: [ { text: "Увернуться!", target: "stranger_minigame_qte", isError: false } ]
    },
    stranger_minigame_qte: { type: "minigame", gameType: "qte", winTarget: "stranger_car_intro", loseTarget: "stranger_qte_lose" },
    stranger_qte_lose: { speaker: "Педагог", text: "ОШИБКА. Ты не успел отреагировать. Всегда держи дистанцию от чужаков!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать увернуться снова", target: "stranger_minigame_qte", isError: true } ] },
    stranger_car_intro: {
        speaker: "Денис", text: "Я увернулся и убежал к охраннику школы! Приехала полиция, они спрашивают, какого цвета была машина.",
        bg: "assets/img/bg_school_police.jpg", char: "assets/img/max_scared.png",
        choices: [ { text: "Опознать машину", target: "stranger_minigame_car", isError: false } ]
    },
    stranger_minigame_car: { type: "minigame", gameType: "car_lineup", winTarget: "stranger_win", loseTarget: "stranger_car_lose" },
    stranger_car_lose: { speaker: "Педагог", text: "ОШИБКА. Это не та машина. Детали очень важны!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Вспомнить лучше", target: "stranger_minigame_car", isError: true } ] },
    stranger_win: { speaker: "Педагог", text: "Супер! Ты запомнил номер, увернулся от захвата и опознал машину. Полиция уже в пути.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_smile.png", choices: [ { text: "Завершить историю", action: "end_story" } ] },

    // === ИСТОРИЯ 4: НАХОДКА ===
    find_start: {
        title: "Чужой телефон", icon: "fa-mobile-screen", color: "#aed581",            
        speaker: "Маша", text: "Я нашла на лавочке чей-то крутой телефон. Решила найти контакты владельца, но экран заблокирован <span class='highlight-word' data-word='пинкод'>пин-кодом</span>.",
        bg: "assets/img/bg_park.jpg", char: "assets/img/anya_confused.png",
        choices: [
            { text: "Забрать телефон себе домой.", target: "find_bad_steal", isError: true },
            { text: "Посмотреть на следы от пальцев и угадать ПИН.", target: "find_minigame_pin", isError: false }
        ]
    },
    find_bad_steal: { speaker: "Педагог", text: "ОШИБКА. Забрать чужое — это кража. Телефон отследят по <span class='highlight-word' data-word='геолокация'>геолокации</span>.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Я попытаюсь его вернуть", target: "find_minigame_pin", isError: false } ] },
    find_minigame_pin: { type: "minigame", gameType: "pincode", winTarget: "find_phone_intro", loseTarget: "find_pin_lose" },
    find_pin_lose: { speaker: "Педагог", text: "ОШИБКА. Пин-код неверный. Посмотри на заляпанные цифры (1, 3, 7, 9).", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать еще", target: "find_minigame_pin", isError: true } ] },
    find_phone_intro: {
        speaker: "Маша", text: "Получилось! Я разблокировала телефон. Какое приложение мне открыть, чтобы найти владельца, не нарушая закон?",
        bg: "assets/img/bg_park.jpg", char: "assets/img/anya_confused.png",
        choices: [ { text: "Выбрать приложение", target: "find_minigame_phone", isError: false } ]
    },
    find_minigame_phone: { type: "minigame", gameType: "phone", winTarget: "find_phrase_intro", loseTarget: "find_phone_lose" },
    find_phone_lose: { speaker: "Педагог", text: "ОШИБКА. Лазить в чужих фото, играх или браузере — это нарушение личных границ. Ищи Контакты!", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Искать дальше", target: "find_minigame_phone", isError: true } ] },
    find_phrase_intro: {
        speaker: "Маша", text: "Я открыла контакты и нажала вызов на номер 'Мама'. Она берет трубку и взволнованно кричит 'Алло?!'. Что мне сказать?",
        bg: "assets/img/bg_park.jpg", char: "assets/img/anya_confused.png",
        choices: [ { text: "Собрать фразу", target: "find_minigame_phrase", isError: false } ]
    },
    find_minigame_phrase: { type: "minigame", gameType: "phrase", winTarget: "find_win", loseTarget: "find_phrase_lose" },
    find_phrase_lose: { speaker: "Педагог", text: "ОШИБКА. Фраза звучит странно или грубо. Составь вежливо: Здравствуйте — я нашла — ваш телефон.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_strict.png", choices: [ { text: "Попробовать еще", target: "find_minigame_phrase", isError: true } ] },
    find_win: { speaker: "Педагог", text: "Идеально! Ты разблокировала телефон, нашла контакты и вежливо поговорила. Вахтер парка передал телефон маме.", bg: "assets/img/bg_office.jpg", char: "assets/img/teacher_smile.png", choices: [ { text: "Завершить историю", action: "end_story" } ] }
};

const startingNodes = ['net_start', 'conflict_start', 'stranger_start', 'find_start'];