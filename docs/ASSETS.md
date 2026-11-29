# Графика BoviID: что добавить и куда

Интерфейс работает без этих файлов, но с ними выглядит как продукт. Все пути — внутри `frontend/public/`.

| Файл | Что это | Без него |
|---|---|---|
| `models/cow.glb` | 3D-модель коровы для паспорта (одна на всех животных); бирка на ухе рисуется кодом (`src/stage/earTag.ts`) | показывается крупная 3D-бирка |
| `models/cow.json` | точка уха с биркой, разворот модели | точка угадывается по габаритам |
| `models/cow-poster.webp` | картинка коровы для браузеров без 3D | только текст |
| `media/farm.webp` | главный кадр лендинга, 5:4 | висящая бирка |

После добавления файлов: `cd frontend && npm run build`.

## 1. Модель коровы (Gemini → Tripo3D)

1. Сгенерируйте в Gemini изображение по промпту ниже (строгий профиль, белый фон).
2. Tripo3D → «Image to 3D» → загрузить картинку → качество «Ultra/наилучшее» → Generate.
3. Если есть, включите «Texture: HD» и «PBR». Ретопология не нужна.
4. Download → **GLB**. Желательно до 15 МБ (если больше — в Tripo выберите меньшее число полигонов, 30–50 тыс.).
5. Переименуйте в `cow.glb` и положите в `frontend/public/models/`.

**Промпт для Gemini (корова):**

> Photorealistic studio photograph of a single adult Holstein-Friesian dairy cow, standing, strict left side profile, camera at the height of the cow's mid-body, 85 mm lens, no perspective distortion. Correct adult dairy proportions: height at the withers about 150 cm, body length about 1.6 times the withers height, deep chest, the belly about half of the withers height above the ground, long straight legs with clearly visible joints and hooves, well-formed udder with four teats, straight topline, head held naturally slightly below the back line. Classic black-and-white Holstein coat with crisp irregular patches, white legs below the knee, white tail switch. A yellow plastic ear tag in the left ear, clearly visible, with no readable text. Clean, healthy, calm animal. Seamless pure white background, soft even studio light from the front-left, a light soft shadow under the hooves only. Entire animal in frame with margin on all sides, nothing cropped, sharp focus from nose to tail. No people, no fence, no halter, no rope, no text, no watermark, no logo, no second animal, no motion blur, no stylisation, no cartoon, no low-poly look, no extra or missing legs.

Если Tripo просит несколько ракурсов, дополнительно попросите у Gemini в том же чате: «The same cow, same lighting and background, viewed strictly from the front» и «…strictly from behind».

### Точка бирки (2 минуты)

1. Откройте любой паспорт с `?calib=1` в адресе, например `/animals/34?calib=1`.
2. Поверните корову, кликните по уху с биркой. Вверху появится `tag: [x, y, z]`.
3. Создайте `frontend/public/models/cow.json`:

```json
{ "tag": [0.93, 0.86, 0.62], "dist": 0.85, "yaw": 0 }
```

`tag` — числа из шага 2; `dist` — насколько близко подлетать к бирке (меньше — ближе); `yaw` — поворот модели в радианах, если она стоит задом (3.1416 — развернуть).

Если в GLB есть анимации (idle, eating), паспорт сам проигрывает спокойную; при «уменьшении движения» в системе — нет.

## 2. Главный кадр лендинга

**Промпт для Gemini (кадр 5:4):**

> Cinematic photograph inside a modern, clean dairy free-stall barn at dusk in northern Kazakhstan. Dark, moody, minimal: deep graphite shadows, a single warm overhead light falling on one black-and-white Holstein cow standing calmly in the centre, a yellow ear tag catching the light. Clean concrete floor, steel stall rails softly out of focus, light haze in the air. Composition 5:4, the cow occupying the central third, generous dark negative space around it. Shot on a full-frame camera, 50 mm, f/2. Natural colours, low saturation, no orange or purple tint. No people, no text, no logos, no signs, no watermark, no other bright colours.

Сохраните как `frontend/public/media/farm.webp` (1600×1280 или больше; можно конвертировать на squoosh.app, качество 80).

## 3. Логотип (необязательно)

Сейчас знак — ушная бирка с «ID», нарисованная кодом (`Mark` в `src/components/ui.tsx`). Если захотите цветной логотип:

> Minimal flat vector logo mark for "BoviID", a digital passport for dairy cattle. A single rounded cattle ear tag shape seen from the front, warm yellow (#E9C246), with a small round hole near the top and the letters "ID" in a bold geometric sans-serif in very dark olive (#1B1707). Perfectly centred, solid colours, no gradients, no shadows, no outlines in other colours, no cow drawing, no text other than "ID". Transparent background, square canvas, plenty of padding. Clean, Apple-like simplicity.

Сохраните как SVG (через векторизацию, например vectorizer.ai) и замените содержимое `Mark`.

## Демо без сервера

Для ссылки, которую можно открыть без бэкенда (жюри, телефон):

    cd frontend && npm run build:static
    cd ../backend && python -m scripts.export_static ../frontend/dist-static/api

Папка `frontend/dist-static` — готовый сайт: данные комплекса лежат в нём JSON-файлами, поиск работает в браузере,
запись событий отключена и честно об этом сообщает. В ней данные предприятия — не выкладывайте её публично и не коммитьте.
