// ===== ДАННЫЕ ДЛЯ САЙТА =====

// Данные популярных нейросетей
const neuralNetworks = [
    {
        id: "gpt-4",
        name: "GPT-4 Turbo",
        developer: "OpenAI",
        type: "Текст, код, анализ",
        description: "Самая продвинутая языковая модель с расширенным контекстом (128K токенов) и улучшенной логикой.",
        features: ["128K токенов", "Поиск в интернете", "Мультимодальный", "Лучший код"],
        link: "https://chat.openai.com",
        tryLink: "https://chat.openai.com",
        logo: "GPT-4",
        promptTips: [
            "🔹 Задавайте роль: 'Ты опытный [специалист]...'",
            "🔹 Будьте конкретны: вместо 'напиши текст' → 'напиши коммерческое предложение для...'",
            "🔹 Используйте структуру: '1. Сделай это, 2. Затем это, 3. Добавь...'",
            "🔹 Указывайте стиль: 'в формате списка', 'как для блога', 'профессиональным языком'"
        ]
    },
    {
        id: "claude-3",
        name: "Claude 3 Opus",
        developer: "Anthropic",
        type: "Текст, анализ документов",
        description: "Флагманская модель с фокусом на безопасность и самым большим контекстом (200K токенов).",
        features: ["200K токенов", "Безопасность", "Длинные документы", "Точная логика"],
        link: "https://claude.ai",
        tryLink: "https://claude.ai/new",
        logo: "C3",
        promptTips: [
            "🔹 Отлично работает с длинными документами",
            "🔹 Используйте для анализа текстов: 'Проанализируй этот документ и выдели ключевые моменты'",
            "🔹 Хорошо структурирует информацию",
            "🔹 Безопасный для рабочих документов"
        ]
    },
    {
        id: "gemini",
        name: "Gemini Ultra",
        developer: "Google",
        type: "Мультимодальный",
        description: "Мультимодальная модель с интеграцией поиска Google и поддержкой изображений, аудио, видео.",
        features: ["Мультимодальность", "Поиск Google", "Бесплатный доступ", "100+ языков"],
        link: "https://gemini.google.com",
        tryLink: "https://gemini.google.com",
        logo: "GEM",
        promptTips: [
            "🔹 Используйте мультимодальные запросы: 'Опиши это изображение...'",
            "🔹 Включайте поиск: 'Найди последние исследования о...'",
            "🔹 Работает с файлами: 'Проанализируй этот PDF файл'",
            "🔹 Поддерживает голосовой ввод"
        ]
    },
    {
        id: "midjourney",
        name: "Midjourney V6",
        developer: "Midjourney",
        type: "Генерация изображений",
        description: "Художественная генерация изображений с уникальным стилем. Работает через Discord.",
        features: ["Художественный стиль", "Сообщество", "Детализация", "Разные стили"],
        link: "https://www.midjourney.com",
        tryLink: "https://discord.gg/midjourney",
        logo: "MJ",
        promptTips: [
            "🔹 Используйте детальное описание: '[субъект], [действие], [стиль], [освещение], [композиция]'",
            "🔹 Добавляйте параметры: '--ar 16:9 --style raw --chaos 20'",
            "🔹 Указывайте художников: 'в стиле Ван Гога', 'как аниме Studio Ghibli'",
            "🔹 Используйте негативные промпты: '--no текст, люди'"
        ]
    },
    {
        id: "dalle",
        name: "DALL-E 3",
        developer: "OpenAI",
        type: "Генерация изображений",
        description: "Создает изображения по текстовым описаниям с пониманием сложных запросов.",
        features: ["Текст → Изображение", "Интеграция с ChatGPT", "Безопасность", "Высокое качество"],
        link: "https://openai.com/dall-e-3",
        tryLink: "https://chat.openai.com",
        logo: "DALL·E",
        promptTips: [
            "🔹 Отлично понимает сложные описания",
            "🔹 Можно уточнять детали: 'сделай более реалистичным', 'добавь больше деталей'",
            "🔹 Работает через ChatGPT — можно диалогом уточнять",
            "🔹 Поддерживает стили: 'фотография', 'рисунок', 'вектор', '3D-рендер'"
        ]
    },
    {
        id: "stable",
        name: "Stable Diffusion 3",
        developer: "Stability AI",
        type: "Генерация изображений",
        description: "Открытая модель для генерации изображений. Можно запускать локально на своем компьютере.",
        features: ["Open Source", "Локальный запуск", "Контроль генерации", "Кастомизация"],
        link: "https://stability.ai",
        tryLink: "https://clipdrop.co/stable-diffusion",
        logo: "SD3",
        promptTips: [
            "🔹 Используйте отрицательные промпты: 'ugly, blurry, bad anatomy'",
            "🔹 Контролируйте через параметры: 'CFG scale: 7, Steps: 30'",
            "🔹 Работает с LoRA моделями для разных стилей",
            "🔹 Можно генерировать в высоком разрешении"
        ]
    },
    {
        id: "copilot",
        name: "GitHub Copilot",
        developer: "GitHub/Microsoft",
        type: "Программирование",
        description: "AI-помощник для программистов. Интегрируется в VS Code и другие редакторы.",
        features: ["Автодополнение", "Генерация кода", "Отладка", "Тестирование"],
        link: "https://github.com/features/copilot",
        tryLink: "https://github.com/features/copilot#get-started",
        logo: "COP",
        promptTips: [
            "🔹 Пишите комментарии на естественном языке: '// функция для сортировки массива'",
            "🔹 Используйте для рефакторинга: 'оптимизируй этот код'",
            "🔹 Генерируйте тесты: 'напиши unit test для этой функции'",
            "🔹 Объясняйте код: 'объясни что делает этот алгоритм'"
        ]
    },
    {
        id: "perplexity",
        name: "Perplexity AI",
        developer: "Perplexity AI",
        type: "Поиск и исследования",
        description: "AI-поисковик с указанием источников. Отлично подходит для исследований и учебы.",
        features: ["Поиск с источниками", "Актуальная информация", "Бесплатный", "Точные ответы"],
        link: "https://www.perplexity.ai",
        tryLink: "https://www.perplexity.ai",
        logo: "PPX",
        promptTips: [
            "🔹 Задавайте вопросы с уточнением: 'Какие последние исследования о ИИ в 2024?'",
            "🔹 Просите источники: 'Приведи исследования с ссылками'",
            "🔹 Используйте для сравнения: 'Сравни преимущества X и Y'",
            "🔹 Идеально для академических работ"
        ]
    }
];

// Данные для сравнения моделей
const modelsData = {
    "gpt-4": {
        name: "GPT-4 Turbo",
        developer: "OpenAI",
        release: "2023",
        parameters: "1.8 трлн",
        context: "128K токенов",
        price: "$20/мес",
        rating: "9.5/10",
        bestFor: ["Программирование", "Креативные тексты", "Анализ данных"],
        link: "https://chat.openai.com",
        scores: {
            creativity: 9,
            accuracy: 9,
            speed: 8,
            context: 10,
            cost: 6,
            ease: 9
        }
    },
    "claude-3": {
        name: "Claude 3 Opus",
        developer: "Anthropic",
        release: "2024",
        parameters: "Неизвестно",
        context: "200K токенов",
        price: "$20/мес",
        rating: "9.2/10",
        bestFor: ["Длинные документы", "Юридические тексты", "Безопасный ИИ"],
        link: "https://claude.ai",
        scores: {
            creativity: 8,
            accuracy: 9,
            speed: 7,
            context: 10,
            cost: 6,
            ease: 8
        }
    },
    "gemini": {
        name: "Gemini Ultra",
        developer: "Google",
        release: "2023",
        parameters: "Неизвестно",
        context: "1M токенов",
        price: "Бесплатно/Подписка",
        rating: "9.1/10",
        bestFor: ["Мультимодальные задачи", "Поиск информации", "Бесплатное использование"],
        link: "https://gemini.google.com",
        scores: {
            creativity: 8,
            accuracy: 9,
            speed: 9,
            context: 9,
            cost: 10,
            ease: 10
        }
    },
    "midjourney": {
        name: "Midjourney V6",
        developer: "Midjourney",
        release: "2023",
        parameters: "Неизвестно",
        resolution: "До 2048x2048",
        price: "$10-60/мес",
        rating: "9.4/10",
        bestFor: ["Художественные работы", "Концепт-арт", "Креативные проекты"],
        link: "https://www.midjourney.com",
        scores: {
            quality: 10,
            accuracy: 8,
            speed: 7,
            versatility: 9,
            cost: 7,
            ease: 6
        }
    },
    "dalle": {
        name: "DALL-E 3",
        developer: "OpenAI",
        release: "2023",
        parameters: "Неизвестно",
        resolution: "1024x1024",
        price: "$20/мес",
        rating: "9.3/10",
        bestFor: ["Точные промпты", "Коммерческие проекты", "Быстрая генерация"],
        link: "https://openai.com/dall-e-3",
        scores: {
            quality: 9,
            accuracy: 10,
            speed: 8,
            versatility: 9,
            cost: 6,
            ease: 9
        }
    },
    "stable": {
        name: "Stable Diffusion 3",
        developer: "Stability AI",
        release: "2024",
        parameters: "8 млрд",
        resolution: "До 4096x4096",
        price: "Бесплатно",
        rating: "8.8/10",
        bestFor: ["Локальное использование", "Кастомизация", "Исследования"],
        link: "https://stability.ai",
        scores: {
            quality: 8,
            accuracy: 7,
            speed: 6,
            versatility: 10,
            cost: 10,
            ease: 5
        }
    }
};

// Данные промптов с категориями и советами
const promptsData = {
    all: [
        {
            id: 1,
            title: "Коммерческое предложение",
            category: "text",
            prompt: "Напиши коммерческое предложение для новой линии экологичной косметики. Включи: 1) Уникальное торговое предложение, 2) Преимущества продукта (5 пунктов), 3) Призыв к действию. Стиль: профессиональный, убедительный, для B2B-клиентов.",
            tips: "✅ Укажите целевую аудиторию\n✅ Добавьте конкретные цифры\n✅ Используйте убедительные слова"
        },
        {
            id: 2,
            title: "Портрет в стиле аниме",
            category: "image",
            prompt: "Девушка-воин в киберпанк стиле, детализированные механические доспехи, неоновые огни, дождь в ночном городе, динамичная поза, стиль аниме Studio Ghibli, высокое качество, --ar 2:3 --style raw",
            tips: "✅ Используйте --ar для соотношения сторон\n✅ Добавьте --style для контроля стиля\n✅ Укажите конкретного художника для стилизации"
        },
        {
            id: 3,
            title: "Калькулятор на JavaScript",
            category: "code",
            prompt: "Создай калькулятор на JavaScript с функциями: сложение, вычитание, умножение, деление. Добавь: 1) Темный/светлый режим, 2) Историю вычислений, 3) Адаптивный дизайн. Используй чистый JS без фреймворков.",
            tips: "✅ Комментируй код на русском\n✅ Добавь обработку ошибок\n✅ Сделай UI интуитивным"
        },
        {
            id: 4,
            title: "Конспект научной статьи",
            category: "study",
            prompt: "Создай структурированный конспект научной статьи об искусственном интеллекте. Включи: 1) Основную гипотезу, 2) Методологию исследования, 3) Ключевые результаты, 4) Выводы. Формат: маркированный список с подзаголовками.",
            tips: "✅ Укажи ссылку на статью если есть\n✅ Выдели ключевые термины\n✅ Сократи до 500 слов"
        },
        {
            id: 5,
            title: "Промо-пост для соцсетей",
            category: "text",
            prompt: "Напиши креативный пост для Instagram о запуске нового онлайн-курса по программированию. Включи: хэштеги, эмодзи, призыв к действию. Тон: дружеский, мотивирующий, для начинающих.",
            tips: "✅ Добавь вопросы для вовлечения\n✅ Используй трендовые хэштеги\n✅ Сделай текст легкочитаемым"
        },
        {
            id: 6,
            title: "Фантастический пейзаж",
            category: "image",
            prompt: "Плавающие острова с древними руинами, биолюминесцентные растения, гигантские кристаллы, закатное небо с двумя лунами, фэнтези арт, детализированный, эпическое освещение, 8k resolution",
            tips: "✅ Комбинируйте разные элементы\n✅ Указывайте время суток и освещение\n✅ Используйте для обоев рабочего стола"
        },
        {
            id: 7,
            title: "API для To-Do листа",
            category: "code",
            prompt: "Напиши REST API для приложения To-Do лист на Node.js + Express. Должны быть endpoints для: создания, чтения, обновления, удаления задач. Добавь аутентификацию JWT и базу данных MongoDB.",
            tips: "✅ Добавь валидацию данных\n✅ Напиши документацию API\n✅ Реализуй обработку ошибок"
        },
        {
            id: 8,
            title: "Подготовка к собеседованию",
            category: "study",
            prompt: "Создай список из 20 вопросов для собеседования на позицию frontend-разработчика. Включи вопросы по: HTML/CSS, JavaScript, React, алгоритмам. Добавь примеры хороших ответов.",
            tips: "✅ Учитывай уровень позиции (junior/middle/senior)\n✅ Добавь практические задачи\n✅ Включи вопросы о soft skills"
        }
    ]
};

// ===== ИНИЦИАЛИЗАЦИЯ САЙТА =====
document.addEventListener('DOMContentLoaded', function() {
    loadModels();
    loadPrompts('all');
    setupNavigation();
    setupComparison();
    setupPromptFilters();
    setupCTAButtons();
    setupModal();
    setupTheme();  // добавлено для светлой темы
});

// ===== ЗАГРУЗКА МОДЕЛЕЙ =====
function loadModels() {
    const modelsGrid = document.getElementById('modelsGrid');
    if (!modelsGrid) return;
    
    modelsGrid.innerHTML = '';
    
    neuralNetworks.forEach(model => {
        const modelCard = document.createElement('div');
        modelCard.className = 'model-card';
        modelCard.innerHTML = `
            <div class="model-logo">${model.logo}</div>
            <h3>${model.name}</h3>
            <p class="model-type">${model.type}</p>
            <p>${model.description}</p>
            <div class="model-features">
                ${model.features.map(feat => `<span>${feat}</span>`).join('')}
            </div>
            
            <div class="model-tips">
                <p><i class="fas fa-lightbulb"></i> Советы по промптам:</p>
                <ul>
                    ${model.promptTips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
            
            <div class="btn-group">
                <a href="${model.link}" target="_blank" class="btn-secondary">
                    <i class="fas fa-external-link-alt"></i> Сайт
                </a>
                <a href="${model.tryLink}" target="_blank" class="btn-primary">
                    <i class="fas fa-rocket"></i> Попробовать
                </a>
            </div>
        `;
        modelsGrid.appendChild(modelCard);
    });
}

// ===== ЗАГРУЗКА ПРОМПТОВ =====
function loadPrompts(category) {
    const promptsGrid = document.getElementById('promptsGrid');
    if (!promptsGrid) return;
    
    promptsGrid.innerHTML = '';
    
    const prompts = category === 'all' 
        ? promptsData.all 
        : promptsData.all.filter(p => p.category === category);
    
    prompts.forEach(prompt => {
        const promptCard = document.createElement('div');
        promptCard.className = 'prompt-card';
        promptCard.innerHTML = `
            <span class="prompt-category category-${prompt.category}">
                ${getCategoryName(prompt.category)}
            </span>
            <h4>${prompt.title}</h4>
            <div class="prompt-preview">
                ${prompt.prompt.substring(0, 100)}...
            </div>
            <button class="btn-secondary">
                <i class="fas fa-eye"></i> Показать полностью
            </button>
        `;
        
        // Открываем модальное окно при клике на карточку
        promptCard.addEventListener('click', (e) => {
            // Если кликнули именно на кнопку, всё равно сработает, но защитим от дублирования
            e.stopPropagation();
            showPromptModal(prompt);
        });
        
        promptsGrid.appendChild(promptCard);
    });
}

// ===== НАСТРОЙКА НАВИГАЦИИ =====
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== НАСТРОЙКА СРАВНЕНИЯ =====
function setupComparison() {
    const compareBtn = document.getElementById('compareBtn');
    const model1Select = document.getElementById('model1');
    const model2Select = document.getElementById('model2');
    
    compareBtn.addEventListener('click', compareModels);
    
    model1Select.addEventListener('change', checkAutoCompare);
    model2Select.addEventListener('change', checkAutoCompare);
    
    function checkAutoCompare() {
        if (model1Select.value && model2Select.value && model1Select.value !== model2Select.value) {
            compareModels();
        }
    }
}

// ===== ФУНКЦИЯ СРАВНЕНИЯ =====
function compareModels() {
    const model1Id = document.getElementById('model1').value;
    const model2Id = document.getElementById('model2').value;
    const resultDiv = document.getElementById('comparisonResult');
    
    if (!model1Id || !model2Id) {
        alert('Пожалуйста, выберите обе модели для сравнения');
        return;
    }
    
    if (model1Id === model2Id) {
        alert('Пожалуйста, выберите разные модели для сравнения');
        return;
    }
    
    const model1 = modelsData[model1Id];
    const model2 = modelsData[model2Id];
    
    if (!model1 || !model2) {
        alert('Ошибка загрузки данных моделей');
        return;
    }
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = generateComparisonHTML(model1, model2);
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// ===== ГЕНЕРАЦИЯ HTML ДЛЯ СРАВНЕНИЯ (исправлена: нет undefined) =====
function generateComparisonHTML(model1, model2) {
    const scores1 = model1.scores;
    const scores2 = model2.scores;
    
    // Собираем все ключи из обеих моделей
    const allKeys = new Set([...Object.keys(scores1), ...Object.keys(scores2)]);
    let total1 = 0, total2 = 0;
    allKeys.forEach(key => {
        total1 += scores1[key] || 0;
        total2 += scores2[key] || 0;
    });
    
    return `
        <div class="comparison-header">
            <h3>Сравнение: ${model1.name} vs ${model2.name}</h3>
            <div style="display: flex; gap: 2rem;">
                <div><strong>Общий балл:</strong> <span style="color: var(--primary);">${total1}</span></div>
                <div><strong>Общий балл:</strong> <span style="color: var(--primary);">${total2}</span></div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
            <div class="model-info">
                <h4>${model1.name}</h4>
                <p><strong>Разработчик:</strong> ${model1.developer}</p>
                <p><strong>Лучше для:</strong> ${model1.bestFor.join(', ')}</p>
                <p><strong>Рейтинг:</strong> ${model1.rating}</p>
                <p><strong>Стоимость:</strong> ${model1.price}</p>
                <a href="${model1.link}" target="_blank" class="btn-primary" style="display: inline-block; margin-top: 1rem;">Перейти на сайт</a>
            </div>
            <div class="model-info">
                <h4>${model2.name}</h4>
                <p><strong>Разработчик:</strong> ${model2.developer}</p>
                <p><strong>Лучше для:</strong> ${model2.bestFor.join(', ')}</p>
                <p><strong>Рейтинг:</strong> ${model2.rating}</p>
                <p><strong>Стоимость:</strong> ${model2.price}</p>
                <a href="${model2.link}" target="_blank" class="btn-primary" style="display: inline-block; margin-top: 1rem;">Перейти на сайт</a>
            </div>
        </div>
        
        <h4>Детальное сравнение:</h4>
        <table class="comparison-table">
            <thead>
                <tr><th>Параметр</th><th>${model1.name}</th><th>${model2.name}</th></tr>
            </thead>
            <tbody>
                ${generateComparisonRows(model1, model2, allKeys)}
            </tbody>
        </table>
        
        <div style="margin-top: 2rem; padding: 1.5rem; background: var(--bg-secondary); border-radius: 10px;">
            <h4><i class="fas fa-trophy"></i> Итог сравнения</h4>
            <p>${getComparisonResult(model1, model2, total1, total2)}</p>
            <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                <button class="btn-secondary" onclick="document.getElementById('model1').value = ''; document.getElementById('model2').value = ''; document.getElementById('comparisonResult').style.display = 'none';">
                    <i class="fas fa-redo"></i> Новое сравнение
                </button>
                <button class="btn-primary" onclick="scrollToSection('models')">
                    <i class="fas fa-star"></i> Смотреть все модели
                </button>
            </div>
        </div>
    `;
}

// ===== ГЕНЕРАЦИЯ СТРОК ТАБЛИЦЫ (исправлена: нет undefined) =====
function generateComparisonRows(model1, model2, allKeys) {
    let rows = '';
    const paramNames = {
        'creativity': 'Креативность',
        'accuracy': 'Точность',
        'speed': 'Скорость',
        'context': 'Контекст',
        'cost': 'Стоимость',
        'ease': 'Простота',
        'quality': 'Качество',
        'versatility': 'Универсальность'
    };
    
    allKeys.forEach(param => {
        const value1 = model1.scores[param] !== undefined ? model1.scores[param] : 0;
        const value2 = model2.scores[param] !== undefined ? model2.scores[param] : 0;
        
        let winner = '';
        if (value1 > value2) winner = 'model1';
        if (value2 > value1) winner = 'model2';
        
        rows += `
            <tr>
                <th>${paramNames[param] || param}</th>
                <td>
                    <span class="score ${getScoreClass(value1)}">${value1}/10</span>
                    ${winner === 'model1' ? ' 🏆' : ''}
                </td>
                <td>
                    <span class="score ${getScoreClass(value2)}">${value2}/10</span>
                    ${winner === 'model2' ? ' 🏆' : ''}
                </td>
            </tr>
        `;
    });
    return rows;
}

function getScoreClass(score) {
    if (score >= 9) return 'score-high';
    if (score >= 7) return 'score-medium';
    return 'score-low';
}

function getComparisonResult(model1, model2, total1, total2) {
    if (total1 > total2) {
        return `<strong>${model1.name}</strong> лучше подходит для большинства задач. Выбирайте её, если вам нужен: ${model1.bestFor.slice(0, 3).join(', ')}.`;
    } else if (total2 > total1) {
        return `<strong>${model2.name}</strong> лучше подходит для большинства задач. Выбирайте её, если вам нужен: ${model2.bestFor.slice(0, 3).join(', ')}.`;
    } else {
        return `Обе модели показывают одинаковые результаты. ${model1.name} лучше для: ${model1.bestFor.slice(0, 2).join(', ')}. ${model2.name} лучше для: ${model2.bestFor.slice(0, 2).join(', ')}.`;
    }
}

// ===== ФИЛЬТРЫ ПРОМПТОВ =====
function setupPromptFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.dataset.category;
            loadPrompts(category);
        });
    });
}

// ===== МОДАЛЬНОЕ ОКНО ДЛЯ ПРОМПТОВ =====
function setupModal() {
    const modal = document.getElementById('promptModal');
    const closeBtn = document.querySelector('.close-modal');
    const copyBtn = document.getElementById('copyPrompt');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    copyBtn.addEventListener('click', copyPromptToClipboard);
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showPromptModal(prompt) {
    const modal = document.getElementById('promptModal');
    const title = document.getElementById('modalPromptTitle');
    const text = document.getElementById('modalPromptText');
    const tips = document.getElementById('modalPromptTips');
    
    title.textContent = prompt.title;
    text.textContent = prompt.prompt;
    tips.innerHTML = prompt.tips.replace(/\n/g, '<br>');
    
    modal.style.display = 'flex';
}

function copyPromptToClipboard() {
    const promptText = document.getElementById('modalPromptText').textContent;
    
    navigator.clipboard.writeText(promptText)
        .then(() => {
            const copyBtn = document.getElementById('copyPrompt');
            const originalHTML = copyBtn.innerHTML;
            
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Скопировано!';
            copyBtn.style.background = 'var(--accent)';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.background = '';
            }, 2000);
        })
        .catch(err => {
            console.error('Ошибка копирования: ', err);
            alert('Не удалось скопировать текст. Попробуйте выделить и скопировать вручную.');
        });
}

// ===== КНОПКИ CTA =====
function setupCTAButtons() {
    const tryFirstBtn = document.getElementById('tryFirst');
    const seeComparisonBtn = document.getElementById('seeComparison');
    
    if (tryFirstBtn) {
        tryFirstBtn.addEventListener('click', () => {
            scrollToSection('prompts');
            setTimeout(() => {
                if (promptsData.all.length > 0) {
                    showPromptModal(promptsData.all[0]);
                }
            }, 500);
        });
    }
    
    if (seeComparisonBtn) {
        seeComparisonBtn.addEventListener('click', () => {
            scrollToSection('compare');
            setTimeout(() => {
                document.getElementById('model1').value = 'gpt-4';
                document.getElementById('model2').value = 'claude-3';
                compareModels();
            }, 500);
        });
    }
}

// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
function setupTheme() {
    const themeBtn = document.getElementById('themeSwitch');
    if (!themeBtn) return;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i> <span>Тёмная тема</span>';
    }
    
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        themeBtn.innerHTML = isLight ? '<i class="fas fa-moon"></i> <span>Тёмная тема</span>' : '<i class="fas fa-sun"></i> <span>Светлая тема</span>';
    });
}

// ===== УТИЛИТЫ =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}
window.scrollToSection = scrollToSection;
function getCategoryName(category) {
    const names = {
        'text': 'Текст',
        'image': 'Изображения',
        'code': 'Код',
        'study': 'Учеба'
    };
    return names[category] || category;
}