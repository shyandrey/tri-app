# Версии и история релизов 300W

Версии различаются по окружению: по CAL-07E observation 2026-12-04 Production — **1.0.1 / сезон 2026**, Preview — **1.1.0 / сезон 2027**. Это датированное evidence, не свежая live-проверка; SHA и текущий scope см. [CURRENT STATE](PROJECT_BOARD.md#current-state). `package.json` описывает выбранную source revision, не автоматически оба deployment. Исторические version tags не перемещаются на последующие data/UI releases.

Текущий release path: согласование version/description → синхронизация package/lock и approved public metadata → checks по scope → разрешённая Git publication → exact-SHA `release:prepare/preflight/deploy/smoke` по [runbook](deployment-cloudflare.md#universal-manual-release-cli-post-devops-01). `release:qualify` — read-only, не разрешение publish. Technical CHANGELOG сохраняется отдельно. CI manual-only; теги и release announcements требуют собственного разрешения.

## UI-08B — действующая политика публичного описания (2026-11-17)

- `package.json` задаёт версию; `release/public-release.json` содержит только публичные version/description и запись согласования. Для исторического согласования `1.0.1` текст «Первый релиз 300W» прямо задан владельцем в задаче UI-08B. Это основание текущего согласования, не реконструкция прошлых approvals.
- About импортирует `.generated/public-release.ts`: только version/description, без approval evidence и технических notes. По умолчанию видна версия; описание открывается нативным disclosure. CHANGELOG и `.generated/current-release.ts` остаются внутренними данными, не источником публичного текста.
- При **каждом изменении версии** сначала подготовить предложенный публичный текст и запросить явное согласование владельца точной пары version/description. До него запрещена публикация новой версии или текста. Те же требования действуют для правки публичного описания без смены версии. Не выводить текст автоматически из commits или CHANGELOG.
- Только после фактического approval записать `approval.status: approved`, точную ссылку/идентификатор решения в `approval.reference` и SHA256 от UTF-8 `JSON.stringify({version, description})` (порядок ключей именно такой). Для черновика использовать status `pending`; не копировать старое согласование на новую версию.
- `scripts/public-release.mjs` проверяет версию, обязательное approval и digest при `npm run metadata`, перед dev/build. Отсутствующие/неполные metadata, другая версия и изменённый текст со старым digest останавливают build. Генератор не придумывает согласование и не подставляет CHANGELOG при ошибке.
- Digest — защита от случайного изменения после review, **не криптографическая подпись владельца**. Человек с правом редактирования может переписать запись: при Git publication необходимо сверять reference с реальным решением владельца. Approval публичного текста не разрешает автоматически commit, deployment или tag.
- Технический CHANGELOG, аудит и release evidence сохраняются отдельно без удаления истории. Generated-файлы не редактировать вручную и не коммитить.

Целевые проверки: `node --test scripts/test-public-release.mjs scripts/test-versioning.mjs`; `node scripts/test-public-release-browser.mjs` — только локальный About smoke.

## Исторические источники истины (REL-01A / REL-06)

Следующий раздел сохраняет прежние решения и снимок состояния; правила UI и публикации публичного текста выше заменяют прежнюю связь About с CHANGELOG.


- [package.json](../package.json): единственное редактируемое значение текущей версии. В локальном REL-01A candidate — `1.0.0` по owner approval; опубликованные окружения остаются `0.0.0`. Publication/deployment/tag требуют отдельных разрешений.
- [CHANGELOG.md](../CHANGELOG.md): полная история подтверждённых **нумерованных релизов**, newest first, и pending changes в `Unreleased`. Существовавшие deployment SHA не превращаются задним числом в придуманные версии. В проверенном локальном Git release tags отсутствуют; подтверждённой истории нумерованных публикаций не предоставлено.
- [build-metadata.mjs](../scripts/build-metadata.mjs) читает package и changelog при `npm run metadata`, автоматически перед dev/build. `.generated/build-metadata.ts` используется UI и Worker `/api/health`; `.generated/current-release.ts` содержит только текущие notes. Generated-файлы не редактировать и не коммитить.
- [MorePage.tsx](../src/pages/MorePage.tsx) показывает только версию и короткий заголовок текущего релиза, без раскрываемых подробностей (REL-06). История в приложение не включается; Markdown не исполняется как HTML.
- `0.0.0` использует `Unreleased` с явной пометкой предварительной версии. Любая другая версия требует соответствующего раздела changelog; при его отсутствии metadata/build завершается ошибкой.

## Политика SemVer

Используем стабильные `MAJOR.MINOR.PATCH` без ведущих нулей. Первый публичный релиз — `1.0.0` только после согласования. PATCH — совместимые исправления; MINOR — совместимые пользовательские возможности; MAJOR — несовместимые изменения публичного поведения/API или контрактов данных. Pre-release/build suffix пока не поддерживается валидатором; введение требует отдельного изменения и тестов. Внутренний commit или deployment не обязывает повышать версию. Hotfix опубликованной версии получает новый PATCH, существующий tag не перемещается.

Commit — снимок исходников. Deployment — установленный Worker/build, имеет собственные version/deployment IDs. Release — согласованная публикация продукта с SemVer, notes, immutable Git tag и проверенным SHA. Одна версия может иметь несколько deployment IDs, например из-за secrets; это не новые продуктовые релизы.

## Формат changelog и подготовка notes

Сначала `## [Unreleased]`, затем `## [X.Y.Z] — YYYY-MM-DD` в обратном порядке дат. Каждый раздел содержит ровно один `Title: ...` (короткая русская аннотация), затем нужные `### Added`, `### Changed`, `### Fixed`, `### Technical` и plain-text строки `- ...`. Не использовать вложенные списки, Markdown/HTML в notes или произвольные подразделы. Не дублировать тексты notes в UI. Для опубликованных разделов обязательны `SHA: <40 lowercase hex>` и `Tag: vX.Y.Z`; при подготовке release commit разрешена символическая ссылка `SHA: tag:vX.Y.Z` (разрешается через Git tag, не случайный/предыдущий SHA); в Unreleased этих полей нет. Полные секции остаются в репозитории и metadata; About не отображает их.

Вносить только проверенные изменения, не секреты и не личные данные. Текущий Unreleased описывает подготовку первой публичной версии; он не свидетельство её публикации. При выпуске переносить согласованные notes в раздел версии, а Unreleased оставлять для дальнейшей подготовки (например Technical: «Новые изменения пока не запланированы»). Исторические разделы сохранять; исправления ошибочных notes проводить отдельным документированным commit.

## Исторический REL-01A checklist и SHA/tag traceability

1. Согласовать scope, версию и release notes; прочитать [Project Board](PROJECT_BOARD.md), зафиксировать Production baseline. Выбрать плановую дату публикации; до Production acceptance это план, не утверждение о состоявшемся релизе.
2. Обновить `package.json.version`, `package-lock.json.version` и `package-lock.json.packages[""].version` одинаково, без изменения зависимостей. В REL-01A все три значения согласованно подготовлены как `1.0.0`; это ещё не опубликованный релиз.
3. Подготовить окончательные пользовательские notes в `CHANGELOG.md`, раздел версии с плановой датой, `Tag: vX.Y.Z` и `SHA: tag:vX.Y.Z`. Оставить Unreleased для следующих изменений. Символическая ссылка решает невозможность записать SHA commit внутрь самого себя; она не означает, что tag уже существует или релиз опубликован.
4. Выполнить metadata generation, versioning/Foundation tests, build, release gate и browser checks. Сверить версии package/lock/UI/API, notes и diff. Все тестовые будущие релизы — независимые fixtures; реальная история не дополняется синтетическими записями.
5. После review и отдельного разрешения commit/push зафиксировать release changes. Полученный SHA назвать **R** и записать в deployment approval. Никаких новых code/config commits поверх R между Preview и Production.
6. После Preview approval подтвердить `git rev-parse HEAD` = R, чистый tracked tree и правильные bindings. Выполнить `npm run deploy:preview`, затем `npm run check:preview -- --expected-sha <R>`. Проверить, что build не получает чужой SHA через BUILD_COMMIT/CF_WORKERS_BUILD_COMMIT/CF_PAGES_COMMIT_SHA/GITHUB_SHA; production identity берётся из фактического build metadata, а не из символической ссылки changelog.
7. Выполнить Preview UI/device review и получить отдельное owner approval Production deployment именно R. Исправления требуют нового reviewed SHA, повторных checks и Preview review.
8. Непосредственно перед Production повторно подтвердить HEAD = R, чистый tracked tree, согласованную ветку/remote, Production baseline, secrets/bindings и изоляцию Preview. Если checkout уже другой — STOP; не выполнять deployment из нового HEAD и не отбрасывать локальные изменения ради R.
9. Выполнить один отдельно разрешённый `npm run deploy:production` из R. Не создавать документационный commit до этой операции. Не выполнять миграции, seed или secret changes ради версии.
10. Выполнить `npm run check:production -- --expected-sha <R>`, проверить UI/API version, assets, News/Feedback и owner E2E. Записать фактическую дату, Worker version/deployment IDs. При ошибке STOP; без автоматического повторного deploy или rollback.
11. Только после успешных Production checks и owner acceptance, с отдельным разрешением tag/push, создать annotated tag `vX.Y.Z` на **явно указанном R**, затем отправить именно этот tag. Проверить `git rev-parse vX.Y.Z^{commit}` = deployed SHA R. Не использовать неявный HEAD, не заменять и не force-push существующий tag. Tag message должен содержать фактическую дату выпуска. Существующий несовпадающий tag — STOP.
12. После публикации отдельным documentation-only commit записать completion evidence и заменить `SHA: tag:vX.Y.Z` на точный R в changelog. Если фактическая дата отличается от плановой, уточнить дату и сохранить порядок newest first; аннотацию и пользовательские notes не менять незаметно. Этот commit **D не является deployment target**: Production остаётся на R, tag остаётся на R. D не требует второго production deployment; дальнейший выпуск выбирает новый target отдельным approval.

До завершения шага 11 запись версии — release candidate, не evidence публикации. Build parser проверяет формат, но не существование tag, истинность даты или согласование публикации. После шага 12 репозиторий содержит точный исторический SHA и фактическую дату. Изменение только SHA/date metadata не меняет сгенерированные пользовательские notes; build commit identity при сборке D всё равно стал бы D, поэтому D не развёртывается под видом R. Rollback ограничения ниже остаются обязательными.

## Исторические команды и проверка REL-01A / REL-06

Из корня репозитория:

```sh
npm run metadata
node --test scripts/test-versioning.mjs
npm run test:foundation
npm run check:release
npm run check:release:browser
```

Release gate включает build, ESLint и versioning tests. Browser gate требует заранее запущенные локальный build preview и Chrome CDP; процедура в [scripts.md](scripts.md). More browser suite проверяет статические version/title, отсутствие раскрываемых подробностей, keyboard navigation и адаптивные размеры. В репозитории нет `npm run check`; не подменять отсутствующую команду молча.

После отдельного deployment approval используются существующие команды:

```sh
npm run deploy:preview
npm run check:preview -- --expected-sha <R>
npm run deploy:production
npm run check:production -- --expected-sha <R>
```

Это не разрешение выполнить deployment. Следовать [production runbook](deployment-cloudflare.md): окружения изолированы, не менять News/Feedback secrets, D1 или webhook ради версии. Сверить More и GET `/api/health` с package.json в R; проверить полный asset download. Проверить `git rev-parse vX.Y.Z^{commit}` = R и окончательный SHA в changelog. Проверить утверждённую dark-only тему и мобильные устройства отдельно; Desktop browser PASS не означает Telegram device PASS.

## Rollback и hotfix

Worker rollback — отдельная одобренная операция по [runbook](deployment-cloudflare.md), с проверкой известных-good bindings/secrets. Возвращается весь согласованный build, включая старую версию UI/API; не исправлять одну строку версии поверх чужих assets. Не переписывать tags и не удалять прошлые release notes. Откат Worker не откатывает D1: recovery данных требует отдельного плана/approval. После отката записать инцидент в Unreleased, подготовить новый PATCH с новыми SHA/tag и пройти Preview/Production checks. При несовпадении версии, notes, health SHA, tag или bindings — STOP до выяснения.

## REL-01A — исторический кандидат

[Локальный release report](rel-01a-v1-release-candidate.md) фиксирует scope и ограничения. Дата 2026-11-12 в changelog — предварительная, не дата уже состоявшегося выпуска. Старые команды deploy выше являются историческим runbook, а не разрешением на повторную сборку или публикацию: текущая политика — отдельно квалифицированный immutable artifact и operational config для конкретного окружения, manual Wrangler publication после approval. Preview config/package нельзя переименовать в Production без отдельной проверки target/bindings. Auto Deploy остаётся выключенным. Для uncommitted candidate build SHA остаётся базовым Git HEAD и не является новым release SHA; после разрешённого commit требуется новая квалификация metadata/artifact с точным R.
