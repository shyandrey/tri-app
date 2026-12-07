# 300W

300W — Telegram Mini App и веб-приложение с результатами профессионального триатлона, календарём, профилями спортсменов и рейтингами. Официальные T100/IRONMAN standings и внутренний TRI Ranking — разные наборы данных.

Стек: React 19, TypeScript, Vite; Cloudflare Worker и Static Assets; D1 для серверных функций News/Feedback. Спортивные результаты и профили хранятся в репозитории.

## Context Initialization

For a new task or conversation, read in this order:

1. Establish repository revision, checkout/branch, intended environment and authorization scope. Git state is not deployed state.
2. This README.
3. [Project Board — CURRENT STATE](docs/PROJECT_BOARD.md#current-state), then the relevant active-task checkpoint; do not read historical entries as current status.
4. [AGENTS.md](AGENTS.md).
5. Relevant domain documentation: [developer/QA handbook](docs/maintenance-developer.md), [sports workflow](docs/HOWTO-UPDATE-SPORTS-DATA.md), or [release/season gate](docs/deployment-cloudflare.md).

GitHub repository [shyandrey/tri-app, current `preview` documentation](https://github.com/shyandrey/tri-app/blob/preview/README.md) is ChatGPT's primary canonical documentation entry point. Resolve and record that branch's current commit before reading related documents at the same revision. An unmerged task branch is review material, not the published `preview` documentation. Selecting a documentation revision does not select a task implementation baseline or authorize deployment. Dev Bridge is for approved live local source review, including uncommitted changes; its mounted checkout may differ from both deployed environments and the reviewed documentation revision. Use attachments only for necessary unpublished evidence or unavailable GitHub access. If sources conflict or are missing, report the limitation before acting.

Confirm the task, source revision, Production/Preview separation, allowed actions and next step. Maintain task checkpoints during work using the [Board maintenance rules](docs/PROJECT_BOARD.md#maintenance-rules), not only at conversation termination.

## Локальная разработка

Работайте в чистом изолированном checkout от явно согласованной task-specific revision; `preview` содержит подготовленный сезон 2027 и не является автоматической базой для Production-2026 исправлений. Сохраняйте чужие локальные изменения; переход daily checkout требует отдельного разрешения. Проверенный toolchain: Node 24.19.0, Wrangler 4.142.0 из locked dependencies.

```sh
npm ci
npm run dev
# Проверки по scope задачи:
npm run build
npm run lint
```

`npm run preview` запускает локальный просмотр сборки, а не Cloudflare deployment. Metadata генерируются перед dev/build; `.generated/` не редактируется вручную. Секреты не хранить в Git. Правила работы: [AGENTS.md](AGENTS.md).

## Структура

- `src/` — UI, навигация, sports data и ranking logic.
- `public/` — локальные фотографии и artwork; `src/assets/` — исходные и оптимизированные assets.
- `worker/`, `migrations/` — серверные функции и история D1 migrations.
- `scripts/`, `scripts/fixtures/` — import/release tooling, тесты и source evidence.
- `release/public-release.json` — согласованное публичное описание версии; [CHANGELOG.md](CHANGELOG.md) — отдельная техническая история.
- `docs/` — инструкции, решения и исторические audits.

## Спортивные данные

`sports:prepare → sports:plan → owner approval → sports:apply` подготавливает и применяет точный локальный кандидат. Approval привязан к digest и scope. Сохраняйте Athlete/Result IDs, проверяйте официальный источник, страны и русские имена. Полная регенерация athlete catalog запрещена. Затем — целевые проверки, одна сборка и review; разрешение на local apply не разрешает Git publication/deployment.

[Практический HOW-TO](docs/HOWTO-UPDATE-SPORTS-DATA.md) · [Команды и source policy](docs/scripts.md) · [Инструкция владельца](docs/maintenance-owner.md).

## Ручной release

После явного разрешения на точный Git SHA и окружение: `release:prepare → release:preflight → release:deploy → release:smoke`. Один immutable artifact, одна загрузка, без автоматического retry/rollback. `release:qualify` — read-only проверка уже опубликованного SHA, не deployment authorization.

Production: `https://300w.app`, Worker `tri-app`; Preview: `https://preview.300w.app`, Worker `tri-app-preview`. GitHub CI запускается только вручную; Auto Deploy отключён. Git merge сам по себе не публикует приложение.

[Deployment runbook](docs/deployment-cloudflare.md) · [Версии и обязательное согласование публичного текста](docs/versioning.md) · [Recovery](docs/recovery-storage.md) · [Текущий статус проекта](docs/PROJECT_BOARD.md).
