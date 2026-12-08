if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

const translations = {
    en: {
        btn: "EN",
        subtitle1: "HANDCRAFTING",
        subtitle2: "THE LEGEND",
        "history-title": "THE MACHINE THAT CHANGED HISTORY",
        "history-p1": "Patented in 1918 by German engineer Arthur Scherbius, the Enigma machine was originally intended for commercial cryptography. However, it soon became the cornerstone of military communications for the German forces during World War II.",
        "history-p2": "Its complexity was unprecedented, utilizing a system of rotating wheels (rotors) to scramble messages into billions of potential configurations. It was considered \"unbreakable\" until the monumental efforts of three Polish mathematicians, Marian Rejewski, Jerzy Różycki, and Henryk Zygalski and later Alan Turing and his team at Bletchley Park changed the course of the war.",
        "project-title": "HANDCRAFTING THE LEGEND: MY PHYSICAL MODEL",
        "project-p1": "While many Enigma replicas exist across the globe, most rely on modern microchips or microcontrollers. I set out to build something different: a purely mechanical and electrical model that remains strictly faithful to the original engineering, crafted from wood and analog components.",
        "project-p2": "There is no Arduino, Raspberry Pi, or any digital logic inside this machine. Every electrical path and rotor movement is entirely mechanical. Replicating this tactile logic required months of precision work, manually soldering every connection to mirror the authentic 1940s technology.",
        "project-p3": "This journey was a labor of love, and today the physical model is fully operational and mimics the original machine's behavior perfectly. Below you will find a digital simulator as a tribute to that mechanical build—connecting the physical wood and wires to the modern screen.",
        "simulator-title": "ENIGMA CIPHER SIMULATOR",
        "label-ring": "Ring",
        "label-pos": "Pos",
        "copy-btn": "Copy",
        "copied-btn": "Copied",
        "clear-btn": "Clear",
        "reset-btn": "Reset Settings",
        "footer-text": "WOODEN ENIGMA CIPHER MACHINE • HISTORICAL SIMULATOR",
        "link-home": "Home",
        "link-history": "History",
        "link-project": "Project",
        "link-gallery": "Gallery",
        "link-simulator": "Simulator",
        "link-order": "Order",
        "link-partners": "Partners",
        "partners-title": "PARTNERS",
        "partner-cse-loc": "Poznań, Poland",
        "order-title": "OWN A PIECE OF HISTORY",
        "order-intro": "Each wooden Enigma machine is built to order by hand in small batches. You can reserve one directly with me for the best terms, or order through my official Etsy shop.",
        "order-direct-badge": "RECOMMENDED • DIRECT",
        "order-direct-title": "DIRECT FROM THE MAKER",
        "order-direct-desc": "Working directly is the best way to commission your machine. No marketplace fees, direct communication throughout the build, and room for personal customization.",
        "order-direct-perk1": "Better price without platform commissions",
        "order-direct-perk2": "Custom engraving & build preferences",
        "order-direct-perk3": "Direct updates & personal shipping arrangement",
        "order-direct-cta": "INQUIRE BY EMAIL",
        "order-etsy-badge": "MARKETPLACE",
        "order-etsy-title": "ORDER ON ETSY",
        "order-etsy-desc": "Prefer standard online checkout? My replicas are also listed in my official ScienceStory shop on Etsy with built-in marketplace checkout.",
        "order-etsy-perk1": "Standard Etsy checkout & buyer protection",
        "order-etsy-perk2": "View current listings & shop reviews",
        "order-etsy-perk3": "International shipping via Etsy",
        "order-etsy-cta": "VISIT SCIENCESTORY ON ETSY",
        "gallery-title": "GALLERY",
        "filter-all": "All",
        "filter-exterior": "Exterior",
        "filter-mechanics": "Mechanics",
        "filter-action": "In Action",
        "cap-1": "Finished wooden Enigma under a desk lamp",
        "cap-2": "Open rotor bay with three active wheels",
        "cap-3": "Encrypting a message on the mechanical keyboard",
        "cap-4": "Complete set of five handcrafted wooden rotors",
        "cap-5": "Front Steckerbrett plugboard with patch cables",
        "cap-6": "Open wooden carrying case with engraved front lid",
        "cap-7": "Internal spindle, reflector contacts, and wooden gears",
        "cap-8": "Close-up of the QWERTZ keyboard and glowing lampboard",
        "cap-9": "Bare wooden chassis with analog plugboard wiring",
        "cap-10": "Custom wooden enclosure with hinged lid",
        "cap-11": "Testing tactile key travel and mechanical stepping",
        "cap-12": "Desk setup with spare rotors ready for swapping",
        "gallery-credit": "Photos taken at the Enigma Cipher Centre (Centrum Szyfrów Enigma) in Poznań.",
        "link-instagram": "Instagram",
        "link-contact": "Contact",
        "contacts-title": "CONTACTS",
        "contacts-p": "Want to know more about Enigma? Follow my Instagram or write me an email.",
        "label-email": "EMAIL",
        "label-github": "GITHUB",
        "label-linkedin": "LINKEDIN",
        "label-instagram": "INSTAGRAM"
    },
    uk: {
        btn: "UK",
        subtitle1: "ВІДТВОРЕННЯ",
        subtitle2: "ЛЕГЕНДИ",
        "history-title": "МАШИНА, ЩО ЗМІНИЛА ІСТОРІЮ",
        "history-p1": "Запатентована в 1918 році німецьким інженером Артуром Шербіусом, машина «Енігма» спочатку призначалася для комерційної криптографії. Однак незабаром вона стала наріжним каменем військового зв'язку німецьких військ під час Другої світової війни.",
        "history-p2": "Її складність була безпрецедентною. Вона використовувала систему обертових коліс (роторів) для шифрування повідомлень у мільярди потенційних конфігурацій. Вона вважалася «незламною», поки монументальні зусилля трьох польських математиків — Мар'яна Реєвського, Єжи Рожицького та Генрика Зигальського, а згодом Алана Т'юрінга та його команди в Блетчлі-Парку не змінили хід війни.",
        "project-title": "ВІДТВОРЕННЯ ЛЕГЕНДИ: МОЯ МЕХАНІЧНА МОДЕЛЬ",
        "project-p1": "Хоча у світі існує багато реплік «Енігми», більшість із них базуються на сучасних мікрочіпах. Я ж поставив собі за мету створити дещо інше: суто механічну та електричну модель, що залишається суворо вірною оригінальній інженерії, виготовлену з дерева та аналогових компонентів.",
        "project-p2": "Всередині цієї машини немає ні Arduino, ні Raspberry Pi, ні будь-якої іншої цифрової логіки. Кожен шлях електричного сигналу та рух ротора є повністю механічними. Відтворення цієї тактильної логіки вимагало місяців точної роботи, паяння кожного з’єднання вручну, щоб відобразити автентичні технології 1940-х років.",
        "project-p3": "Ця подорож була справою всього життя, і сьогодні механічна модель повністю справна і бездоганно імітує поведінку оригінальної машини. Нижче ви знайдете цифровий симулятор як данину цій механічній конструкції — зв’язок справжнього дерева та дротів із сучасним екраном.",
        "simulator-title": "СИМУЛЯТОР ШИФРУВАЛЬНИКА ЕНІГМИ",
        "label-ring": "Кільце",
        "label-pos": "Поз.",
        "copy-btn": "Копіювати",
        "copied-btn": "Скопійовано",
        "clear-btn": "Очистити",
        "reset-btn": "Скинути налаштування",
        "footer-text": "ДЕРЕВ'ЯНА МАШИНА ЕНІГМА • ІСТОРИЧНИЙ СИМУЛЯТОР",
        "link-home": "Головна",
        "link-history": "Історія",
        "link-project": "Проект",
        "link-gallery": "Галерея",
        "link-simulator": "Симулятор",
        "link-order": "Замовити",
        "link-partners": "Партнери",
        "partners-title": "ПАРТНЕРИ",
        "partner-cse-loc": "Познань, Польща",
        "order-title": "ПРИДБАТИ ВЛАСНУ ЕНІГМУ",
        "order-intro": "Кожна дерев'яна машина «Енігма» виготовляється вручну на замовлення в обмеженій кількості. Ви можете замовити її напряму в мене на найкращих умовах або оформити покупку через мій магазин на Etsy.",
        "order-direct-badge": "РЕКОМЕНДОВАНО • НАПРЯМУ",
        "order-direct-title": "НАПРЯМУ ВІД МАЙСТРА",
        "order-direct-desc": "Пряме звернення — найвигідніший і найзручніший спосіб замовити машину. Без комісій маркетплейсів, із живим спілкуванням під час виготовлення та можливістю персоналізації.",
        "order-direct-perk1": "Вигідніша ціна без комісій майданчиків",
        "order-direct-perk2": "Індивідуальне гравіювання та побажання до збірки",
        "order-direct-perk3": "Прямі оновлення процесу та узгодження доставки",
        "order-direct-cta": "НАПИСАТИ НА ПОШТУ",
        "order-etsy-badge": "МАРКЕТПЛЕЙС",
        "order-etsy-title": "ЗАМОВИТИ НА ETSY",
        "order-etsy-desc": "Віддаєте перевагу стандартному онлайн-замовленню? Мої репліки також представлені в офіційному магазині ScienceStory на Etsy.",
        "order-etsy-perk1": "Стандартна оплата та захист покупця Etsy",
        "order-etsy-perk2": "Актуальні оголошення та відгуки покупців",
        "order-etsy-perk3": "Міжнародна доставка через платформу Etsy",
        "order-etsy-cta": "ВІДКРИТИ SCIENCESTORY НА ETSY",
        "gallery-title": "ГАЛЕРЕЯ",
        "filter-all": "Усі",
        "filter-exterior": "Корпус",
        "filter-mechanics": "Механіка",
        "filter-action": "В роботі",
        "cap-1": "Готова дерев'яна Енігма під настільною лампою",
        "cap-2": "Відкритий відсік роторів із трьома колесами на осі",
        "cap-3": "Шифрування повідомлення на механічній клавіатурі",
        "cap-4": "Повний комплект із п'яти дерев'яних роторів ручної роботи",
        "cap-5": "Передня комутаційна панель (Steckerbrett) із проводами",
        "cap-6": "Відкритий дерев'яний футляр із гравіюванням на кришці",
        "cap-7": "Внутрішня вісь, контакти рефлектора та дерев'яні шестерні",
        "cap-8": "Крупний план клавіатури QWERTZ та підсвіченої панелі ламп",
        "cap-9": "Корпус без футляра з аналоговою розводкою комутаційної панелі",
        "cap-10": "Дерев'яний футляр ручної роботи з відкидною кришкою",
        "cap-11": "Перевірка ходу клавіш і механічного крокування роторів",
        "cap-12": "Робочий стіл із запасними роторами для швидкої заміни",
        "gallery-credit": "Фотографії зроблено в музеї «Центр шифрів Енігма» (Centrum Szyfrów Enigma) у Познані.",
        "link-instagram": "Інстаграм",
        "link-contact": "Зв'язок",
        "contacts-title": "ЗВ'ЯЗОК",
        "contacts-p": "Хочете дізнатися більше про Енігму? Підписуйтесь на мій Instagram або напишіть мені на пошту.",
        "label-email": "ПОШТА",
        "label-github": "GITHUB",
        "label-linkedin": "LINKEDIN",
        "label-instagram": "INSTAGRAM"
    },
    pl: {
        btn: "PL",
        subtitle1: "ODTWORZENIE",
        subtitle2: "LEGENDY",
        "history-title": "MASZYNA, KTÓRA ZMIENIŁA HISTORIĘ",
        "history-p1": "Opatentowana w 1918 roku przez niemieckiego inżyniera Arthura Scherbiusa, maszyna Enigma była pierwotnie przeznaczona do celów komercyjnych. Jednak wkrótce stała się kamieniem węgielnym komunikacji wojskowej sił niemieckich podczas II wojny światowej.",
        "history-p2": "Jej złożoność była bezprecedensowa, wykorzystywała system obracających się kół (wirników) do szyfrowania wiadomości w miliardy potencjalnych konfiguracji. Uważano ją za „nie do złamania”, dopóki monumentalny wysiłek trzech polskich matematyków: Mariana Rejewskiego, Jerzego Różyckiego i Henryka Zygalskiego, a później Alana Turinga i jego zespołu w Bletchley Park, nie zmienił biegu wojny.",
        "project-title": "ODTWORZENIE LEGENDY: MÓJ MODEL MECHANICZNY",
        "project-p1": "Chociaż na całym świecie istnieje wiele replik Enigmy, większość z nich opiera się na nowoczesnych mikroprocesorach. Ja postanowiłem zbudować coś innego: czysto mechaniczny i elektryczny model, który pozostaje ściśle wierny oryginalnej inżynierii, wykonany z drewna i komponentów analogowych.",
        "project-p2": "Wewnątrz tej maszyny nie ma Arduino, Raspberry Pi ani żadnej logiki cyfrowej. Każda ścieżka elektryczna i ruch wirnika są całkowicie mechaniczne. Odtworzenie tej taktylnej logiki wymagało miesięcy precyzyjnej pracy, ręcznego lutowania każdego połączenia, aby odzwierciedlić autentyczną technologię z lat 40. XX wieku.",
        "project-p3": "Ta podróż była dziełem pasji i dziś model mechaniczny jest w pełni sprawny i idealnie naśladuje zachowanie oryginalnej maszyny. Poniżej znajduje się cyfrowy symulator jako hołd dla tej mechanicznej konstrukcji — łączący fizyczne drewno i przewody z nowoczesnym ekranem.",
        "simulator-title": "SYMULATOR SZYFROWANIA ENIGMY",
        "label-ring": "Pierścień",
        "label-pos": "Poz.",
        "copy-btn": "Kopiuj",
        "copied-btn": "Skopiowano",
        "clear-btn": "Wyczyść",
        "reset-btn": "Resetuj ustawienia",
        "footer-text": "DREWNIANA MASZYNA ENIGMA • SYMULATOR HISTORYCZNY",
        "link-home": "Strona Główna",
        "link-history": "Historia",
        "link-project": "Projekt",
        "link-gallery": "Galeria",
        "link-simulator": "Symulator",
        "link-order": "Zamów",
        "link-partners": "Partnerzy",
        "partners-title": "PARTNERZY",
        "partner-cse-loc": "Poznań, Polska",
        "order-title": "ZAMÓW WŁASNĄ ENIGMĘ",
        "order-intro": "Każda drewniana maszyna Enigma powstaje ręcznie na zamówienie w krótkich seriach. Możesz zamówić ją bezpośrednio u mnie na najlepszych warunkach lub skorzystać z mojego oficjalnego sklepu na Etsy.",
        "order-direct-badge": "POLECANE • BEZPOŚREDNIO",
        "order-direct-title": "BEZPOŚREDNIO OD TWÓRCY",
        "order-direct-desc": "Bezpośredni kontakt to najlepszy sposób na zamówienie własnego egzemplarza. Bez prowizji platform, z osobistym kontaktem na każdym etapie budowy i możliwością personalizacji.",
        "order-direct-perk1": "Korzystniejsza cena bez prowizji pośredników",
        "order-direct-perk2": "Indywidualny grawer i personalizacja wykonania",
        "order-direct-perk3": "Bezpośrednie aktualizacje i indywidualna wysyłka",
        "order-direct-cta": "NAPISZ E-MAIL",
        "order-etsy-badge": "PLATFORMA",
        "order-etsy-title": "ZAMÓW NA ETSY",
        "order-etsy-desc": "Wolisz standardowe zakupy online? Moje repliki są również dostępne w oficjalnym sklepie ScienceStory na Etsy.",
        "order-etsy-perk1": "Standardowa płatność i ochrona kupującego Etsy",
        "order-etsy-perk2": "Aktualne oferty i opinie klientów",
        "order-etsy-perk3": "Wysyłka międzynarodowa przez Etsy",
        "order-etsy-cta": "ODWIEDŹ SCIENCESTORY NA ETSY",
        "gallery-title": "GALERIA",
        "filter-all": "Wszystkie",
        "filter-exterior": "Obudowa",
        "filter-mechanics": "Mechanika",
        "filter-action": "W działaniu",
        "cap-1": "Gotowa drewniana Enigma pod lampą biurkową",
        "cap-2": "Otwarta komora wirników z trzema aktywnymi kołami",
        "cap-3": "Szyfrowanie wiadomości na mechanicznej klawiaturze",
        "cap-4": "Komplet pięciu ręcznie wykonanych drewnianych wirników",
        "cap-5": "Przednia łącznica wtyczkowa (Steckerbrett) z kablami",
        "cap-6": "Otwarta drewniana skrzynka z grawerowaną przednią pokrywą",
        "cap-7": "Wewnętrzna oś, styki bębna odwracającego i drewniane zębatki",
        "cap-8": "Zbliżenie klawiatury QWERTZ i podświetlanej tablicy lampek",
        "cap-9": "Drewniany korpus bez skrzynki z analogowym okablowaniem",
        "cap-10": "Drewniana obudowa na zawiasach wykonana na zamówienie",
        "cap-11": "Testowanie skoku klawiszy i mechanicznego obrotu wirników",
        "cap-12": "Stanowisko na biurku z zapasowymi wirnikami do wymiany",
        "gallery-credit": "Zdjęcia wykonano w Centrum Szyfrów Enigma w Poznaniu.",
        "link-instagram": "Instagram",
        "link-contact": "Kontakt",
        "contacts-title": "KOMUNIKACJA",
        "contacts-p": "Chcesz dowiedzieć się więcej o Enigmie? Obserwuj mój Instagram lub napisz do mnie e-mail.",
        "label-email": "EMAIL",
        "label-github": "GITHUB",
        "label-linkedin": "LINKEDIN",
        "label-instagram": "INSTAGRAM"
    }
};

let currentLang = 'en';

// Historical Rotor Database
const rotorInventory = [
    { name: "I", wiring: [4, 10, 12, 5, 11, 6, 3, 16, 21, 25, 13, 19, 14, 22, 24, 7, 23, 20, 18, 15, 0, 8, 1, 17, 2, 9], defaultTurnover: 16 }, // Q
    { name: "II", wiring: [0, 9, 3, 10, 18, 8, 17, 20, 23, 1, 11, 7, 22, 19, 12, 2, 16, 6, 25, 13, 15, 24, 5, 21, 14, 4], defaultTurnover: 4 },  // E
    { name: "III", wiring: [1, 3, 5, 7, 9, 11, 2, 15, 17, 19, 23, 21, 25, 13, 24, 4, 8, 22, 6, 0, 10, 12, 20, 18, 16, 14], defaultTurnover: 21 }, // V
    { name: "IV", wiring: [4, 18, 14, 21, 15, 25, 9, 0, 24, 16, 20, 8, 17, 7, 23, 11, 13, 5, 19, 6, 10, 3, 2, 12, 22, 1], defaultTurnover: 9 },   // J
    { name: "V", wiring: [21, 25, 1, 17, 6, 8, 19, 24, 20, 15, 18, 3, 13, 7, 11, 23, 0, 22, 12, 9, 16, 14, 5, 4, 2, 10], defaultTurnover: 25 }    // Z
];

let state = [
    { position: 0, ringSetting: 0, rotorIdx: 0 }, // Right (Slot 0)
    { position: 0, ringSetting: 0, rotorIdx: 1 }, // Middle (Slot 1)
    { position: 0, ringSetting: 0, rotorIdx: 2 }  // Left (Slot 2)
];

let plugboard = {}; // pairs storage
let plugboardSelection = null;

function saveState() {
    const tape = document.getElementById('messageTape');
    const data = {
        state: state,
        plugboard: plugboard,
        tape: tape ? tape.innerText : "|",
        theme: document.body.classList.contains('light-theme') ? 'light' : 'dark',
        lang: currentLang
    };
    localStorage.setItem('enigma-full-state', JSON.stringify(data));
}

function loadState() {
    const saved = localStorage.getItem('enigma-full-state');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            if (Array.isArray(data.state) && data.state.length === 3) state = data.state;
            if (data.plugboard && typeof data.plugboard === 'object') plugboard = data.plugboard;
            if (data.theme === 'light') document.body.classList.add('light-theme');
            if (data.lang && translations[data.lang]) {
                currentLang = data.lang;
                updateLanguageUI();
            }
            if (typeof data.tape === 'string' && data.tape.length > 0) {
                const tape = document.getElementById('messageTape');
                if (tape) tape.innerText = data.tape;
            }
        } catch (err) {
            localStorage.removeItem('enigma-full-state');
        }
    }
}

const reflector = [24, 17, 20, 7, 16, 18, 11, 3, 15, 23, 13, 6, 14, 10, 12, 8, 4, 1, 5, 25, 2, 22, 21, 9, 0, 19];
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function changeRotorPos(rotorNum, direction) {
    state[rotorNum].position = (state[rotorNum].position + direction + 26) % 26;
    updateRotorUI();
}

function setRotorType(rotorNum, typeIdx) {
    const newIdx = parseInt(typeIdx, 10);
    const oldIdx = state[rotorNum].rotorIdx;
    const duplicateSlot = state.findIndex((r, idx) => idx !== rotorNum && r.rotorIdx === newIdx);
    if (duplicateSlot !== -1) {
        state[duplicateSlot].rotorIdx = oldIdx;
    }
    state[rotorNum].rotorIdx = newIdx;
    updateRotorUI();
}

function changeRingSetting(rotorNum, direction) {
    state[rotorNum].ringSetting = (state[rotorNum].ringSetting + direction + 26) % 26;
    updateRotorUI();
}

function updateRotorUI() {
    // Update Positions
    document.getElementById('pos0').innerText = alphabet[state[0].position];
    document.getElementById('pos1').innerText = alphabet[state[1].position];
    document.getElementById('pos2').innerText = alphabet[state[2].position];

    // Update Ring Settings
    document.getElementById('ring0').innerText = alphabet[state[0].ringSetting];
    document.getElementById('ring1').innerText = alphabet[state[1].ringSetting];
    document.getElementById('ring2').innerText = alphabet[state[2].ringSetting];

    // Update Selects
    document.getElementById('select0').value = state[0].rotorIdx;
    document.getElementById('select1').value = state[1].rotorIdx;
    document.getElementById('select2').value = state[2].rotorIdx;

    updatePlugboardUI();
    saveState();
}

function plugClick(letter) {
    if (plugboardSelection === null) {
        plugboardSelection = letter;
    } else if (plugboardSelection === letter) {
        if (plugboard[letter]) {
            let pair = plugboard[letter];
            delete plugboard[letter];
            delete plugboard[pair];
        }
        plugboardSelection = null;
    } else {
        [plugboardSelection, letter].forEach(l => {
            if (plugboard[l]) {
                let pair = plugboard[l];
                delete plugboard[l];
                delete plugboard[pair];
            }
        });

        plugboard[plugboardSelection] = letter;
        plugboard[letter] = plugboardSelection;
        plugboardSelection = null;
    }
    updatePlugboardUI();
    saveState();
}

function plugHover(letter, isEntering) {
    const pair = plugboard[letter];
    if (!pair) return;

    const el = document.getElementById('plug_' + letter);
    const pairEl = document.getElementById('plug_' + pair);

    if (isEntering) {
        el.classList.add('plug-highlight-red');
        pairEl.classList.add('plug-highlight-red');
    } else {
        el.classList.remove('plug-highlight-red');
        pairEl.classList.remove('plug-highlight-red');
    }
}

function updatePlugboardUI() {
    alphabet.forEach(letter => {
        const el = document.getElementById('plug_' + letter);
        if (!el) return;

        el.className = 'plug';
        el.dataset.pair = "";

        if (plugboard[letter]) {
            el.classList.add('plug-connected');
            el.dataset.pair = plugboard[letter];
        }

        if (plugboardSelection === letter) {
            el.classList.add('plug-selected');
        }
    });
}

function keyPress(button) {
    const inputChar = (typeof button === 'string' ? button : button.innerText).toUpperCase();
    const inputIndex = alphabet.indexOf(inputChar);
    if (inputIndex === -1) return;

    turnOffLamp();
    rotateRotors();

    const charAfterPlugIn = plugboard[inputChar] || inputChar;
    let charIndex = alphabet.indexOf(charAfterPlugIn);

    for (let i = 0; i < 3; i++) {
        charIndex = passThroughRotor(charIndex, i, true);
    }

    charIndex = reflector[charIndex];

    for (let i = 2; i >= 0; i--) {
        charIndex = passThroughRotor(charIndex, i, false);
    }

    const charBeforePlugOut = alphabet[charIndex];
    const outputChar = plugboard[charBeforePlugOut] || charBeforePlugOut;

    const tape = document.getElementById('messageTape');
    let currentText = (tape.innerText === "|") ? "" : tape.innerText;

    // Append the new character
    currentText += outputChar;

    // Count characters (ignoring existing spaces)
    const charCount = currentText.replace(/\s/g, "").length;

    // Add space after every 5th character
    if (charCount > 0 && charCount % 5 === 0) {
        currentText += " ";
    }

    tape.innerText = currentText;

    updateRotorUI();
    saveState();

    const lamp = document.getElementById("_" + outputChar);
    if (lamp) lamp.classList.add('active');
}

function passThroughRotor(index, rotorNum, forward) {
    const pos = state[rotorNum].position;
    const ring = state[rotorNum].ringSetting;
    const wiring = rotorInventory[state[rotorNum].rotorIdx].wiring;

    const offset = (pos - ring + 26) % 26;

    if (forward) {
        let input = (index + offset + 26) % 26;
        let output = wiring[input];
        return (output - offset + 26) % 26;
    } else {
        let target = (index + offset + 26) % 26;
        let output = wiring.indexOf(target);
        return (output - offset + 26) % 26;
    }
}

function turnOffLamp() {
    document.querySelectorAll('.lamp.active').forEach(lamp => lamp.classList.remove('active'));
}

function rotateRotors() {
    const rightNotch = rotorInventory[state[0].rotorIdx].defaultTurnover;
    const middleNotch = rotorInventory[state[1].rotorIdx].defaultTurnover;

    const rightAtNotch = (state[0].position === rightNotch);
    const middleAtNotch = (state[1].position === middleNotch);

    // Authentic Enigma I double-stepping mechanism
    if (middleAtNotch) {
        state[2].position = (state[2].position + 1) % 26;
        state[1].position = (state[1].position + 1) % 26;
    } else if (rightAtNotch) {
        state[1].position = (state[1].position + 1) % 26;
    }

    state[0].position = (state[0].position + 1) % 26;
}

function toggleTheme() {
    document.body.classList.toggle('light-theme');
    updateThemeIcon();
    saveState();
}

function updateThemeIcon() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const isLight = document.body.classList.contains('light-theme');
    btn.innerText = isLight ? "☾" : "☼";
}

function clearTape() {
    document.getElementById('messageTape').innerText = "|";
    saveState();
}

function resetSettings() {
    state = [
        { position: 0, ringSetting: 0, rotorIdx: 0 },
        { position: 0, ringSetting: 0, rotorIdx: 1 },
        { position: 0, ringSetting: 0, rotorIdx: 2 }
    ];
    plugboard = {};
    plugboardSelection = null;
    turnOffLamp();
    const tape = document.getElementById('messageTape');
    if (tape) tape.innerText = "|";
    updateRotorUI();
}

function copyTape() {
    const tape = document.getElementById('messageTape');
    const copyBtn = document.getElementById('copyBtn');
    if (!tape) return;
    const text = tape.innerText.trim();
    if (!text || text === "|") return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            if (!copyBtn) return;
            copyBtn.innerText = translations[currentLang]["copied-btn"];
            setTimeout(() => {
                copyBtn.innerText = translations[currentLang]["copy-btn"];
            }, 1500);
        });
    }
}

function revealTopNav() {
    const arrow = document.querySelector('.scroll-arrow');
    const topNav = document.getElementById('topNav');
    if (arrow) arrow.classList.add('controls-visible');
    if (topNav) topNav.classList.add('nav-visible');
}

function toggleMobileMenu() {
    const topNav = document.getElementById('topNav');
    const toggleBtn = document.getElementById('menuToggle');
    if (!topNav) return;
    const isOpen = topNav.classList.toggle('mobile-open');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.textContent = isOpen ? '×' : '☰';
    }
}

function closeMobileMenu() {
    const topNav = document.getElementById('topNav');
    const toggleBtn = document.getElementById('menuToggle');
    if (!topNav || !topNav.classList.contains('mobile-open')) return;
    topNav.classList.remove('mobile-open');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = '☰';
    }
}

document.addEventListener('click', (e) => {
    const topNav = document.getElementById('topNav');
    if (topNav && topNav.classList.contains('mobile-open') && !topNav.contains(e.target)) {
        closeMobileMenu();
    }
});

function updateActiveNavLink() {
    const links = document.querySelectorAll('.top-nav-links a');
    if (!links.length) return;
    const scrollPos = window.scrollY + 140;
    let currentId = 'welcome';

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const sec = document.getElementById(href.slice(1));
        if (sec && sec.offsetTop <= scrollPos) {
            currentId = sec.id;
        }
    });

    links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
}
let introFinished = false;
let subtitleIntervals = [];

function toggleLanguage() {
    const langs = ['en', 'uk', 'pl'];
    let idx = langs.indexOf(currentLang);
    currentLang = langs[(idx + 1) % langs.length];
    updateLanguageUI();
    saveState();
}

function updateLanguageUI() {
    document.documentElement.lang = currentLang;

    const btn = document.getElementById('langBtn');
    if (btn) btn.innerText = translations[currentLang].btn;

    // Update all elements with data-t-id
    document.querySelectorAll('[data-t-id]').forEach(el => {
        const id = el.getAttribute('data-t-id');
        if (translations[currentLang][id]) {
            el.innerText = translations[currentLang][id];
        }
    });

    const subtitle1 = document.getElementById('heroSubtitle1');
    const subtitle2 = document.getElementById('heroSubtitle2');
    if (introFinished || subtitleIntervals.length > 0) {
        subtitleIntervals.forEach(clearInterval);
        subtitleIntervals = [];
        introFinished = true;
        if (subtitle1) subtitle1.textContent = translations[currentLang].subtitle1;
        if (subtitle2) subtitle2.textContent = translations[currentLang].subtitle2;
        revealTopNav();
    }
}

function startDecipherEffect() {
    const titleEl = document.getElementById('heroTitle');
    const subtitle1 = document.getElementById('heroSubtitle1');
    const subtitle2 = document.getElementById('heroSubtitle2');
    if (!titleEl || !subtitle1 || !subtitle2) return;

    const targetWord = "ENIGMA";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ";
    const intervalTime = 70;
    const initialDelay = 500;
    const lockSpeed = 250;
    const initialShuffle = 1500;

    setTimeout(() => {
        titleEl.classList.add('title-visible');
        const startTime = Date.now();

        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            let displayStr = "";
            let allLocked = true;

            for (let i = 0; i < targetWord.length; i++) {
                const lockTime = initialShuffle + (i * lockSpeed);
                if (elapsed >= lockTime) {
                    displayStr += targetWord[i];
                } else {
                    displayStr += chars[Math.floor(Math.random() * (chars.length - 1))]; // No spaces in main title
                    allLocked = false;
                }
            }

            titleEl.textContent = displayStr;

            if (allLocked) {
                clearInterval(interval);
                // Start both parts simultaneously
                let completed = 0;
                const checkFinished = () => {
                    completed++;
                    if (completed === 2) {
                        introFinished = true;
                        subtitleIntervals = [];
                        revealTopNav();
                    }
                };

                startSubtitleEffect(subtitle1, translations[currentLang].subtitle1, checkFinished);
                startSubtitleEffect(subtitle2, translations[currentLang].subtitle2, checkFinished);
            }
        }, intervalTime);
    }, initialDelay);
}

function startSubtitleEffect(element, target, callback) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ";
    const intervalTime = 50;
    const lockSpeed = 100;
    const initialShuffle = 500; // Shorter shuffle for split parts
    const startTime = Date.now();

    const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        let displayStr = "";
        let allLocked = true;

        for (let i = 0; i < target.length; i++) {
            const lockTime = initialShuffle + (i * lockSpeed);
            if (elapsed >= lockTime) {
                displayStr += target[i];
            } else {
                displayStr += chars[Math.floor(Math.random() * chars.length)];
                allLocked = false;
            }
        }

        element.textContent = displayStr;

        if (allLocked) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, intervalTime);
    subtitleIntervals.push(interval);
}

// Gallery Filtering & Lightbox
let lightboxItems = [];
let lightboxIndex = 0;

function filterGallery(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });

    document.querySelectorAll('#galleryGrid .gallery-item').forEach(item => {
        const match = (category === 'all' || item.dataset.category === category);
        item.classList.toggle('hidden', !match);
    });
}

function getVisibleGalleryItems() {
    return Array.from(document.querySelectorAll('#galleryGrid .gallery-item:not(.hidden)'));
}

function openLightbox(triggerBtn) {
    const dialog = document.getElementById('lightbox');
    if (!dialog) return;

    const item = triggerBtn.closest('.gallery-item');
    lightboxItems = getVisibleGalleryItems();
    lightboxIndex = Math.max(0, lightboxItems.indexOf(item));

    renderLightbox();
    if (!dialog.open) {
        dialog.showModal();
    }
}

function renderLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;

    const img = item.querySelector('img');
    const caption = item.querySelector('figcaption');
    const lbImg = document.getElementById('lightboxImg');
    const lbCaption = document.getElementById('lightboxCaption');
    const lbCounter = document.getElementById('lightboxCounter');

    if (lbImg && img) {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.alt;
    }
    if (lbCaption) {
        lbCaption.textContent = caption ? caption.textContent : '';
    }
    if (lbCounter) {
        lbCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
    }
}

function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
}

function closeLightbox() {
    const dialog = document.getElementById('lightbox');
    if (dialog && dialog.open) {
        dialog.close();
    }
}

(function initLightboxEvents() {
    const dialog = document.getElementById('lightbox');
    if (!dialog) return;

    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            closeLightbox();
        }
    });

    let touchStartX = 0;
    dialog.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    dialog.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 40) {
            stepLightbox(dx < 0 ? 1 : -1);
        }
    }, { passive: true });
})();

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMobileMenu();
    }

    const dialog = document.getElementById('lightbox');
    if (dialog && dialog.open) {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepLightbox(1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepLightbox(-1);
        }
        return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const key = e.key.toUpperCase();
    if (!/^[A-Z]$/.test(key)) return;

    const button = document.getElementById(key);
    if (button) {
        keyPress(button);
        button.classList.add('pressed');
        setTimeout(() => button.classList.remove('pressed'), 100);
    }
});

window.onload = () => {
    window.scrollTo(0, 0);
    loadState();
    updateThemeIcon();
    updateRotorUI();
    updateActiveNavLink();
    startDecipherEffect();
};

window.onscroll = () => {
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) {
        if (window.scrollY > 300) {
            homeBtn.classList.add('visible');
        } else {
            homeBtn.classList.remove('visible');
        }
    }

    if (window.scrollY > 100) {
        revealTopNav();
    }

    updateActiveNavLink();
};