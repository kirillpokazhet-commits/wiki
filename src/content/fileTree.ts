import { FileSafety, FileTreeNode } from './types'

export const FILE_SAFETY_META: Record<
  FileSafety,
  { label: string; shortHint: string }
> = {
  safe: {
    label: 'Правим свободно',
    shortHint: 'Рабочая зона: тексты, стили, экраны и правила.',
  },
  caution: {
    label: 'Через агента',
    shortHint: 'Настройки проекта — меняй через запрос к Antigravity.',
  },
  'dont-touch': {
    label: 'Не трогать',
    shortHint: 'Служебная папка, обновляется автоматически.',
  },
  secret: {
    label: 'Секретно',
    shortHint: 'Пароли и API-ключи. Не выкладывать на GitHub.',
  },
}

export const SAMPLE_FILE_TREE: FileTreeNode[] = [
  {
    id: 'folder-agents',
    name: '.agents/',
    type: 'folder',
    safety: 'safe',
    shortRole: 'Правила и навыки для Antigravity',
    explanation:
      'Здесь лежат постоянные правила (Rules) и пошаговые инструкции (Skills). Antigravity читает эту папку сам, чтобы держать твой стиль без повторений в каждом чате.',
    figmaAnalogy: 'Редполитика и гайдлайн на первой странице проекта.',
    canEdit: 'Дополняй обычным текстом по мере роста проекта.',
    relatedTermId: 'skill',
    children: [
      {
        id: 'file-rules',
        name: 'rules/infostyle.md',
        type: 'file',
        safety: 'safe',
        shortRole: 'Постоянные правила стиля и кода',
        explanation:
          'Обычный текстовый файл с требованиями: какой шрифт использовать, откуда брать цвета и в каком стиле писать тексты.',
        figmaAnalogy: 'Лист правил дизайн-системы.',
        canEdit: 'Правится руками или через агента.',
        relatedTermId: 'rules',
      },
      {
        id: 'file-skill',
        name: 'skills/mobile-check/SKILL.md',
        type: 'file',
        safety: 'safe',
        shortRole: 'Пошаговый навык проверки',
        explanation:
          'Сценарий для повторяющейся задачи — например, проверка вёрстки на ширине 390px перед публикацией.',
        figmaAnalogy: 'Чек-лист дизайн-ревью, который не приходится пересказывать.',
        canEdit: 'Настраивается один раз и экономит время в каждом проекте.',
        relatedTermId: 'skill',
      },
    ],
  },
  {
    id: 'folder-src',
    name: 'src/',
    type: 'folder',
    safety: 'safe',
    shortRole: 'Основная рабочая папка сайта',
    explanation:
      'От слова source («исходники»). Внутри лежат тексты, экраны, кнопки и стили. В эту папку ты заходишь почти при каждой правке.',
    figmaAnalogy: 'Рабочий холст Figma со всеми фреймами и компонентами.',
    canEdit: 'Основное место работы.',
    relatedTermId: 'file-tree',
    children: [
      {
        id: 'folder-content',
        name: 'content/',
        type: 'folder',
        safety: 'safe',
        shortRole: 'Тексты, уроки, словарь и кейсы',
        explanation:
          'Контент вынесен отдельно от кода интерфейса. Правка заголовка, термина или кейса здесь не задевает вёрстку.',
        figmaAnalogy: 'Отдельный документ с копирайтингом для макета.',
        canEdit: 'Безопасно править руками и через агента.',
      },
      {
        id: 'folder-components',
        name: 'components/',
        type: 'folder',
        safety: 'safe',
        shortRole: 'Повторяемые блоки интерфейса',
        explanation:
          'Кнопки, карточки, поиск, шторка терминов. Обновил компонент в одном месте — изменения применились по всему сайту.',
        figmaAnalogy: 'Мастер-компоненты (Main Components) в Figma.',
        canEdit: 'Удобно править точечно, указывая конкретный файл агенту.',
      },
      {
        id: 'folder-styles',
        name: 'styles/tokens.css',
        type: 'folder',
        safety: 'safe',
        shortRole: 'Дизайн-токены: цвета, шрифты, радиусы',
        explanation:
          'Все цвета светлой и тёмной темы, размеры шрифтов и скругления собраны в одном месте.',
        figmaAnalogy: 'Variables и Styles в Figma.',
        canEdit: 'Подходит для быстрой настройки палитры и типографики.',
      },
      {
        id: 'file-app',
        name: 'App.tsx',
        type: 'file',
        safety: 'caution',
        shortRole: 'Сборка экранов и навигации',
        explanation:
          'Соединяет шапку, боковое меню, таб-бар, поиск и переключение разделов.',
        figmaAnalogy: 'Схема переходов прототипа (Prototype Flows).',
        canEdit: 'Лучше менять через Antigravity, чтобы не сломать навигацию.',
      },
    ],
  },
  {
    id: 'folder-public',
    name: 'public/',
    type: 'folder',
    safety: 'safe',
    shortRole: 'Картинки, иконки, файлы для iPhone',
    explanation:
      'Готовые статичные файлы: логотипы, иконка для экрана «Домой» в iOS и превью для ссылок в мессенджерах.',
    figmaAnalogy: 'Папка с экспортированными SVG и PNG.',
    canEdit: 'Можно добавлять и заменять файлы напрямую.',
  },
  {
    id: 'file-index',
    name: 'index.html',
    type: 'file',
    safety: 'caution',
    shortRole: 'Входной файл и заголовок вкладки',
    explanation:
      'Браузер открывает его первым. Здесь указаны название вкладки, шрифты и мета-теги для iPhone и соцсетей.',
    figmaAnalogy: 'Обложка и настройки отображения файла проекта.',
    canEdit: 'Заголовок и мета-теги меняются просто; структуру лучше не удалять.',
  },
  {
    id: 'file-package',
    name: 'package.json',
    type: 'file',
    safety: 'caution',
    shortRole: 'Опись проекта и команды запуска',
    explanation:
      'Хранит команды (например, npm run dev и npm run build) и список установленных библиотек.',
    figmaAnalogy: 'Список подключённых плагинов проекта.',
    canEdit: 'Обычно обновляется сам при установке новых пакетов.',
    relatedTermId: 'package-json',
  },
  {
    id: 'file-env',
    name: '.env',
    type: 'file',
    safety: 'secret',
    shortRole: 'Сейф для паролей и API-ключей',
    explanation:
      'Хранит токены Telegram-ботов, ключи оплаты и доступы к базам. Никогда не отправляется на GitHub.',
    figmaAnalogy: 'Пароль от аккаунта: нужен для работы, но не лежит в макете.',
    canEdit: 'Храни локально и в настройках хостинга. Всегда проверяй .gitignore.',
    relatedTermId: 'env',
  },
  {
    id: 'file-gitignore',
    name: '.gitignore',
    type: 'file',
    safety: 'caution',
    shortRole: 'Фильтр: что не уходит на GitHub',
    explanation:
      'Список служебных и секретных файлов, которые Git пропускает. Обязательно включает node_modules и .env.',
    figmaAnalogy: 'Исключение черновиков при экспорте.',
    canEdit: 'Настраивается один раз на старте.',
    relatedTermId: 'gitignore',
  },
  {
    id: 'folder-node-modules',
    name: 'node_modules/',
    type: 'folder',
    safety: 'dont-touch',
    shortRole: 'Склад скачанных библиотек',
    explanation:
      'Создаётся командой npm install по списку из package.json. Весит сотни мегабайт, но восстанавливается за 10 секунд.',
    figmaAnalogy: 'Системные файлы самой программы Figma.',
    canEdit: 'Не редактируй руками и не загружай на GitHub.',
    relatedTermId: 'node-modules',
  },
]
