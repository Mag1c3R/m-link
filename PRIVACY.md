# Политика конфиденциальности M-Link

_Обновлено: 3 декабря 2026 г._ · [English version below](#m-link-privacy-policy)

M-Link — это расширение для браузера и программа-помощник, которые подключают браузер к прокси-серверам пользователя. Мы не собираем и не получаем никаких данных пользователей.

## Что хранится и где

Все данные хранятся только на твоём компьютере:

- **В расширении** (локальное хранилище браузера): ссылки на подписки, список серверов, выбранный сервер, настройки (режим сайтов, списки доменов, порт, User-Agent), результаты замера пинга.
- **В папке помощника** (`MLink` в папке данных приложений системы):
  - `config.json`: настройки текущего сервера. Без них ядро sing-box не запустится.
  - `helper.log`: технический журнал (запуск и остановка ядра, ошибки). В нём могут быть адреса серверов и последние строки сообщений ядра об ошибках.

- **Текущая вкладка:** когда ты открываешь окно расширения, оно видит адрес открытой вкладки, чтобы показать переключатель «VPN / Напрямую» для этого сайта. Адрес никуда не отправляется и не сохраняется. Сохраняется только правило, если ты сам нажал переключатель.
- **Подсказка о заблокированных сайтах** (выключена по умолчанию). Если ты её включишь, Chrome спросит разрешение видеть ошибки загрузки страниц (`webNavigation`). Расширение смотрит только, не оборвалась ли загрузка открытой страницы с ошибкой, похожей на блокировку, и показывает подсказку на этой вкладке. Адрес и ошибка хранятся в памяти браузера до закрытия вкладки и никуда не отправляются. История посещений не собирается. При выключении подсказки разрешение возвращается.
- **Настройки WebRTC:** пока VPN включён, расширение запрещает WebRTC соединяться в обход прокси, чтобы он не раскрыл твой настоящий IP. После отключения VPN настройка возвращается к прежней.

Расширение и помощник **не отправляют разработчику ничего**: ни историю посещений, ни адреса сайтов, ни подписки, ни статистику или аналитику.

## Какие сетевые запросы выполняются

- **Скачивание подписок** по ссылкам, которые добавил ты сам, у твоего поставщика подписки. Запрос выполняет помощник и передаёт заголовок `User-Agent: M-Link/<версия>`. Самому расширению доступ к сайтам не нужен.
- **Идентификатор устройства (HWID):** вместе с запросом подписки помощник передаёт твоему поставщику подписки случайный идентификатор этой установки расширения (16 символов), название системы, её версию и браузер — так же, как это делают другие VPN-клиенты. По нему сервис отличает твои устройства и применяет их лимит. Идентификатор не связан с компьютером и меняется при переустановке расширения. Передачу можно выключить в настройках.
- **Служебный файл с GitHub** раз в сутки: `remote-config.json` из репозитория проекта. В нём номер актуальной версии помощника и текст рекламного блока. Запрос не содержит никаких данных о тебе, но GitHub, как любой сайт, видит IP-адрес.
- **Трафик браузера** идёт через выбранный тобой сервер, а при режиме «все, кроме списка» или «только список» — напрямую для указанных сайтов. Что видит и хранит сервер, определяет его владелец, а не M-Link.
- **Замер пинга:** запрос к `https://www.gstatic.com/generate_204` через каждый проверяемый сервер. Тот же запрос раз в минуту идёт через подключённый сервер, чтобы заметить, что он перестал отвечать (автозамену можно выключить в настройках).
- **Отчёт для поддержки** составляется только по нажатию кнопки в настройках и попадает в буфер обмена. Сам он никуда не отправляется. В нём версии, настройки и журнал помощника; ссылки на подписки, ключи и адреса серверов из него вырезаются.
- **Обновление помощника:** помощник версии 1.1 и новее раз в сутки (и когда ты нажимаешь «Обновить» или «Проверить обновления») узнаёт у `api.github.com` номер последнего релиза этого проекта и, если он новее, скачивает архив с `github.com`. Запрос не содержит данных о тебе.
- **Обновление расширения** проверяет сам Chrome через Интернет-магазин Chrome, как для любого расширения. Кнопка «Проверить обновления» просто просит его сделать это сейчас.
- **Ссылки «Скачать помощник», «Продлить» и рекламный блок** открывают GitHub, сайт или Telegram-бот сервиса только по твоему нажатию.

## Третьи стороны

Данные не продаются и не передаются третьим лицам. Сторонние сервисы получают запросы только в описанных выше случаях: твой поставщик подписки, твои серверы, Google (замер пинга), GitHub (служебный файл и проверка обновлений раз в сутки, ссылки по нажатию) и Telegram (только по нажатию на ссылку).

## Как удалить данные

- Удали подписку в расширении: она стирается вместе со списком серверов.
- Удали расширение из браузера: браузер стирает все его данные.
- Удали помощник: на Windows через «Параметры» → «Приложения» (M-Link Helper), на macOS и Linux командой удаления из README или `uninstall.sh` из архива. Удаляются помощник, его журнал и конфиг.

## Открытый исходный код

Код расширения и помощника открыт: https://github.com/Mag1c3R/m-link

## Связь

Вопросы и сообщения об ошибках: https://github.com/Mag1c3R/m-link/issues

---

# M-Link Privacy Policy

_Last updated: December 3, 2026_

M-Link is a browser extension and a companion helper app that connect the browser to the user's own proxy servers. We do not collect or receive any user data.

## What is stored and where

All data stays on the user's device:

- **In the extension** (browser local storage): subscription links, the server list, the selected server, settings (site mode, domain lists, port, User-Agent) and latency results.
- **In the helper folder** (`MLink` in the system application data folder):
  - `config.json`: the settings of the current server, needed to start the sing-box core.
  - `helper.log`: a technical log (core start/stop, errors). It may contain server addresses and the last lines of core error messages.

- **Current tab:** when the user opens the extension window, it reads the address of the active tab to show the "VPN / Direct" switch for that site. The address is not sent anywhere and is not stored; only a rule the user creates with the switch is stored.
- **Blocked-site hint** (off by default). If the user turns it on, Chrome asks for permission to see page loading errors (`webNavigation`). The extension only checks whether the open page failed to load with an error typical of blocking and shows a hint on that tab. The address and error are kept in browser memory until the tab is closed and are never sent anywhere. No browsing history is collected. Turning the hint off gives the permission back.
- **WebRTC setting:** while the VPN is on, the extension stops WebRTC from connecting outside the proxy so it can't reveal the real IP. The setting is restored when the VPN is turned off.

Neither the extension nor the helper sends **anything** to the developer: no browsing history, no site addresses, no subscriptions, no statistics or analytics.

## Network requests

- **Subscription download** from the links the user added, sent to the user's subscription provider. The request is made by the helper app with the header `User-Agent: M-Link/<version>`. The extension itself has no access to websites.
- **Device ID (HWID):** along with the subscription request, the helper sends the user's subscription provider a random identifier of this extension install (16 characters), the system name, its version and the browser, as other VPN clients do. The service uses it to tell the user's devices apart and apply its device limit. The identifier is not tied to the computer and changes when the extension is reinstalled. Sending it can be turned off in settings.
- **A config file from GitHub** once a day: `remote-config.json` from the project repository. It contains the current helper version and the text of the promo block. The request carries no user data, but GitHub, like any website, sees the IP address.
- **Browser traffic** goes through the server selected by the user, or directly for sites excluded by the user's rules. What a server sees or logs is determined by its operator, not by M-Link.
- **Latency test:** a request to `https://www.gstatic.com/generate_204` through each server being tested. The same request is made once a minute through the connected server to notice when it stops responding (auto-switch can be turned off in settings).
- **Support report** is created only when the user clicks the button in settings and is copied to the clipboard. It is not sent anywhere. It contains versions, settings and the helper log; subscription links, keys and server addresses are stripped from it.
- **Helper updates:** helper 1.1 and later asks `api.github.com` once a day (and when the user clicks "Update" or "Check for updates") for the latest release of this project and, if it is newer, downloads the archive from `github.com`. The request carries no user data.
- **Extension updates** are checked by Chrome itself through the Chrome Web Store, as for any extension. The "Check for updates" button just asks Chrome to do it now.
- **"Download helper", "Renew" and promo links** open GitHub, the service's site or Telegram only when the user clicks them.

## Third parties

Data is not sold or shared with third parties. Third-party services receive requests only in the cases listed above: the user's subscription provider, the user's servers, Google (latency test), GitHub (the daily config file and update check, links on click) and Telegram (only on click).

## Deleting data

- Remove a subscription in the extension: its server list is deleted too.
- Uninstall the extension: the browser deletes all of its data.
- Remove the helper: on Windows via Settings → Apps (M-Link Helper), on macOS and Linux with the uninstall command from the README or `uninstall.sh` from the archive. The helper, its log and config are removed.

## Open source

The source code of the extension and the helper is public: https://github.com/Mag1c3R/m-link

## Contact

Questions and bug reports: https://github.com/Mag1c3R/m-link/issues
