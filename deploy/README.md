# Размещение borziydog.space

Сайт Next.js: `https://borziydog.space`. Админка: `https://admin.borziydog.space`.
API, PostgreSQL, Next.js и Nginx админки не публикуют собственные порты.
Только Caddy принимает подключения на TCP 80 и 443; SSH остаётся на 22.

## Сборка на компьютере

Соседние папки на ПК должны называться `PortfolioSite`, `PortfolioApi`, `Vizitka-Admin`.
Из PowerShell в `PortfolioSite` запустите:

```powershell
.\deploy\build-images.ps1
```

Скрипт собирает Linux-образы и сохраняет `deploy/portfolio-images.tar`.
Нужен работающий Docker Desktop в режиме Linux containers.
Значения `build-only-not-for-deployment` используются только для разбора Compose при сборке,
в образы и production-конфигурацию они не записываются.
Для очередного релиза используйте `-ImageTag 2026-11-24-1`; на VPS задайте тот же `IMAGE_TAG` в `.env.prod`.
Сохраняйте предыдущий архив образов для отката приложения.

Next.js собирается без подключения к живому API. Данные запрашиваются при посещении сайта
по внутреннему адресу `http://api:3001`; существующее кеширование сохраняется.
Картинки в production используют `/uploads/...` на том же домене.
Локальная `.env` для разработки не изменяется и не попадает в образы.

SEO использует основной адрес `https://borziydog.space`: canonical, Open Graph и sitemap.
Для другого домена задайте `SITE_URL=https://ваш-домен` при сборке и запуске Next.js.
`/sitemap.xml` получает опубликованные проекты из API при запросе; сборка не требует живого API.
После размещения добавьте сайт в Google Search Console и Яндекс Вебмастер,
подтвердите владение доменом и отправьте `/sitemap.xml`.

## DNS

У DNS-провайдера создайте A-записи `@` и `admin`, направленные на публичный IPv4 VPS.
Если настроена AAAA-запись, она должна вести на IPv6 того же VPS; иначе удалите ошибочную запись.
Для первого запуска используйте прямое подключение к серверу, без дополнительного CDN-прокси.
Firewall у VPS-провайдера также должен разрешать TCP 22, 80 и 443.

## Первый запуск на VPS

Перенесите `compose.yaml`, `Caddyfile`, `init-env.sh`, этот README и архив образов
в `/srv/projects/portfolio`. Исходники, `node_modules` и локальные `.env` переносить не требуется.
Выполняйте из этой папки:

```bash
sudo docker image load -i portfolio-images.tar
sh init-env.sh
sudo docker compose --env-file .env.prod -f compose.yaml config --quiet
sudo docker compose --env-file .env.prod -f compose.yaml up -d --no-build
sudo docker compose --env-file .env.prod -f compose.yaml ps -a
```

`init-env.sh` создаёт случайные пароли и JWT-секреты в `.env.prod`, доступном только владельцу.
Повторный запуск сохраняет существующие значения. Не публикуйте этот файл.
Проверьте, что `SITE_ADDRESS` и `ADMIN_ADDRESS` указаны без `http://`: тогда Caddy включит HTTPS.
Caddy самостоятельно получает сертификаты после обновления DNS; сертификаты сохраняются в томе.

Логин и первоначальный пароль админки можно посмотреть на сервере:

```bash
grep '^INITIAL_ADMIN_' .env.prod
```

Войдите на `https://admin.borziydog.space` и смените пароль в настройках.
Проверьте сайт, вход/выход, загрузку изображения и страницу отдельного проекта.
После первого входа начальный пароль в `.env.prod` не меняет пароль существующего пользователя.
Для диагностики: `sudo docker compose --env-file .env.prod -f compose.yaml logs --tail=80 api site caddy`.

## Перенос существующего контента

Существующая база на ПК не меняется. В локальной админке откройте «Импорт и экспорт» и скачайте ZIP.
В серверной админке импортируйте его, проверьте изображения и опубликуйте проекты:
импорт создаёт черновики. Переносятся проекты и изображения, но не пароли и сессии.
Фронтенд кеширует проекты на часы, как и до размещения; после импорта для немедленного обновления
перезапустите `site`: `sudo docker compose --env-file .env.prod -f compose.yaml restart site`.

## Обновление

Сделайте резервную копию до обновления. Перенесите новый архив и повторите `docker image load`.
Для повторного применения миграций:

```bash
sudo docker compose --env-file .env.prod -f compose.yaml run --rm --no-deps migrate
sudo docker compose --env-file .env.prod -f compose.yaml up -d --no-build
```

Не используйте `down -v`: это удалит постоянные тома с базой и изображениями.
Не удаляйте том Caddy с сертификатами. Не откатывайте миграции простым переключением образа:
откат приложения требует совместимости схемы БД либо восстановления резервной копии.

## Резервное копирование

Сохраняйте `.env.prod`, дамп PostgreSQL и содержимое тома `uploads` за пределами VPS.
Выполняйте из папки с Compose. Для согласованного первого бэкапа остановите сайт и API:

```bash
mkdir -p backups
chmod 700 backups
sudo docker compose --env-file .env.prod -f compose.yaml stop site api
sudo docker compose --env-file .env.prod -f compose.yaml exec -T postgres pg_dump -U portfolio -d portfolio -Fc > backups/portfolio.dump
sudo docker compose --env-file .env.prod -f compose.yaml run --rm --no-deps --entrypoint tar api -czf - -C /app/uploads . > backups/uploads.tar.gz
sudo docker compose --env-file .env.prod -f compose.yaml start api site
chmod 600 backups/portfolio.dump backups/uploads.tar.gz
```

Копии содержат личные данные; храните их приватно и проверьте восстановление в отдельном окружении.
Если копирование завершилось ошибкой, всё равно запустите `api site` обратно.
Команды выше перезаписывают одноимённые файлы: перед следующей копией сохраните старые вне VPS.
На диске 15 ГБ следите за свободным местом (`df -h /`, `sudo docker system df`).
Логи контейнеров ограничены 30 МБ на сервис. Лимиты памяти рассчитаны на небольшой трафик
и требуют наблюдения после запуска: `sudo docker stats --no-stream`.

Обновления `unattended-upgrades` относятся к ОС; Docker-образы приложения, PostgreSQL и Caddy
нужно обновлять отдельно с резервной копией и проверкой совместимости.
