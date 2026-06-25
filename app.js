class GameManager {
    constructor() {
        this.initDatabase();
        this.cacheDOM();
        this.initEvents();
        this.showScreen('login');
        this.updateUserDropdown();
        this.typewriterTimeout = null;
        this.tooltipTypewriterTimeout = null;
        this.minigameInterval = null;
        this.activeTimerBar = null;
        this.confettiActive = false;
        
        this.errorAudio = new Audio('assets/audio/error.mp3');

        this.dictData = {
            "фейк": { word: "Фейк", short: "Подделка, обман.", full: "Английское слово 'fake' (подделка). Так называют страницы, созданные от чужого или выдуманного имени для обмана.", example: "«У него нет своих фото, это точно фейк!»" },
            "спам": { word: "Спам", short: "Массовая рассылка ненужного.", full: "Рекламные или вредные сообщения, которые присылают людям без их согласия. Часто так распространяют вирусы.", example: "«Не переходи по ссылке, это спам!»" },
            "вирус": { word: "Вирус", short: "Вредная программа.", full: "Код, который проникает в устройство, чтобы сломать его или украсть твои личные данные.", example: "«Мой телефон завис, кажется я поймал вирус.»" },
            "аккаунт": { word: "Аккаунт", short: "Твоя личная страничка.", full: "Личный профиль на сайте или в игре. Он защищается логином и паролем, чтобы никто чужой не зашел.", example: "«Я создал новый аккаунт в игре.»" },
            "мошенник": { word: "Мошенник", short: "Преступник, обманщик.", full: "Человек, который с помощью хитрости и вранья пытается украсть чужие деньги или данные.", example: "«Этот человек просит пароль, он мошенник!»" },
            "геолокация": { word: "Геолокация", short: "Точное местоположение.", full: "Функция в телефоне, которая определяет, где ты находишься с помощью интернета и спутников.", example: "«Отправь мне свою геолокацию на карте.»" },
            "пинкод": { word: "ПИН-код", short: "Секретный пароль из цифр.", full: "Персональный номер. Используется для защиты телефонов или банковских карт от чужих людей.", example: "«Никому не говори свой пин-код.»" }
        };
    }

    initDatabase() {
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([
                { id: 1, name: "Тестовый Ученик", role: "student", progress: {}, congratulated: false }
            ]));
        }
    }

    getUsers() { return JSON.parse(localStorage.getItem('users')); }
    saveUsers(users) { localStorage.setItem('users', JSON.stringify(users)); }

    cacheDOM() {
        this.screens = document.querySelectorAll('.screen');
        this.userSelect = document.getElementById('user-select');
        this.adminPassContainer = document.getElementById('admin-pass-container');
        this.adminPassInput = document.getElementById('admin-pass');
        this.togglePassBtn = document.getElementById('toggle-admin-pass');
        this.langIndicatorAdmin = document.getElementById('lang-indicator-admin');
        this.bgLayer = document.getElementById('background-layer');
        this.charImg = document.getElementById('character-img');
        this.dialogWrapper = document.getElementById('dialog-wrapper');
        this.speakerName = document.getElementById('speaker-name');
        this.dialogText = document.getElementById('dialog-text');
        this.choicesContainer = document.getElementById('choices-container');
        this.globalTooltip = document.getElementById('global-tooltip');
        this.tooltipText = document.getElementById('tooltip-text');
    }

    initEvents() {
        this.userSelect.addEventListener('change', (e) => {
            this.adminPassContainer.style.display = e.target.value === 'admin' ? 'block' : 'none';
        });

        if (this.adminPassInput) {
            this.adminPassInput.addEventListener('input', (e) => {
                const val = e.target.value;
                if (/[а-яА-ЯёЁ]/.test(val)) {
                    this.langIndicatorAdmin.innerText = 'RUS';
                } else {
                    this.langIndicatorAdmin.innerText = 'ENG';
                }
            });
        }

        if (this.togglePassBtn && this.adminPassInput) {
            this.togglePassBtn.addEventListener('click', () => {
                const type = this.adminPassInput.getAttribute('type') === 'password' ? 'text' : 'password';
                this.adminPassInput.setAttribute('type', type);
                this.togglePassBtn.classList.toggle('fa-eye');
                this.togglePassBtn.classList.toggle('fa-eye-slash');
            });
        }

        document.getElementById('btn-login').addEventListener('click', () => {
            const val = this.userSelect.value;
            if (val === 'admin') {
                if (this.adminPassInput.value === 'admin') {
                    this.adminPassInput.value = ''; 
                    this.openAdminPanel();
                }
                else { alert('Неверный пароль педагога!'); this.triggerError(); }
            } else {
                this.currentUser = this.getUsers().find(u => u.id == val);
                this.openStudentMenu();
            }
        });

        document.getElementById('btn-open-dict').addEventListener('click', () => this.openDictionary());
        document.getElementById('btn-close-dict').addEventListener('click', () => this.openStudentMenu(true));

        this.dialogText.addEventListener('mouseover', (e) => {
            if (e.target.classList.contains('highlight-word')) {
                const wordKey = e.target.getAttribute('data-word');
                const data = this.dictData[wordKey];
                if (data) {
                    const rect = e.target.getBoundingClientRect();
                    this.globalTooltip.style.left = `${rect.left}px`;
                    this.globalTooltip.style.top = `${rect.top - 10}px`; 
                    
                    this.globalTooltip.style.display = 'block';
                    this.globalTooltip.classList.remove('fade-out');
                    this.globalTooltip.classList.remove('active');
                    void this.globalTooltip.offsetWidth; 
                    this.globalTooltip.classList.add('active');

                    this.tooltipText.innerHTML = `<b>${data.word}</b><br>`;
                    let i = 0;
                    clearTimeout(this.tooltipTypewriterTimeout);
                    const typeTooltip = () => {
                        if (i < data.short.length) {
                            this.tooltipText.innerHTML += data.short.charAt(i);
                            i++;
                            this.tooltipTypewriterTimeout = setTimeout(typeTooltip, 15);
                        }
                    };
                    typeTooltip();
                }
            }
        });

        this.dialogText.addEventListener('mouseout', (e) => {
            if (e.target.classList.contains('highlight-word')) {
                clearTimeout(this.tooltipTypewriterTimeout);
                this.globalTooltip.classList.remove('active');
                this.globalTooltip.classList.add('fade-out');
                setTimeout(() => {
                    if (this.globalTooltip.classList.contains('fade-out')) {
                        this.globalTooltip.style.display = 'none';
                    }
                }, 300);
            }
        });

        document.getElementById('btn-add-student').addEventListener('click', () => {
            const name = document.getElementById('new-student-name').value.trim();
            if (!name) return;
            const users = this.getUsers();
            users.push({ id: Date.now(), name: name, role: "student", progress: {}, congratulated: false });
            this.saveUsers(users);
            document.getElementById('new-student-name').value = '';
            this.openAdminPanel();
            this.updateUserDropdown();
        });

        document.querySelectorAll('.logout-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentUser = null;
                this.adminPassInput.value = '';
                this.showScreen('login');
            });
        });

        document.getElementById('btn-reset-progress').addEventListener('click', () => {
            if(confirm('Точно сбросить весь прогресс?')) {
                this.currentUser.progress = {};
                this.currentUser.congratulated = false;
                this.saveUserProgress();
                this.openStudentMenu(true);
            }
        });

        document.getElementById('btn-exit-game').addEventListener('click', () => {
            if(confirm('Точно прервать историю? Прогресс не сохранится.')) {
                clearTimeout(this.typewriterTimeout);
                clearInterval(this.activeTimerBar);
                clearInterval(this.minigameInterval);
                this.globalTooltip.style.display = 'none';
                document.getElementById('story-intro-screen').style.display = 'none';
                this.openStudentMenu(true);
            }
        });

        document.getElementById('btn-congrats-ok').addEventListener('click', () => {
            this.confettiActive = false; 
            this.openStudentMenu(true);
        });
    }

    deleteUser(userId) {
        if(confirm('Удалить ученика?')) {
            let users = this.getUsers();
            users = users.filter(u => u.id !== userId);
            this.saveUsers(users);
            this.updateUserDropdown();
            this.openAdminPanel();
        }
    }

    updateUserDropdown() {
        this.userSelect.innerHTML = '<option value="admin">Педагог (Администратор)</option>';
        this.getUsers().filter(u => u.role === 'student').forEach(u => {
            this.userSelect.innerHTML += `<option value="${u.id}">${u.name}</option>`;
        });
    }

    showScreen(id) {
        this.screens.forEach(s => s.classList.remove('active'));
        document.getElementById(`screen-${id}`).classList.add('active');
    }

    triggerError() {
        this.errorAudio.currentTime = 0;
        this.errorAudio.volume = 0.5;
        this.errorAudio.play().catch(e => console.log('Аудио заблокировано'));
        const container = document.getElementById('app-container');
        container.classList.add('shake-error');
        setTimeout(() => container.classList.remove('shake-error'), 400);
    }

    startTimerBar(fillElementId, durationMs, onComplete) {
        clearInterval(this.activeTimerBar); 
        const fill = document.getElementById(fillElementId);
        if (!fill) {
            this.activeTimerBar = setTimeout(onComplete, durationMs);
            return;
        }
        
        fill.style.width = '100%';
        fill.style.backgroundColor = 'hsl(120, 100%, 45%)';
        fill.parentElement.style.display = 'block'; 
        
        let startTime = Date.now();
        
        this.activeTimerBar = setInterval(() => {
            let elapsed = Date.now() - startTime;
            let remaining = durationMs - elapsed;
            if (remaining < 0) remaining = 0;
            
            let percent = (remaining / durationMs);
            fill.style.width = `${percent * 100}%`;
            
            let hue = percent * 120;
            fill.style.backgroundColor = `hsl(${hue}, 100%, 45%)`;
            
            if (remaining === 0) {
                clearInterval(this.activeTimerBar);
                if(onComplete) onComplete();
            }
        }, 16); 
    }

    openAdminPanel() {
        this.showScreen('admin');
        const container = document.getElementById('students-accordion-container');
        container.innerHTML = '';
        const users = this.getUsers().filter(u => u.role === 'student');

        if (users.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#7f8c8d; margin-top:20px;">Список учеников пуст</p>';
            return;
        }

        users.forEach(u => {
            let totalCompleted = 0; let totalErrors = 0;
            startingNodes.forEach(node => {
                if (u.progress[node] && u.progress[node].completed) {
                    totalCompleted++; totalErrors += u.progress[node].errors || 0;
                }
            });

            const isAllDone = totalCompleted === startingNodes.length;
            const bookColor = isAllDone ? 'var(--success)' : '#7f8c8d';
            const card = document.createElement('div');
            card.className = `student-card ${isAllDone ? 'all-done' : ''}`;
            
            let tableHTML = `<table class="details-table"><thead><tr><th>История</th><th>Статус</th><th>Ошибки</th><th>Время (сек)</th></tr></thead><tbody>`;
            startingNodes.forEach(node => {
                const prog = u.progress[node];
                const story = storyData[node];
                tableHTML += `<tr>
                    <td><i class="fa-solid ${story.icon || 'fa-play'}" style="color:${story.color}; margin-right:8px;"></i> ${story.title}</td>
                    <td class="${prog ? 'status-done' : 'status-wait'}">${prog ? '<i class="fa-solid fa-check"></i> Пройдено' : '<i class="fa-solid fa-clock"></i> Ожидает'}</td>
                    <td style="color: ${prog && prog.errors > 0 ? 'var(--danger)' : 'inherit'}">${prog ? prog.errors : '-'}</td>
                    <td>${prog ? prog.time : '-'}</td>
                </tr>`;
            });
            tableHTML += `</tbody></table>`;

            card.innerHTML = `
                <div class="student-summary">
                    <div class="student-info">
                        <div class="student-avatar">${u.name.charAt(0).toUpperCase()}</div>
                        <div>
                            <div class="student-name">${u.name}</div>
                            <div class="student-stats-short">
                                <span style="color: ${bookColor}"><i class="fa-solid fa-book-open"></i> Пройдено: <b>${totalCompleted}/${startingNodes.length}</b></span>
                                <span><i class="fa-solid fa-triangle-exclamation" style="color: ${totalErrors > 0 ? 'var(--danger)' : 'inherit'}"></i> Ошибок: <b>${totalErrors}</b></span>
                            </div>
                        </div>
                    </div>
                    <div class="student-actions">
                        <button class="btn-delete-user" data-id="${u.id}"><i class="fa-solid fa-trash"></i></button>
                        <i class="fa-solid fa-chevron-down toggle-icon"></i>
                    </div>
                </div>
                <div class="student-details">${tableHTML}</div>
            `;

            card.querySelector('.student-summary').addEventListener('click', (e) => {
                if (e.target.closest('.btn-delete-user')) return;
                const wasActive = card.classList.contains('active');
                container.querySelectorAll('.student-card').forEach(c => c.classList.remove('active'));
                if (!wasActive) {
                    card.classList.add('active');
                    setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 150);
                }
            });
            container.appendChild(card);
        });

        document.querySelectorAll('.btn-delete-user').forEach(btn => {
            btn.addEventListener('click', (e) => this.deleteUser(parseInt(e.currentTarget.getAttribute('data-id'))));
        });
    }

    openDictionary() {
        this.showScreen('dictionary');
        const list = document.getElementById('dictionary-list');
        list.innerHTML = '';
        
        Object.values(this.dictData).forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'dict-card';
            card.style.animation = `slideUpFade 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`;
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `<h3>${item.word}</h3><div class="short-def">${item.short}</div><div class="full-def">${item.full}</div><div class="example">${item.example}</div>`;
            list.appendChild(card);
        });
    }

    openStudentMenu(skipIntro = false) {
        let totalCompleted = 0;
        startingNodes.forEach(node => { if (this.currentUser.progress[node]?.completed) totalCompleted++; });

        if (totalCompleted === startingNodes.length && !this.currentUser.congratulated) {
            this.currentUser.congratulated = true;
            this.saveUserProgress();
            this.showCongratsScreen();
            return; 
        }

        this.showScreen('student-menu');
        const welcomeScreen = document.getElementById('welcome-screen');
        const welcomeName = document.getElementById('welcome-name');
        const menuContent = document.getElementById('student-menu-content');
        const headerWelcome = document.getElementById('student-welcome-center');
        const container = document.getElementById('story-menu-container');
        
        welcomeName.innerHTML = `Привет, <span class="highlight-name">${this.currentUser.name}</span>!`;
        headerWelcome.innerHTML = `Привет, <span class="highlight-name">${this.currentUser.name}</span>!`;
        container.innerHTML = '';

        const animGroups = menuContent.querySelectorAll('.menu-anim-group');

        startingNodes.forEach((node, index) => {
            const story = storyData[node];
            const isDone = this.currentUser.progress[node];
            const btn = document.createElement('button');
            btn.className = `story-card ${isDone ? 'completed' : ''}`;
            btn.style.borderBottom = `5px solid ${story.color}`;
            
            btn.innerHTML = `
                <div class="story-card-icon" style="background:${story.color}20; color:${story.color};"><i class="fa-solid ${story.icon}"></i></div>
                <div class="story-card-content">
                    <h3>${story.title}</h3>
                    <div class="story-status">${isDone ? '<span style="color:var(--success)">Пройдено</span>' : '<span style="color:#95a5a6">Начать</span>'}</div>
                </div>
            `;
            
            if (skipIntro) {
                btn.style.opacity = '1';
                btn.style.animation = 'none';
            } else {
                btn.style.opacity = '0';
            }

            btn.onclick = () => this.startGame(node);
            container.appendChild(btn);
        });

        if (skipIntro) {
            welcomeScreen.style.display = 'none';
            menuContent.style.transition = 'none';
            menuContent.style.opacity = '1';
            menuContent.style.transform = 'scale(1)';
            headerWelcome.style.opacity = '1';
            animGroups.forEach(g => { g.style.opacity = '1'; g.style.animation = 'none'; });
        } else {
            welcomeScreen.classList.remove('flow-away');
            welcomeScreen.style.display = 'flex';
            menuContent.style.transition = 'none';
            menuContent.style.opacity = '0';
            menuContent.style.transform = 'scale(0.95)';
            headerWelcome.style.opacity = '0';
            animGroups.forEach(g => { g.style.opacity = '0'; g.style.animation = 'none'; });

            setTimeout(() => {
                welcomeScreen.classList.add('flow-away');
                menuContent.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
                menuContent.style.opacity = '1';
                menuContent.style.transform = 'scale(1)';
                
                setTimeout(() => { headerWelcome.style.opacity = '1'; }, 600);

                animGroups.forEach((g, i) => {
                    g.style.animation = `slideUpFade 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`;
                    g.style.animationDelay = `${0.3 + (i * 0.15)}s`; 
                });

                const cards = container.querySelectorAll('.story-card');
                cards.forEach((card, index) => {
                    card.style.animation = `slideUpFade 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`;
                    card.style.animationDelay = `${0.5 + (index * 0.1)}s`; 
                });
            }, 1500); 
            
            setTimeout(() => { welcomeScreen.style.display = 'none'; }, 2500);
        }
    }

    showCongratsScreen() {
        this.showScreen('congrats');
        this.confettiActive = true;
        this.launchConfetti();
    }

    launchConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const pieces = [];
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800', '#FF5722'];
        
        for (let i = 0; i < 150; i++) {
            pieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 3 + 2,
                angle: Math.random() * 360,
                spin: Math.random() * 0.2 - 0.1
            });
        }

        const animate = () => {
            if (!this.confettiActive) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach(p => {
                p.y += p.speed;
                p.angle += p.spin;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
                if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
            });
            requestAnimationFrame(animate);
        };
        animate();
    }

    saveUserProgress() {
        const users = this.getUsers();
        users[users.findIndex(u => u.id === this.currentUser.id)] = this.currentUser;
        this.saveUsers(users);
    }

    startGame(startNode) {
        if (!storyData[startNode]) return; 
        this.currentStoryRoot = startNode;
        this.currentErrors = 0;
        this.startTime = Date.now();

        const story = storyData[startNode];
        const introScreen = document.getElementById('story-intro-screen');
        const introIcon = document.getElementById('story-intro-icon');
        const introTitle = document.getElementById('story-intro-title');
        const introCenter = document.getElementById('story-intro-center');

        introIcon.className = `fa-solid ${story.icon}`;
        introIcon.style.color = story.color;
        introTitle.innerText = story.title;
        introTitle.style.color = story.color;

        this.screens.forEach(s => s.classList.remove('active'));
        introScreen.style.display = 'flex';
        
        introCenter.className = 'story-intro-center';
        void introCenter.offsetWidth;
        introCenter.classList.add('active');

        setTimeout(() => {
            introCenter.classList.remove('active');
            introCenter.classList.add('flow-away');
            setTimeout(() => {
                introScreen.style.display = 'none';
                this.showScreen('game');
                this.renderScene(startNode);
            }, 500); 
        }, 1800); 
    }

    typeWriterEffect(text, choices, speed = 20) {
        this.dialogText.innerHTML = '';
        this.choicesContainer.innerHTML = '';
        this.choicesContainer.style.display = 'none';
        let i = 0;
        let currentString = '';
        clearTimeout(this.typewriterTimeout);

        const type = () => {
            if (i < text.length) {
                if (text.charAt(i) === '<') {
                    let tag = '';
                    while (i < text.length && text.charAt(i) !== '>') {
                        tag += text.charAt(i);
                        i++;
                    }
                    tag += '>'; 
                    i++; 
                    currentString += tag;
                    this.dialogText.innerHTML = currentString;
                    type(); 
                    return;
                } else {
                    currentString += text.charAt(i);
                    this.dialogText.innerHTML = currentString;
                    i++;
                }
                this.typewriterTimeout = setTimeout(type, speed);
            } else {
                this.renderChoices(choices);
                this.choicesContainer.style.display = 'grid';
            }
        };
        type();
    }

    renderChoices(choices) {
        choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.innerHTML = `<i class="fa-solid fa-chevron-right"></i> ${choice.text}`;
            btn.onclick = () => {
                if (choice.isError) {
                    this.currentErrors++;
                    this.triggerError(); 
                }
                
                if (choice.action === 'end_story') {
                    this.currentUser.progress[this.currentStoryRoot] = { completed: true, errors: this.currentErrors, time: Math.round((Date.now() - this.startTime)/1000) };
                    this.saveUserProgress();
                    this.openStudentMenu(true);
                } else {
                    this.renderScene(choice.target);
                }
            };
            this.choicesContainer.appendChild(btn);
        });
    }

    renderScene(sceneId) {
        const scene = storyData[sceneId];
        if(!scene) return;

        clearTimeout(this.typewriterTimeout);
        clearInterval(this.activeTimerBar);
        clearInterval(this.minigameInterval);
        this.globalTooltip.style.display = 'none';

        if (scene.bg) this.bgLayer.style.backgroundImage = `url('${scene.bg}')`;
        if (scene.char) { this.charImg.src = scene.char; this.charImg.style.display = 'block'; } 
        else this.charImg.style.display = 'none';

        this.dialogWrapper.style.display = 'none';
        document.querySelectorAll('.minigame-box').forEach(b => b.style.display = 'none');

        if (scene.type === 'minigame') this.setupMinigame(scene);
        else {
            this.dialogWrapper.style.display = 'block';
            this.speakerName.innerText = scene.speaker || '';
            this.typeWriterEffect(scene.text, scene.choices);
        }
    }

    setupMinigame(scene) {
        const show = (id) => document.getElementById(id).style.display = 'block';

        if (scene.gameType === 'fake_profile') {
            show('minigame-fake-profile');
            let found = 0;
            const scoreTxt = document.getElementById('fake-profile-score');
            scoreTxt.innerText = `Найдено: 0 / 3`;
            document.querySelectorAll('.hotspot').forEach(h => {
                h.classList.remove('found');
                h.onclick = () => {
                    if(!h.classList.contains('found')){
                        h.classList.add('found');
                        found++;
                        scoreTxt.innerText = `Найдено: ${found} / 3`;
                        if(found === 3) setTimeout(() => this.renderScene(scene.winTarget), 1500);
                    }
                };
            });
        }
        else if (scene.gameType === 'spam') {
            show('minigame-spam');
            const btn = document.getElementById('spam-btn');
            const area = document.getElementById('spam-area');
            const scoreTxt = document.getElementById('spam-score');
            let caught = 0; scoreTxt.innerText = `Поймано: 0 / 5`;
            
            const moveBtn = () => {
                btn.style.left = Math.random() * (area.offsetWidth - 150) + 'px';
                btn.style.top = Math.random() * (area.offsetHeight - 50) + 'px';
            };
            this.minigameInterval = setInterval(moveBtn, 1000);
            
            // УВЕЛИЧЕНО до 20 секунд
            this.startTimerBar('spam-timer-fill', 20000, () => {
                clearInterval(this.minigameInterval);
                this.currentErrors++;
                this.triggerError();
                this.renderScene(scene.loseTarget);
            });
            
            btn.onclick = () => {
                caught++;
                scoreTxt.innerText = `Поймано: ${caught} / 5`;
                moveBtn();
                if(caught >= 5) {
                    clearInterval(this.minigameInterval);
                    clearInterval(this.activeTimerBar);
                    this.renderScene(scene.winTarget);
                }
            };
        }
        else if (scene.gameType === 'password') {
            show('minigame-password');
            const input = document.getElementById('password-input');
            const btn = document.getElementById('password-win-btn');
            const langInd = document.getElementById('lang-indicator');
            const langWarnPass = document.getElementById('password-lang-warning');
            const hints = { len: document.getElementById('hint-length'), let: document.getElementById('hint-letter'), num: document.getElementById('hint-number') };
            
            input.value = ''; btn.style.display = 'none'; langInd.innerText = 'ENG'; langInd.style.color = '#aaa'; langWarnPass.style.display = 'none';
            
            Object.values(hints).forEach(h => { 
                h.className = 'hint-bad'; 
                const iconWrap = h.querySelector('.icon-wrap');
                if (iconWrap) iconWrap.innerHTML = '<i class="fa-solid fa-xmark"></i>'; 
            });

            input.oninput = (e) => {
                const val = e.target.value;
                if (/[а-яА-ЯёЁ]/.test(val)) {
                    langInd.innerText = 'RUS'; langInd.style.color = 'var(--danger)'; langWarnPass.style.display = 'block';
                } else {
                    langInd.innerText = 'ENG'; langInd.style.color = '#aaa'; langWarnPass.style.display = 'none';
                }

                const hL = val.length >= 6; 
                const hE = /[a-zA-Z]/.test(val); 
                const hN = /[0-9]/.test(val);
                
                const upd = (el, st) => { 
                    el.className = st ? 'hint-good' : 'hint-bad'; 
                    const iconWrap = el.querySelector('.icon-wrap');
                    if (iconWrap) iconWrap.innerHTML = st ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-xmark"></i>'; 
                };
                
                upd(hints.len, hL); upd(hints.let, hE); upd(hints.num, hN);
                btn.style.display = (hL && hE && hN) ? 'block' : 'none';
            };
            btn.onclick = () => this.renderScene(scene.winTarget);
        }
        else if (scene.gameType === 'run') {
            show('minigame-run');
            let clicks = 0; const bar = document.getElementById('run-progress'); bar.style.width = '0%';
            this.minigameInterval = setInterval(() => { clicks = Math.max(0, clicks - 5); bar.style.width = `${clicks}%`; }, 250);
            
            // УВЕЛИЧЕНО до 15 секунд
            this.startTimerBar('run-timer-fill', 15000, () => {
                clearInterval(this.minigameInterval);
                this.currentErrors++;
                this.triggerError();
                this.renderScene(scene.loseTarget);
            });
            
            document.getElementById('run-click-btn').onclick = () => {
                clicks += 15; bar.style.width = `${clicks}%`;
                if (clicks >= 100) { 
                    clearInterval(this.minigameInterval); 
                    clearInterval(this.activeTimerBar); 
                    this.renderScene(scene.winTarget); 
                }
            };
        }
        else if (scene.gameType === 'maze') {
            show('minigame-maze');
            const display = document.getElementById('maze-display');
            const controls = document.getElementById('maze-controls');
            const inputDisp = document.getElementById('maze-input-display');
            const timerContainer = document.getElementById('maze-timer-container');
            
            const pathKeys = ['left', 'right', 'up']; 
            const getIcon = (dir) => `<i class="fa-solid fa-arrow-${dir}"></i>`;
            let userPath = [];
            
            display.innerHTML = pathKeys.map(getIcon).join('');
            controls.style.display = 'none';
            inputDisp.innerHTML = '';
            timerContainer.style.display = 'block';

            // УВЕЛИЧЕНО до 6 секунд
            this.startTimerBar('maze-timer-fill', 6000, () => {
                display.innerText = 'Повтори!';
                controls.style.display = 'flex';
                timerContainer.style.display = 'none';
            });

            document.querySelectorAll('.maze-btn').forEach(btn => {
                const newBtn = btn.cloneNode(true); 
                btn.parentNode.replaceChild(newBtn, btn);
                
                newBtn.onclick = (e) => {
                    const dir = e.currentTarget.getAttribute('data-dir');
                    userPath.push(dir);
                    inputDisp.innerHTML = userPath.map(getIcon).join('');
                    
                    if (userPath.length === 3) {
                        if (userPath.join(',') === pathKeys.join(',')) {
                            setTimeout(() => this.renderScene(scene.winTarget), 500);
                        } else { 
                            this.currentErrors++; 
                            this.triggerError(); 
                            inputDisp.innerHTML = '<span style="color: var(--danger); font-size: 1.5rem;"><i class="fa-solid fa-xmark"></i> Неверный маршрут!</span>';
                            setTimeout(() => this.renderScene(scene.loseTarget), 1500); 
                        }
                    }
                };
            });
        }
        else if (scene.gameType === 'dial') {
            show('minigame-dial');
            const disp = document.getElementById('dial-display');
            let num = ''; disp.innerText = '';
            
            document.querySelectorAll('.num-key').forEach(k => {
                k.onclick = (e) => {
                    const val = e.currentTarget.innerText;
                    if (val === 'C') { num = ''; disp.innerText = ''; }
                    else if (val === '') { 
                        if (num === '112' || num === '102') this.renderScene(scene.winTarget);
                        else { this.currentErrors++; this.triggerError(); num = 'ОШИБКА'; disp.innerText = num; setTimeout(()=>{num='';disp.innerText='';}, 1500); }
                    }
                    else if (num.length < 3 && val !== 'C') { num += val; disp.innerText = num; }
                };
            });
        }
        else if (scene.gameType === 'memory') {
            show('minigame-memory');
            const display = document.getElementById('memory-display');
            const inputBox = document.getElementById('memory-input-box');
            const input = document.getElementById('memory-input');
            const langInd = document.getElementById('lang-indicator-mem');
            const langWarnMem = document.getElementById('memory-lang-warning');
            const timerContainer = document.getElementById('memory-timer-container');
            
            display.style.display = 'block'; inputBox.style.display = 'none'; input.value = ''; langInd.innerText = 'RUS'; langInd.style.color = '#aaa'; langWarnMem.style.display = 'none';
            timerContainer.style.display = 'block';

            // УВЕЛИЧЕНО до 8 секунд
            this.startTimerBar('memory-timer-fill', 8000, () => {
                display.style.display = 'none';
                timerContainer.style.display = 'none';
                inputBox.style.display = 'block';
            });
            
            input.oninput = (e) => {
                if (/[a-zA-Z]/.test(e.target.value)) { 
                    langInd.innerText = 'ENG'; langInd.style.color = 'var(--danger)'; langWarnMem.style.display = 'block';
                } 
                else { 
                    langInd.innerText = 'RUS'; langInd.style.color = '#aaa'; langWarnMem.style.display = 'none';
                }
            };

            document.getElementById('memory-check-btn').onclick = () => {
                let val = input.value.replace(/\s/g, '').toUpperCase();
                val = val.replace(/A/g, 'А'); 
                
                if (val === 'А777АА22') this.renderScene(scene.winTarget);
                else { this.currentErrors++; this.triggerError(); this.renderScene(scene.loseTarget); }
            };
        }
        else if (scene.gameType === 'qte') {
            show('minigame-qte');
            const target = document.getElementById('qte-target');
            const keys = ['⬅️', '⬆️', '➡️'];
            let currentKey = keys[Math.floor(Math.random() * keys.length)];
            target.innerText = currentKey;
            
            // УВЕЛИЧЕНО до 7 секунд
            this.startTimerBar('qte-timer-fill', 7000, () => {
                this.currentErrors++;
                this.triggerError();
                this.renderScene(scene.loseTarget);
            });

            document.querySelectorAll('.qte-btn').forEach(btn => {
                btn.onclick = (e) => {
                    if (e.currentTarget.getAttribute('data-key') === currentKey) {
                        clearInterval(this.activeTimerBar);
                        this.renderScene(scene.winTarget);
                    } else {
                        clearInterval(this.activeTimerBar);
                        this.currentErrors++;
                        this.triggerError();
                        this.renderScene(scene.loseTarget);
                    }
                };
            });
        }
        else if (scene.gameType === 'car_lineup') {
            show('minigame-car-lineup');
            document.querySelectorAll('.car-btn').forEach(btn => {
                btn.onclick = (e) => {
                    if (e.currentTarget.getAttribute('data-car') === 'black') this.renderScene(scene.winTarget);
                    else { this.currentErrors++; this.triggerError(); this.renderScene(scene.loseTarget); }
                };
            });
        }
        else if (scene.gameType === 'pincode') {
            show('minigame-pincode');
            const disp = document.getElementById('pin-display');
            let pin = ''; disp.innerText = '____';
            document.querySelectorAll('.pin-key').forEach(k => {
                k.onclick = (e) => {
                    if(pin.length < 4) pin += e.currentTarget.innerText;
                    disp.innerText = pin.padEnd(4, '_');
                    if (pin.length === 4) {
                        if (pin === '1379') setTimeout(()=>this.renderScene(scene.winTarget), 500);
                        else { 
                            this.currentErrors++; 
                            this.triggerError(); 
                            disp.innerText = 'ОШИБКА'; 
                            setTimeout(()=>{pin=''; disp.innerText='____';}, 1200); 
                        }
                    }
                };
            });
        }
        else if (scene.gameType === 'phone') {
            show('minigame-phone');
            document.querySelectorAll('.phone-app').forEach(app => {
                const newApp = app.cloneNode(true); app.parentNode.replaceChild(newApp, app);
                newApp.onclick = (e) => {
                    if (e.currentTarget.getAttribute('data-app') === 'contacts') this.renderScene(scene.winTarget);
                    else { this.currentErrors++; this.triggerError(); this.renderScene(scene.loseTarget); }
                };
            });
        }
        else if (scene.gameType === 'phrase') {
            show('minigame-phrase');
            const answerBox = document.getElementById('phrase-answer');
            const checkBtn = document.getElementById('phrase-check-btn');
            const correctOrder = "Здравствуйте, я нашла ваш телефон."; // ИСПРАВЛЕНО на женский род
            let currentSentence = [];
            answerBox.innerText = ''; checkBtn.style.display = 'none';

            document.querySelectorAll('.word-btn').forEach(btn => {
                btn.classList.remove('used');
                const newBtn = btn.cloneNode(true); btn.parentNode.replaceChild(newBtn, btn);
                newBtn.onclick = (e) => {
                    newBtn.classList.add('used');
                    currentSentence.push(newBtn.innerText);
                    answerBox.innerText = currentSentence.join(' ');
                    if (currentSentence.length === 3) checkBtn.style.display = 'block';
                };
            });

            checkBtn.onclick = () => {
                if (answerBox.innerText === correctOrder) this.renderScene(scene.winTarget);
                else { 
                    this.currentErrors++; 
                    this.triggerError(); 
                    setTimeout(() => this.renderScene(scene.loseTarget), 800); 
                }
            };
        }
    }
}

document.addEventListener('DOMContentLoaded', () => { new GameManager(); });