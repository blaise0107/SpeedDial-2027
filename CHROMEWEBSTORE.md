# Chrome Web Store Listing — Speed Dial [FVD] - New Tab Page, 3D, Sync...

> Last Updated: 2026-12-19

Текущий статус распространения: расширение распространяется как распакованное с GitHub
(`https://github.com/blaise0107/SpeedDial-2027`). Публикация в Chrome Web Store не выполнялась;
этот файл — источник правды для будущих полей листинга, обоснований разрешений и раскрытия данных.

## Store Listing

**Extension Name** [REQUIRED]
Speed Dial [FVD] - New Tab Page, 3D, Sync...

**Short Description** [REQUIRED]
Новая вкладка с 3D-плитками избранных сайтов, группами, поиском по плиткам и настройками без рекламы и телеметрии.

**Detailed Description** [REQUIRED]
Заменяет страницу новой вкладки в Chrome на настраиваемый экран быстрого доступа к сайтам.

Плитки сайтов можно группировать, перетаскивать, закреплять в нужном порядке; есть 3D-режим отображения, список самых посещаемых и недавно закрытых вкладок, быстрый поиск по плиткам по названию и адресу (от 2 символов), поисковая строка с выбором провайдера (Google, Яндекс, DuckDuckGo, Bing, YouTube, Reddit). Превью плиток создаются автоматически при добавлении сайта, настройки и плитки экспортируются в файл и импортируются обратно (превью в файл добавляются по желанию и сжимаются). Интерфейс на русском языке и работает полностью локально: реклама, телеметрия и мёртвые внешние серверы исходного расширения удалены.

Как пользоваться: откройте новую вкладку — увидите свои группы плиток. Добавление сайта — через контекстное меню страницы или кнопку расширения на тулбаре. Настройки — через шестерёнку на странице новой вкладки, там же экспорт и импорт в файл.

Разрешения используются только для работы самой страницы новой вкладки: снятия превью добавленных сайтов, списков посещённых и недавно закрытых вкладок, хранения настроек и плиток на устройстве. Данные не собираются и не передаются третьим лицам.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Замена страницы новой вкладки экраном быстрого доступа (плитками) к избранным сайтам.

**Primary Language** [REQUIRED]
Russian (ru), English fallback

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `images/icons/128x128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | ⬜ Not created | — |
| Screenshot 2 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | — |
| Screenshot 3 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | — |
| Screenshot 4 | 1280×800 or 640×400 | ⬜ Not created | — |
| Screenshot 5 | 1280×800 or 640×400 | ⬜ Not created | — |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | — |
| Marquee Promo Tile | 1400×560 | ⬜ Not created | — |

### Screenshot Notes
Снимок страницы новой вкладки с группами плиток в обычном и 3D-режиме, меню выбора поискового провайдера.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `tabs` | permissions | Открывать плитки и Speed Dial во вкладках, восстанавливать недавно закрытые вкладки, определять URL активной вкладки при добавлении сайта через кнопку расширения. |
| `history` | permissions | Списки «Самые посещаемые» и «Недавно закрытые» на странице новой вкладки строятся из истории посещений браузера. |
| `unlimitedStorage` | permissions | База плиток, групп и превью-картинок хранится локально (IndexedDB) и может превышать квоту обычного хранилища расширения для больших коллекций. |
| `contextMenus` | permissions | Пункт «Добавить в Speed Dial» в контекстном меню страницы и файловые действия с плитками. |
| `storage` | permissions | Настройки, группы и плитки хранятся в `chrome.storage` и локальной базе на устройстве пользователя. |
| `idle` | permissions | Автоматический локальный бэкап базы выполняется только когда браузер простаивает, чтобы не замедлять работу. |
| `scripting` | permissions | Внедрение сценариев захвата превью страницы и добавления открытой страницы в плитки по действию пользователя. |
| `activeTab` | permissions | Обработка клика по кнопке расширения на текущей вкладке (добавить текущий сайт в плитки) — только по явному жесту пользователя. |
| `downloads` | permissions | Скачивание файла экспорта настроек и бэкапа базы, созданного пользователем в настройках. |
| `<all_urls>` | host_permissions | Скриншоты превью для любого сайта, который пользователь добавляет в плитки, и чтение заголовка текущей страницы при добавлении. Сужается пользователем вручную в настройках расширения. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Personally identifiable info | No | — | — | No |
| Health info | No | — | — | No |
| Financial info | No | — | — | No |
| Authentication info | No | — | — | No |
| Personal communications | No | — | — | No |
| Location | No | — | — | No |
| Web history | Read locally only | No | Списки «Самые посещаемые» / «Недавно закрытые» на странице новой вкладки | No |
| User activity | Stored locally only | No | Плитки, группы, настройки и их превью на устройстве пользователя | No |
| Website content | Read locally only | No | Заголовок и скриншот страницы, которую пользователь сам добавляет в плитки; при добавлении сайта запрашивается только домен у сервиса favicon-иконок Google (`s2/favicons`) | No |

Телеметрия, аналитика и рекламные запросы удалены: обращения к `fvdspeeddial.com`, `everhelper.pro`
и Google Analytics отсутствуют в рабочем коде (остались только комментарии), вызовы аналитики —
no-op заглушки. Синхронизация через EverSync/EverHelper удалена, данные хранятся локально.

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
Не опубликован. Текст политики — раздел «Privacy & Data Use» выше; перед подачей в магазин
нужно разместить по публичному URL (например, GitHub Pages этого репозитория).

## Distribution

**Visibility**: Public (GitHub)
**Regions**: All regions

Публикация в Chrome Web Store не выполнялась, расширение распространяется распакованным пакетом с GitHub.

## Developer Info

**Publisher Name** [REQUIRED]
blaise0107

**Contact Email** [REQUIRED]
Указывается при подаче в Chrome Web Store (публично отображается в листинге).

**Support URL / Email** [RECOMMENDED]
https://github.com/blaise0107/SpeedDial-2027/issues

**Homepage URL** [RECOMMENDED]
https://github.com/blaise0107/SpeedDial-2027

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.81.11 | 2026-12-19 | Релиз на GitHub: клинап EverSync/EverHelper, рекламы и мёртвых серверов; экспорт/импорт в файл с опциональными превью (сжатие 480px JPEG); меню поисковых провайдеров с Яндекс и иконками; поиск по плиткам без учёта регистра; исправлены отсутствующие ключи локализации и inline-обработчик в шаблоне | Published (GitHub, не Web Store) |

## Review Notes

### Known Issues / Limitations
- `host_permissions: <all_urls>` — нужен для скриншотов превью любого добавляемого пользователем сайта; ревьюер может запросить обоснование (см. таблицу разрешений).
- Legacy-код: `eval()` в `js/colorpicker/jscolor.js` и `js/newtab/contextmenu/dhtmlxmenu.js` унаследован от оригинала; при срабатывании блокируется CSP расширений. Рабочие пути их не вызывают.
- Скриншоты для листинга магазина не созданы — сделать перед подачей в Web Store.
- Privacy Policy URL не опубликован — обязателен перед подачей в Web Store.

### Rejection History
Отклонений нет (подач в Web Store не было).
