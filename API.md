# API для агентов и интеграций

Базовый URL: `http://localhost:3002` (dev) / production URL.

## Аутентификация

### Вход

```
POST /api/auth/login
Content-Type: application/json

{ "name": "alien17", "password": "..." }
```

Ответ:
```json
{ "token": "<JWT>", "name": "alien17" }
```

Все последующие запросы: заголовок `Authorization: Bearer <token>`.

### Регистрация

```
POST /api/auth/register
Content-Type: application/json

{ "name": "user", "password": "..." }
```

## Данные пользователя

### Получить данные

```
GET /api/users/:name
Authorization: Bearer <token>
```

Ответ: `{ name, data: { exercises, splitCalculations, ... } }`.

### Обновить данные

```
PUT /api/users/:name
Authorization: Bearer <token>
Content-Type: application/json

{ "data": { exercises: [...], splitCalculations: [...] } }
```

## Структура данных

### Упражнение (SavedExercise)

```json
{
  "exerciseKey": "bench",
  "oneRM": 100.0,
  "bodyWeight": 80.0,
  "testWeight": 80.0,
  "testReps": 5
}
```

### Расчёт (splitCalculation)

Хранится в `userData.splitCalculations[]`. Каждый содержит `id`, `name`, `split` (CustomSplit с неделями/днями/упражнениями).

## Калькулятор

### Рассчитать

```
POST /api/calculator/calculate
Authorization: Bearer <token>
Content-Type: application/json

{ "exerciseKey": "bench", "oneRM": 100, "weeks": 8 }
```

## Пример: агент сохраняет силовые параметры

```bash
# 1. Вход
TOKEN=$(curl -s -X POST http://localhost:3002/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"name":"alien17","password":"..."}' | jq -r .token)

# 2. Получить текущие данные
curl -s http://localhost:3002/api/users/alien17 \
  -H "Authorization: Bearer $TOKEN" | jq .data.exercises

# 3. Обновить упражнение
curl -s -X PUT http://localhost:3002/api/users/alien17 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data":{"exercises":[{"exerciseKey":"bench","oneRM":100,"bodyWeight":80,"testWeight":80,"testReps":5}]}}'
```

## Голосовой ввод через Telegram-бота

Бот принимает голосовые сообщения. Пользователь надиктовывает параметры (упражнение, вес, повторения). Бот транскрибирует речь и сохраняет через API.

Пример фразы: «жим лёжа 100 кг на 5 повторений, вес тела 80».

Бот распознаёт упражнение, вес и повторения, затем сохраняет в базу профиля через API.
MD