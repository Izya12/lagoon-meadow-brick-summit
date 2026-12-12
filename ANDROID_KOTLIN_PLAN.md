# План: Clockbridge на чистом Kotlin, минимальный APK

Не WebView и не обёртка над HTML. Игра переписывается на Kotlin. Цель первой сборки — **APK 1.5–3 МБ** (release, R8, arm64).

Веб-версия в `src/game/telling-time.html` остаётся источником правил (фразы, пул из 20 уникальных времён, режимы, уроки EN/RU). Нативный код повторяет поведение, а не встраивает страницу.

## Бюджет размера

| Решение | Эффект |
|---|---|
| Никаких библиотек: ни Compose, ни Coil, ни Lottie, ни Gson | −2…8 МБ |
| Рисование часов на `Canvas`, без PNG/SVG-файлов | assets ≈ 0 |
| Системный `TextToSpeech`, голоса не вшивать | −десятки МБ |
| R8 minify + shrinkResources | −30–50% |
| Только `arm64-v8a` в первой сборке | −50% native |
| `minSdk 26`, без AndroidX-библиотек | меньше compat |
| Один `Activity`, без фрагментов и навигации | меньше кода |

Ожидаемый release APK: **~1.5–2.5 МБ** (arm64). Universal APK не собирать.

## Стек

- Kotlin, один модуль `:app`
- UI: обычные `View` + `Canvas`. Не Jetpack Compose.
- Хранение: `SharedPreferences` (рекорд, язык, тема, сложность)
- Речь: `android.speech.tts.TextToSpeech`, `Locale.UK` → fallback `Locale.US`
- Звук: `ToneGenerator` (без wav)
- Вибрация: `Vibrator` / `VibrationEffect`
- Тема: свои стили `Theme.Material`, флаг в prefs, не системный night mode
- Сборка: AGP 8.7.3, Gradle 8.11.1, `org.gradle.daemon=false`, всегда `--no-daemon`

Пакет: `com.clockbridge.app`. `minSdk 26`, `targetSdk 35`, `compileSdk 35`.

## Модули кода

```
android/app/src/main/java/com/clockbridge/app/
├── MainActivity.kt
├── ui/
│   ├── ClockView.kt         # Canvas: циферблат, стрелки, 4 стиля
│   └── BridgeView.kt        # кот на мосту, 3 жизни
├── time/
│   ├── Time.kt
│   ├── Phrase.kt
│   ├── PhraseRu.kt
│   └── Pool.kt
├── game/
│   ├── Mode.kt
│   ├── Difficulty.kt
│   ├── Quiz.kt
│   └── Distractors.kt
├── lesson/
│   └── Lessons.kt
└── platform/
    ├── Speech.kt
    ├── Sfx.kt
    └── Prefs.kt
```

## Правила, которые переносятся 1:1

**Фразы (британский английский)**

- `o'clock`, `five/ten/quarter/twenty/twenty-five past`, `half past`
- `twenty-five/twenty/quarter/ten/five to`
- часы словами: twelve … eleven
- формы «It's …» и голая фраза

**Пул и викторина**

- Easy: только o'clock, quarter past, half past, quarter to
- Medium: все 5-минутные (12×12 = 144)
- Hard: точность до минуты
- Expert: смесь + digital ↔ слова
- В начале игры — случайные **20 уникальных** из пула, без фиксированного списка
- Порядок случайный, соседи по возможности разные по часу и past/to
- 3 жизни, ошибка показывает правильные часы
- Очки: скорость + точность + бонус серии
- Финал: 1–3 звезды, рекорд, «ещё раз» (новые 20) / смена сложности

**Режимы**

- Explore: часы, перетаскивание стрелок, снап 5 мин (опция 1 мин), фраза сразу, TTS, digital, ±5
- Quiz: фраза + TTS, 4–6 часов, выбрать верный
- Set the Clock: фраза, игрок ставит стрелки, проверка
- Урок: 8 уроков, EN или RU, примеры, проверка

**Язык**

- Игра и фразы всегда на английском
- Уроки и пояснения после ответа — EN или RU
- Тёмная тема запоминается

## Рисование часов

Один `ClockView`, `onDraw`:

- круг, 12 меток, 4 стиля (school, minimal, bold, night) — ветка в коде, не файлы
- минуты: `m * 6°`, часы: `(h % 12) * 30° + m * 0.5°`
- перетаскивание: `atan2` от центра, снап к 5 или 1 минуте

`BridgeView`: полоса прогресса и силуэт кота path-ами в коде.

## Экран

Один `MainActivity`. Шапка: название, EN|RU, тема, рекорд. Тело меняется по режиму. Жест «назад»: из режима → setup, из setup → выход.

## Сборка

```
android/gradle.properties  →  org.gradle.daemon=false
./gradlew :app:assembleRelease --no-daemon
```

`abiFilters`: только `arm64-v8a`. Release: `isMinifyEnabled = true`, `isShrinkResources = true`.

`local.properties` и `*.jks` не коммитить. Перед сборкой, если демон завис: `./gradlew --stop`.

Манифест: без `INTERNET`. `VIBRATE` — когда появится отклик. `configChanges` чтобы поворот не сбрасывал игру.

## Этапы

| # | Что | Критерий |
|---|---|---|
| 1 | Каркас Activity, тема, шапка, prefs | запускается, EN/RU и тема переключаются и запоминаются |
| 2 | ClockView: 4 стиля, стрелки, drag + снап | время на часах совпадает с цифрами |
| 3 | Phrase + PhraseRu, юнит-тесты | нет дыр на 5-минутках и крайних минутах |
| 4 | Explore: фраза, TTS, ±5, digital | совпадает с веб-правилами |
| 5 | Pool + Quiz: 20 уникальных, 3 жизни, очки, мост | два запуска дают разные наборы |
| 6 | Set the Clock | проверка рук с допуском снапа |
| 7 | 8 уроков EN/RU | тексты и мини-проверка |
| 8 | R8, arm64, замер APK, сплэш, иконка | release APK ≤ 3 МБ |

## Тесты без UI

Логика в `time/` и `game/` без Android:

- `phrase(3, 0)` → `three o'clock`
- `phrase(9, 15)` → `quarter past nine`
- `phrase(2, 40)` → `twenty to three`
- пул Medium = 144, выбор 20 без повторов
- неправильный вариант никогда не равен ответу

## Что не входит в v1

Compose, WebView, сеть, аккаунты, аналитика, вшитые голоса, PNG-ассеты, несколько ABI.

## Статус

- Этап 1 ✅: Activity, prefs (язык, тема, рекорд), шапка EN/RU/тема/рекорд.
- Этап 2 ✅: `ClockView` — 4 стиля (school, minimal, bold, night), drag + snap 5 мин, фраза на экране.
- Этап 3 ✅: `time/Phrase`, `PhraseRu`, `Pool`, `game/Distractors`; юнит-тесты в `app/src/test`.
- Этап 4 ✅: Explore — TTS, ±5, digital, snap 1/5 мин.
- Этап 5 ✅: Quiz — 20 уникальных, 3 жизни, очки, мост (`BridgeView`), expert-типы в движке.
- Этап 6 (частично): Set the Clock — старт, проверка, жизни и очки.
- Этап 7 ✅: 8 уроков EN/RU (`lesson/Lessons.kt`), проверка в конце урока.
- Дальше: splash/иконка, подпись release, APK в dist.
