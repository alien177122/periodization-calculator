# @training/shared — полный дамп для ревью

> Пакет бизнес-логики и shared-хуков. Исходники: `packages/shared/src`. Legacy-дубли в корне пакета (`data/`, `hooks/`, `utils/`, `types/`) не входят — используются только `src/`.

## Назначение
- Общая типобезопасная логика расчётов (1ПМ, периодизация, сплиты, объёмы)
- Хуки состояния (калькулятор, журнал, сплит-конструктор, тренировочная программа, авторизация, биллинг)
- API-клиент и конфиги
- Типы, данные упражнений/мышц/теории

## Ключевые группы модулей

| Группа | Путь | Что делает |
|--------|------|------------|
| Типы | `src/types/` | UserData, BillingStatus, security, auth |
| Данные | `src/data/` | Упражнения, мышцы, слоты, сплит-пресеты/схемы/пары/мышцы, теория, learning-track |
| Программа | `src/program/` | Прогрессия v3, пресеты, превью, настройки программы |
| Утилиты | `src/utils/` | Расчёты 1ПМ, периодизация, сплиты, журнал, объёмы, plates, pyramid, clusters |
| Хуки | `src/hooks/` | Авторизация, калькулятор, журнал, сплит-конструктор, тренировочная программа, биллинг |
| API | `src/api/`, `src/config/` | Клиент, базовый URL, training-api |
| Экспорты | `src/index.ts` | Публичный API пакета |

## package.json
````json
{
  "name": "@training/shared",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "sideEffects": false,
  "dependencies": {
    "zod": "^4.6.7"
  },
  "scripts": {
    "typecheck": "tsc --noEmit -p tsconfig.json"
  },
  "exports": {
    ".": "./src/index.ts",
    "./api": "./src/api/index.ts",
    "./config": "./src/config/index.ts",
    "./types": "./src/types/index.ts",
    "./data/exercises": "./src/data/exercises.ts",
    "./data/muscles": "./src/data/muscles.ts",
    "./data/rpe-rir-cards": "./src/data/rpe-rir-cards.ts",
    "./data/strength-formula": "./src/data/strength-formula.ts",
    "./data/theory": "./src/data/theory.ts",
    "./utils/api": "./src/utils/api.ts",
    "./utils/calc": "./src/utils/calc.ts",
    "./utils/calcValidators": "./src/utils/calcValidators.ts",
    "./utils/geometry": "./src/utils/geometry.ts",
    "./utils/muscles": "./src/utils/muscles.ts",
    "./utils/plates": "./src/utils/plates.ts",
    "./utils/training": "./src/utils/training.ts",
    "./utils/pyramid": "./src/utils/pyramid.ts",
    "./utils/volume-breakdown": "./src/utils/volume-breakdown.ts",
    "./hooks/useCalculatorState": "./src/hooks/useCalculatorState.ts",
    "./hooks/useBilling": "./src/hooks/useBilling.ts",
    "./types/billing": "./src/types/billing.ts",
    "./hooks/useTrainingProgram": "./src/hooks/useTrainingProgram.ts",
    "./hooks/useTrainingProgramV3": "./src/hooks/useTrainingProgramV3.ts",
    "./program/v3": "./src/program/v3/index.ts",
    "./program/progressionPresets": "./src/program/progressionPresets.ts",
    "./program/progressionPreview": "./src/program/progressionPreview.ts",
    "./program/resolveProgramSettings": "./src/program/resolveProgramSettings.ts",
    "./hooks/useAuthSession": "./src/hooks/useAuthSession.ts",
    "./hooks/useJournal": "./src/hooks/useJournal.ts",
    "./hooks/useSplitConstructor": "./src/hooks/useSplitConstructor.ts",
    "./utils/journalLimits": "./src/utils/journalLimits.ts",
    "./utils/journalMetrics": "./src/utils/journalMetrics.ts",
    "./utils/split-constructor": "./src/utils/split-constructor.ts",
    "./utils/split-weight-readiness": "./src/utils/split-weight-readiness.ts",
    "./utils/split-progress": "./src/utils/split-progress.ts",
    "./utils/split-selection": "./src/utils/split-selection.ts",
    "./utils/splitLimits": "./src/utils/splitLimits.ts",
    "./data/split-muscles": "./src/data/split-muscles.ts",
    "./data/split-exercises": "./src/data/split-exercises.ts",
    "./types/security": "./src/types/security.ts",
    "./utils/passwordValidation": "./src/utils/passwordValidation.ts",
    "./data/exercise-slots": "./src/data/exercise-slots.ts",
    "./hooks/useJournalProgressChart": "./src/hooks/useJournalProgressChart.ts",
    "./utils/journalSession": "./src/utils/journalSession.ts",
    "./utils/offlineOutbox": "./src/utils/offlineOutbox.ts",
    "./utils/optimisticSave": "./src/utils/optimisticSave.ts"
  }
}
````

## tsconfig.json
````json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "verbatimModuleSyntax": true,
    "strict": true,
    "skipLibCheck": true,
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "include": ["src"]
}
````

## Дерево src/
````
packages/shared/src/api/client.ts
packages/shared/src/api/index.ts
packages/shared/src/api/training-api.ts
packages/shared/src/config/api.ts
packages/shared/src/config/index.ts
packages/shared/src/data/exercise-slots.ts
packages/shared/src/data/exercises.ts
packages/shared/src/data/learning-track.ts
packages/shared/src/data/muscles.ts
packages/shared/src/data/rpe-rir-cards.ts
packages/shared/src/data/split-blocks.ts
packages/shared/src/data/split-exercises.ts
packages/shared/src/data/split-muscles.ts
packages/shared/src/data/split-pairs.ts
packages/shared/src/data/split-presets.ts
packages/shared/src/data/split-schemes.ts
packages/shared/src/data/strength-formula.ts
packages/shared/src/data/theory.ts
packages/shared/src/hooks/index.ts
packages/shared/src/hooks/useAuthSession.ts
packages/shared/src/hooks/useBilling.ts
packages/shared/src/hooks/useCalculatorState.ts
packages/shared/src/hooks/useJournal.ts
packages/shared/src/hooks/useJournalProgressChart.ts
packages/shared/src/hooks/useSplitConstructor.ts
packages/shared/src/hooks/useTrainingProgram.ts
packages/shared/src/hooks/useTrainingProgramV3.ts
packages/shared/src/index.ts
packages/shared/src/program/progressionPresets.ts
packages/shared/src/program/progressionPreview.ts
packages/shared/src/program/resolveProgramSettings.ts
packages/shared/src/program/v3/chartProgress.ts
packages/shared/src/program/v3/constants.ts
packages/shared/src/program/v3/exercises.ts
packages/shared/src/program/v3/index.ts
packages/shared/src/program/v3/prescription.ts
packages/shared/src/program/v3/testWeeks.ts
packages/shared/src/program/v3/trainingV3.ts
packages/shared/src/program/v3/weekSchedule.ts
packages/shared/src/types/auth.ts
packages/shared/src/types/billing.ts
packages/shared/src/types/index.ts
packages/shared/src/types/security.ts
packages/shared/src/utils/api.ts
packages/shared/src/utils/calc.ts
packages/shared/src/utils/calcValidators.ts
packages/shared/src/utils/cluster.ts
packages/shared/src/utils/cycles.ts
packages/shared/src/utils/geometry.ts
packages/shared/src/utils/intensity.ts
packages/shared/src/utils/journalLimits.ts
packages/shared/src/utils/journalMetrics.ts
packages/shared/src/utils/journalSession.ts
packages/shared/src/utils/muscles.ts
packages/shared/src/utils/offlineOutbox.ts
packages/shared/src/utils/optimisticSave.ts
packages/shared/src/utils/pair-engine.ts
packages/shared/src/utils/passwordValidation.ts
packages/shared/src/utils/plates.ts
packages/shared/src/utils/profile-exercises.ts
packages/shared/src/utils/pyramid.ts
packages/shared/src/utils/reserve.ts
packages/shared/src/utils/split-constructor.ts
packages/shared/src/utils/split-progress.ts
packages/shared/src/utils/split-selection.ts
packages/shared/src/utils/split-weight-readiness.ts
packages/shared/src/utils/splitLimits.ts
packages/shared/src/utils/training-profiles.ts
packages/shared/src/utils/training.ts
packages/shared/src/utils/volume-breakdown.ts
````

## Исходники

### `packages/shared/src/api/client.ts`
````
import type { ApiConfig } from '../config/api.ts'

export interface ApiLogger {
  log?: (...args: unknown[]) => void
  error?: (...args: unknown[]) => void
}

export type ApiResponseMode = 'json' | 'text' | 'void'

export interface ApiRequestOptions extends Omit<RequestInit, 'body' | 'headers'> {
  body?: unknown
  headers?: Record<string, string>
  token?: string
  parseAs?: ApiResponseMode
  handleUnauthorized?: boolean
}

export interface ApiClientOptions {
  config: Pick<ApiConfig, 'baseUrl' | 'timeoutMs'>
  onUnauthorized?: () => void | Promise<void>
  logger?: ApiLogger
}

export class ApiClientError extends Error {
  readonly endpoint: string
  readonly method: string
  readonly status?: number
  readonly responseBody?: unknown

  constructor(
    message: string,
    {
      endpoint,
      method,
      status,
      responseBody,
      cause,
    }: {
      endpoint: string
      method: string
      status?: number
      responseBody?: unknown
      cause?: unknown
    },
  ) {
    super(message)
    this.name = 'ApiClientError'
    this.endpoint = endpoint
    this.method = method
    this.status = status
    this.responseBody = responseBody
    if (cause !== undefined) {
      Object.defineProperty(this, 'cause', {
        configurable: true,
        enumerable: false,
        value: cause,
        writable: true,
      })
    }
  }
}

export class ApiUnauthorizedError extends ApiClientError {
  constructor(
    message: string,
    args: {
      endpoint: string
      method: string
      status: number
      responseBody?: unknown
      cause?: unknown
    },
  ) {
    super(message, args)
    this.name = 'ApiUnauthorizedError'
  }
}

export class ApiTimeoutError extends ApiClientError {
  constructor(
    message: string,
    args: {
      endpoint: string
      method: string
      cause?: unknown
    },
  ) {
    super(message, args)
    this.name = 'ApiTimeoutError'
  }
}

export class ApiNetworkError extends ApiClientError {
  constructor(
    message: string,
    args: {
      endpoint: string
      method: string
      cause?: unknown
    },
  ) {
    super(message, args)
    this.name = 'ApiNetworkError'
  }
}

export class ApiResponseParseError extends ApiClientError {
  constructor(
    message: string,
    args: {
      endpoint: string
      method: string
      status: number
      responseBody?: unknown
      cause?: unknown
    },
  ) {
    super(message, args)
    this.name = 'ApiResponseParseError'
  }
}

export interface ApiClient {
  request<T>(endpoint: string, options?: ApiRequestOptions): Promise<T>
  get<T>(endpoint: string, options?: Omit<ApiRequestOptions, 'body' | 'method'>): Promise<T>
  post<T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'body' | 'method'>): Promise<T>
  put<T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'body' | 'method'>): Promise<T>
  delete<T>(endpoint: string, options?: Omit<ApiRequestOptions, 'body' | 'method'>): Promise<T>
}

function joinApiUrl(baseUrl: string, endpoint: string): string {
  if (/^https?:\/\//i.test(endpoint)) return endpoint

  const normalizedBase = baseUrl.replace(/\/+$/, '')
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`

  if (!normalizedBase || normalizedBase === '/') return normalizedEndpoint
  return `${normalizedBase}${normalizedEndpoint}`
}

function extractMessage(payload: unknown, fallback: string): string {
  if (payload && typeof payload === 'object' && 'error' in payload && typeof payload.error === 'string' && payload.error.trim()) {
    return payload.error.trim()
  }

  if (typeof payload === 'string' && payload.trim()) return payload.trim()
  return fallback
}

function serializeBody(body: unknown, headers: Headers): RequestInit['body'] | undefined {
  if (body === undefined) return undefined
  if (typeof body === 'string') return body
  if (typeof FormData !== 'undefined' && body instanceof FormData) return body as RequestInit['body']
  if (typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams) {
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/x-www-form-urlencoded;charset=UTF-8')
    }

    return body.toString()
  }
  if (typeof Blob !== 'undefined' && body instanceof Blob) return body as RequestInit['body']
  if (body instanceof ArrayBuffer) return body as RequestInit['body']

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  return JSON.stringify(body)
}

async function parseResponseBody<T>(
  response: Response,
  mode: ApiResponseMode,
  endpoint: string,
  method: string,
): Promise<T> {
  if (mode === 'void' || response.status === 204 || response.status === 205) {
    return undefined as T
  }

  const text = await response.text()

  if (mode === 'text') return text as T
  if (!text.trim()) return undefined as T

  try {
    return JSON.parse(text) as T
  } catch (error) {
    throw new ApiResponseParseError('Сервер вернул некорректный JSON', {
      endpoint,
      method,
      status: response.status,
      responseBody: text,
      cause: error,
    })
  }
}

async function parseErrorResponseBody(
  response: Response,
): Promise<unknown> {
  const text = await response.text()
  if (!text.trim()) return undefined

  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

function logSuccess(logger: ApiLogger | undefined, method: string, endpoint: string, status: number, durationMs: number) {
  logger?.log?.(`[API] ${method} ${endpoint}: ${status} (${durationMs}ms)`)
}

function logFailure(logger: ApiLogger | undefined, method: string, endpoint: string, durationMs: number, error: unknown) {
  logger?.error?.(`[API] ${method} ${endpoint} failed (${durationMs}ms)`, error)
}

export function createApiClient({ config, onUnauthorized, logger }: ApiClientOptions): ApiClient {
  async function request<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    const method = (options.method ?? 'GET').toUpperCase()
    const parseAs = options.parseAs ?? 'json'
    const handleUnauthorized = options.handleUnauthorized ?? true
    const url = joinApiUrl(config.baseUrl, endpoint)
    const startedAt = Date.now()

    const headers = new Headers(options.headers)
    if (options.token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${options.token}`)
    }

    const body = serializeBody(options.body, headers)

    const controller = new AbortController()
    let timedOut = false
    const timeoutId = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, config.timeoutMs)

    const externalAbortHandler = () => controller.abort()
    if (options.signal) {
      if (options.signal.aborted) {
        controller.abort()
      } else {
        options.signal.addEventListener('abort', externalAbortHandler, { once: true })
      }
    }

    try {
      const response = await fetch(url, {
        ...options,
        body,
        headers,
        signal: controller.signal,
      })

      const durationMs = Date.now() - startedAt

      if (!response.ok) {
        const errorPayload = await parseErrorResponseBody(response)

        const message = extractMessage(errorPayload, `API Error: ${response.status}`)
        if (response.status === 401 || response.status === 403) {
          if (handleUnauthorized) await onUnauthorized?.()

          const error = new ApiUnauthorizedError(message, {
            endpoint,
            method,
            status: response.status,
            responseBody: errorPayload,
          })
          logFailure(logger, method, endpoint, durationMs, error)
          throw error
        }

        const error = new ApiClientError(message, {
          endpoint,
          method,
          status: response.status,
          responseBody: errorPayload,
        })
        logFailure(logger, method, endpoint, durationMs, error)
        throw error
      }

      const payload = await parseResponseBody<T>(response, parseAs, endpoint, method)
      logSuccess(logger, method, endpoint, response.status, durationMs)
      return payload
    } catch (error) {
      const durationMs = Date.now() - startedAt
      if (error instanceof ApiClientError) throw error

      if (timedOut) {
        const timeoutError = new ApiTimeoutError('Сервер не ответил вовремя', {
          endpoint,
          method,
          cause: error,
        })
        logFailure(logger, method, endpoint, durationMs, timeoutError)
        throw timeoutError
      }

      const networkError = new ApiNetworkError('Нет соединения с сервером', {
        endpoint,
        method,
        cause: error,
      })
      logFailure(logger, method, endpoint, durationMs, networkError)
      throw networkError
    } finally {
      clearTimeout(timeoutId)
      if (options.signal) {
        options.signal.removeEventListener('abort', externalAbortHandler)
      }
    }
  }

  return {
    request,
    get(endpoint, options) {
      return request(endpoint, { ...options, method: 'GET' })
    },
    post(endpoint, body, options) {
      return request(endpoint, { ...options, method: 'POST', body })
    },
    put(endpoint, body, options) {
      return request(endpoint, { ...options, method: 'PUT', body })
    },
    delete(endpoint, options) {
      return request(endpoint, { ...options, method: 'DELETE' })
    },
  }
}
````

### `packages/shared/src/api/index.ts`
````
export * from './client.ts'
export * from './training-api.ts'
````

### `packages/shared/src/api/training-api.ts`
````
import type { FileWorkspaceResponse, UserData } from '../types/index.ts'
import { normalizeLoadedUser } from '../utils/api.ts'
import {
  ApiNetworkError,
  ApiTimeoutError,
  ApiUnauthorizedError,
  type ApiClient,
} from './client.ts'

export { normalizeLoadedUser }

export interface AuthRequestBody {
  name: string
  password: string
}

export interface AuthResponse {
  token?: string
  name?: string
  error?: string
}

function normalizeProtectedApiError(error: unknown): Error {
  if (error instanceof ApiUnauthorizedError) return new Error('Сессия истекла')
  if (error instanceof Error) return error
  return new Error('Ошибка запроса')
}

export function createTrainingApi(client: ApiClient) {
  return {
    async loadUser(name: string, token: string): Promise<UserData | null> {
      try {
        const payload = await client.get<unknown>(`/users/${encodeURIComponent(name)}`, { token })
        return normalizeLoadedUser(payload, name)
      } catch (error) {
        if (error instanceof ApiUnauthorizedError) return null
        return { name, exercises: [] }
      }
    },

    async saveUser(data: UserData, token: string): Promise<void> {
      await client.put<void>(`/users/${encodeURIComponent(data.name)}`, data, {
        token,
        parseAs: 'void',
      })
    },

    async apiAuth(path: 'login' | 'register', body: AuthRequestBody): Promise<AuthResponse> {
      try {
        return await client.post<AuthResponse>(`/auth/${path}`, body, {
          handleUnauthorized: false,
        })
      } catch (error) {
        if (error instanceof ApiNetworkError || error instanceof ApiTimeoutError) {
          return { error: 'Нет соединения с сервером' }
        }

        if (error instanceof Error) {
          return { error: error.message }
        }

        return { error: 'Ошибка авторизации' }
      }
    },

    async loadFileWorkspace(token: string): Promise<FileWorkspaceResponse> {
      try {
        return await client.get<FileWorkspaceResponse>('/files/workspace', { token })
      } catch (error) {
        throw normalizeProtectedApiError(error)
      }
    },

    async analyzeFileWorkspace(token: string): Promise<FileWorkspaceResponse> {
      try {
        return await client.post<FileWorkspaceResponse>('/files/workspace/analyze', undefined, { token })
      } catch (error) {
        throw normalizeProtectedApiError(error)
      }
    },

    async analyzeSingleWorkspaceFile(token: string, fileName: string): Promise<FileWorkspaceResponse> {
      try {
        return await client.post<FileWorkspaceResponse>(`/files/workspace/analyze/${encodeURIComponent(fileName)}`, undefined, { token })
      } catch (error) {
        throw normalizeProtectedApiError(error)
      }
    },
  }
}
````

### `packages/shared/src/config/api.ts`
````
export type ApiPlatform = 'ios' | 'android' | 'web' | 'macos' | 'electron';
export const API_ENVS = ['dev', 'stage', 'prod'] as const;

export type ApiEnv = (typeof API_ENVS)[number];

export interface ApiConfig {
  baseUrl: string;
  timeoutMs: number;
  retryCount: number;
  enableLogging: boolean;
  allowOfflineMode: boolean;
}

export interface BuildApiConfigInput {
  platform: ApiPlatform;
  env?: Record<string, string | undefined>;
  extra?: Record<string, unknown> | null | undefined;
  fallbackBaseUrl?: string;
  dev?: boolean;
}

const DEFAULT_TIMEOUT_MS = 15000;
const DEFAULT_RETRY_COUNT = 1;

export const API_ENV_CONFIG: Record<
  ApiEnv,
  Pick<ApiConfig, 'baseUrl' | 'timeoutMs' | 'retryCount'>
> = {
  dev: {
    baseUrl: 'http://127.0.0.1:3001/api',
    timeoutMs: 10000,
    retryCount: 1,
  },
  stage: {
    baseUrl: 'https://stage.training.app/api',
    timeoutMs: 15000,
    retryCount: 2,
  },
  prod: {
    baseUrl: 'https://api.training.app/api',
    timeoutMs: 20000,
    retryCount: 3,
  },
};

export const API_CONFIG = API_ENV_CONFIG;

const PLATFORM_DEFAULTS: Record<ApiPlatform, Omit<ApiConfig, 'baseUrl'>> = {
  ios: {
    timeoutMs: DEFAULT_TIMEOUT_MS,
    retryCount: DEFAULT_RETRY_COUNT,
    enableLogging: false,
    allowOfflineMode: false,
  },
  android: {
    timeoutMs: DEFAULT_TIMEOUT_MS,
    retryCount: DEFAULT_RETRY_COUNT,
    enableLogging: false,
    allowOfflineMode: false,
  },
  web: {
    timeoutMs: DEFAULT_TIMEOUT_MS,
    retryCount: DEFAULT_RETRY_COUNT,
    enableLogging: false,
    allowOfflineMode: false,
  },
  macos: {
    timeoutMs: DEFAULT_TIMEOUT_MS,
    retryCount: DEFAULT_RETRY_COUNT,
    enableLogging: false,
    allowOfflineMode: true,
  },
  electron: {
    timeoutMs: DEFAULT_TIMEOUT_MS,
    retryCount: DEFAULT_RETRY_COUNT,
    enableLogging: false,
    allowOfflineMode: true,
  },
};

const DEFAULT_FALLBACKS: Record<ApiPlatform, string> = {
  ios: 'http://127.0.0.1:3001/api',
  android: 'http://127.0.0.1:3001/api',
  web: '/api',
  macos: 'http://127.0.0.1:3001/api',
  electron: '/api',
};

const ENV_KEYS = {
  apiEnv: ['API_ENV', 'VITE_API_ENV', 'EXPO_PUBLIC_API_ENV'],
  apiUrl: ['API_URL', 'VITE_API_URL', 'EXPO_PUBLIC_API_URL'],
  timeoutMs: ['API_TIMEOUT_MS', 'VITE_API_TIMEOUT_MS', 'EXPO_PUBLIC_API_TIMEOUT_MS'],
  retryCount: ['API_RETRY_COUNT', 'VITE_API_RETRY_COUNT', 'EXPO_PUBLIC_API_RETRY_COUNT'],
  enableLogging: ['ENABLE_LOGGING', 'VITE_ENABLE_LOGGING', 'EXPO_PUBLIC_ENABLE_LOGGING'],
  allowOfflineMode: [
    'ALLOW_OFFLINE_MODE',
    'VITE_ALLOW_OFFLINE_MODE',
    'EXPO_PUBLIC_ALLOW_OFFLINE_MODE',
  ],
} as const;

const EXTRA_KEYS = {
  apiEnv: ['API_ENV', 'apiEnv'],
  apiUrl: ['API_URL', 'apiUrl'],
  timeoutMs: ['API_TIMEOUT_MS', 'apiTimeoutMs'],
  retryCount: ['API_RETRY_COUNT', 'apiRetryCount'],
  enableLogging: ['ENABLE_LOGGING', 'enableLogging'],
  allowOfflineMode: ['ALLOW_OFFLINE_MODE', 'allowOfflineMode'],
} as const;

function readFirstEnvValue(
  env: Record<string, string | undefined> | undefined,
  keys: readonly string[],
): string | undefined {
  if (!env) return undefined;

  for (const key of keys) {
    const value = env[key]?.trim();
    if (value) return value;
  }

  return undefined;
}

function readFirstExtraValue(
  extra: Record<string, unknown> | null | undefined,
  keys: readonly string[],
): unknown {
  if (!extra) return undefined;

  for (const key of keys) {
    if (extra[key] !== undefined) return extra[key];
  }

  return undefined;
}

function normalizeBaseUrl(value: string, allowRelative: boolean): string {
  const trimmed = value.trim();
  if (!trimmed) throw new Error('API base URL is empty');

  if (trimmed.startsWith('/')) {
    if (!allowRelative) {
      throw new Error(`Relative API base URL is not supported on this platform: ${trimmed}`);
    }

    const normalized = trimmed.replace(/\/+$/, '');
    return normalized || '/';
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`API base URL is not a valid URL: ${trimmed}`);
  }

  if (!/^https?:$/i.test(parsed.protocol)) {
    throw new Error(`API base URL must use http or https: ${trimmed}`);
  }

  const pathname = parsed.pathname.replace(/\/+$/, '');
  if (!pathname || pathname === '/') {
    parsed.pathname = '/api';
  }

  const normalized = parsed.toString().replace(/\/+$/, '');
  return normalized || trimmed;
}

function parseTimeoutMs(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isInteger(value) && value > 0) return value;
  if (typeof value !== 'string') return undefined;

  const parsed = Number(value.trim());
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

function parseRetryCount(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isInteger(value) && value >= 0) return value;
  if (typeof value !== 'string') return undefined;

  const parsed = Number(value.trim());
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : undefined;
}

function parseApiEnv(value: unknown): ApiEnv | undefined {
  if (typeof value !== 'string') return undefined;

  const normalized = value.trim().toLowerCase();
  return (API_ENVS as readonly string[]).includes(normalized) ? (normalized as ApiEnv) : undefined;
}

export function getApiConfig(env: ApiEnv): Pick<ApiConfig, 'baseUrl' | 'timeoutMs' | 'retryCount'> {
  return API_CONFIG[env];
}

export function resolveApiEnv(value: string | null | undefined): ApiEnv {
  return parseApiEnv(value) ?? 'dev';
}

function parseBoolean(value: unknown): boolean | undefined {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return undefined;

  const normalized = value.trim().toLowerCase();
  if (['1', 'true', 'yes', 'on'].includes(normalized)) return true;
  if (['0', 'false', 'no', 'off'].includes(normalized)) return false;
  return undefined;
}

function logConfigWarning(dev: boolean | undefined, message: string, error?: Error) {
  if (!dev) return;

  if (error) {
    console.warn(`[api-config] ${message}`, error);
    return;
  }

  console.warn(`[api-config] ${message}`);
}

export function buildApiConfig({
  platform,
  env,
  extra,
  fallbackBaseUrl,
  dev = false,
}: BuildApiConfigInput): ApiConfig {
  const defaults = PLATFORM_DEFAULTS[platform];
  const fallback = fallbackBaseUrl ?? DEFAULT_FALLBACKS[platform];
  const allowRelative = platform === 'web' || platform === 'electron';
  const envApiEnv = readFirstEnvValue(env, ENV_KEYS.apiEnv);
  const extraApiEnv = readFirstExtraValue(extra, EXTRA_KEYS.apiEnv);
  const envProfile = parseApiEnv(envApiEnv);
  const extraProfile = parseApiEnv(extraApiEnv);
  const envProfileConfig = envProfile ? API_ENV_CONFIG[envProfile] : null;
  const extraProfileConfig = extraProfile ? API_ENV_CONFIG[extraProfile] : null;

  const envApiUrl = readFirstEnvValue(env, ENV_KEYS.apiUrl);
  const extraApiUrl = readFirstExtraValue(extra, EXTRA_KEYS.apiUrl);
  const rawApiUrl =
    envApiUrl ??
    envProfileConfig?.baseUrl ??
    (typeof extraApiUrl === 'string' ? extraApiUrl : undefined) ??
    extraProfileConfig?.baseUrl ??
    fallback;

  let baseUrl: string;
  try {
    baseUrl = normalizeBaseUrl(rawApiUrl, allowRelative);
  } catch (error) {
    const normalizedFallback = normalizeBaseUrl(fallback, allowRelative);
    if (!dev) throw error;

    logConfigWarning(
      dev,
      `Invalid API base URL "${String(rawApiUrl)}". Falling back to "${normalizedFallback}".`,
      error instanceof Error ? error : undefined,
    );
    baseUrl = normalizedFallback;
  }

  const envTimeout = readFirstEnvValue(env, ENV_KEYS.timeoutMs);
  const extraTimeout = readFirstExtraValue(extra, EXTRA_KEYS.timeoutMs);
  const timeoutMs =
    parseTimeoutMs(envTimeout) ??
    envProfileConfig?.timeoutMs ??
    parseTimeoutMs(extraTimeout) ??
    extraProfileConfig?.timeoutMs ??
    defaults.timeoutMs;

  const envRetryCount = readFirstEnvValue(env, ENV_KEYS.retryCount);
  const extraRetryCount = readFirstExtraValue(extra, EXTRA_KEYS.retryCount);
  const retryCount =
    parseRetryCount(envRetryCount) ??
    envProfileConfig?.retryCount ??
    parseRetryCount(extraRetryCount) ??
    extraProfileConfig?.retryCount ??
    defaults.retryCount;

  const envLogging = readFirstEnvValue(env, ENV_KEYS.enableLogging);
  const extraLogging = readFirstExtraValue(extra, EXTRA_KEYS.enableLogging);
  const enableLogging = parseBoolean(envLogging ?? extraLogging) ?? (dev || defaults.enableLogging);

  const envOffline = readFirstEnvValue(env, ENV_KEYS.allowOfflineMode);
  const extraOffline = readFirstExtraValue(extra, EXTRA_KEYS.allowOfflineMode);
  const allowOfflineMode = parseBoolean(envOffline ?? extraOffline) ?? defaults.allowOfflineMode;

  return {
    baseUrl,
    timeoutMs,
    retryCount,
    enableLogging,
    allowOfflineMode,
  };
}
````

### `packages/shared/src/config/index.ts`
````
export * from './api.ts'
````

### `packages/shared/src/data/exercise-slots.ts`
````
/** One program slot satisfied by any listed key (OR). */
export interface ExerciseAltGroup {
  id: string;
  keys: readonly [string, ...string[]];
  label: string;
}

export const DEADLIFT_GLUTE_ALT_GROUP: ExerciseAltGroup = {
  id: 'deadlift-or-glute',
  keys: ['deadlift', 'gluteBridge'],
  label: 'Становая тяга / Ягодичный мост',
};

export const EXERCISE_ALT_GROUPS: readonly ExerciseAltGroup[] = [DEADLIFT_GLUTE_ALT_GROUP];

const ALT_KEYS = new Set(EXERCISE_ALT_GROUPS.flatMap(group => group.keys));

function groupForKey(key: string): ExerciseAltGroup | undefined {
  return EXERCISE_ALT_GROUPS.find(group => (group.keys as readonly string[]).includes(key));
}

export interface ExerciseSlot {
  keys: readonly string[];
  label: string;
}

/** Unlock slots — alt groups first (e.g. deadlift | gluteBridge share one). */
export function buildExerciseSlots(
  allExerciseKeys: readonly string[],
  nameOf: (key: string) => string,
): ExerciseSlot[] {
  const slots: ExerciseSlot[] = [];
  const slotted = new Set<string>();

  for (const group of EXERCISE_ALT_GROUPS) {
    slots.push({keys: group.keys, label: group.label});
    for (const key of group.keys) slotted.add(key);
  }

  for (const key of allExerciseKeys) {
    if (slotted.has(key)) continue;
    slots.push({keys: [key], label: nameOf(key)});
  }

  return slots;
}

export function isAltExerciseKey(key: string): boolean {
  return ALT_KEYS.has(key);
}

export function isSlotFilled(slot: ExerciseSlot, savedKeys: ReadonlySet<string>): boolean {
  return slot.keys.some(key => savedKeys.has(key));
}

export function countSavedExerciseSlots(
  savedKeys: Iterable<string>,
  slots: readonly ExerciseSlot[],
): number {
  const saved = new Set(savedKeys);
  return slots.filter(slot => isSlotFilled(slot, saved)).length;
}

export function allExerciseSlotsSaved(
  savedKeys: Iterable<string>,
  slots: readonly ExerciseSlot[],
): boolean {
  return countSavedExerciseSlots(savedKeys, slots) === slots.length;
}

export function getMissingExerciseSlotLabels(
  savedKeys: Iterable<string>,
  slots: readonly ExerciseSlot[],
): string[] {
  const saved = new Set(savedKeys);
  return slots.filter(slot => !isSlotFilled(slot, saved)).map(slot => slot.label);
}

/** Prefer saved alt variant; default to first key in group for empty slot. */
export function preferAltExerciseKey(
  keys: readonly string[],
  savedKeys: ReadonlySet<string>,
): string {
  for (const key of keys) {
    if (savedKeys.has(key)) return key;
  }
  return keys[0];
}

/**
 * Maps a program day key to the saved exercise key when alts apply
 * (e.g. TRAINING_DAYS gluteBridge → deadlift if only deadlift is saved).
 */
export function resolveProgramExerciseKey(
  programKey: string,
  savedByKey: ReadonlyMap<string, unknown>,
): string | null {
  const group = groupForKey(programKey);
  if (group) {
    for (const key of group.keys) {
      if (savedByKey.has(key)) return key;
    }
    return null;
  }
  return savedByKey.has(programKey) ? programKey : null;
}
````

### `packages/shared/src/data/exercises.ts`
````
import type {ExerciseConfig, TrainingDayDef} from '../types/index.ts';

export const TRAINING_DAYS: TrainingDayDef[] = [
  {
    dayNumber: 1,
    name: 'Толчок + Ноги',
    exerciseKeys: ['bench', 'legPress', 'legExt', 'curl', 'lateralRaise'],
  },
  {dayNumber: 2, name: 'Ноги + Тяга', exerciseKeys: ['squat', 'dbPress', 'pullUp', 'legExt']},
  {dayNumber: 3, name: 'Плечи + Ноги', exerciseKeys: ['ohp', 'row', 'gluteBridge', 'legCurl']},
];

export const EXERCISES: Record<string, ExerciseConfig> = {
  bench: {
    name: 'Жим штанги лёжа',
    type: 'A',
    step: 2.5,
    warmupStep: 5,
    primaryMuscle: 'chest',
    percentages: [68, 73, 78, 83, 75, 79, 85, 90],
    weekSchemes: [
      {sets: 4, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
    ],
  },
  squat: {
    name: 'Приседания со штангой',
    type: 'A',
    step: 2.5,
    warmupStep: 5,
    primaryMuscle: 'legs',
    percentages: [68, 73, 78, 83, 75, 79, 85, 90],
    weekSchemes: [
      {sets: 4, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
    ],
  },
  gluteBridge: {
    name: 'Ягодичный мост',
    type: 'A',
    step: 2.5,
    warmupStep: 5,
    primaryMuscle: 'legs',
    percentages: [68, 73, 78, 83, 75, 79, 85, 90],
    weekSchemes: [
      {sets: 4, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
    ],
  },
  legPress: {
    name: 'Жим ногами',
    type: 'D',
    step: 3,
    warmupStep: 5,
    primaryMuscle: 'legs',
    percentages: [65, 68, 70, 76, 68, 73, 75, 80],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 3, reps: 7},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
    ],
  },
  row: {
    name: 'Тяга штанги к поясу',
    type: 'A',
    step: 2.5,
    warmupStep: 5,
    primaryMuscle: 'back',
    percentages: [68, 73, 78, 83, 75, 79, 85, 90],
    weekSchemes: [
      {sets: 4, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
    ],
  },
  pullUp: {
    name: 'Подтягивания',
    type: 'A',
    step: 2.5,
    warmupStep: 2.5,
    primaryMuscle: 'back',
    percentages: [65, 68, 70, 76, 68, 73, 75, 80],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 3, reps: 7},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
    ],
    usesBodyWeight: true,
    isPullup: true,
  },
  ohp: {
    name: 'Жим штанги стоя',
    type: 'B',
    step: 2.5,
    warmupStep: 2.5,
    primaryMuscle: 'shoulders',
    percentages: [68, 75, 79, 85, 71, 77, 83, 88],
    weekSchemes: [
      {sets: 4, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
    ],
  },
  curl: {
    name: 'Подъём штанги на бицепс',
    type: 'B',
    step: 2.5,
    warmupStep: 2.5,
    primaryMuscle: 'biceps',
    percentages: [68, 75, 79, 85, 71, 77, 83, 88],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 3, reps: 8},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 3, reps: 4},
    ],
  },
  dbPress: {
    name: 'Жим гантелей лёжа',
    type: 'C',
    step: 2,
    warmupStep: 2,
    primaryMuscle: 'chest',
    percentages: [65, 68, 72, 75, 69, 73, 77, 80],
    weekSchemes: [
      {sets: 3, reps: 10},
      {sets: 3, reps: 10},
      {sets: 3, reps: 8},
      {sets: 3, reps: 8},
      {sets: 4, reps: 8},
      {sets: 3, reps: 8},
      {sets: 3, reps: 8},
      {sets: 4, reps: 6},
    ],
  },
  lateralRaise: {
    name: 'Махи с гантелями в стороны',
    type: 'C',
    step: 1,
    warmupStep: 1,
    primaryMuscle: 'shoulders',
    percentages: [65, 68, 72, 75, 69, 73, 77, 80],
    weekSchemes: [
      {sets: 3, reps: 10},
      {sets: 3, reps: 10},
      {sets: 3, reps: 8},
      {sets: 3, reps: 8},
      {sets: 4, reps: 8},
      {sets: 3, reps: 8},
      {sets: 3, reps: 8},
      {sets: 4, reps: 6},
    ],
  },
  legExt: {
    name: 'Разгибания ног',
    type: 'D',
    step: 3,
    warmupStep: 3,
    primaryMuscle: 'legs',
    percentages: [65, 68, 70, 76, 68, 73, 75, 80],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 3, reps: 7},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
    ],
  },
  legCurl: {
    name: 'Сгибания ног',
    type: 'D',
    step: 3,
    warmupStep: 3,
    primaryMuscle: 'legs',
    percentages: [65, 68, 70, 76, 68, 73, 75, 80],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 3, reps: 7},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
    ],
  },
};

/**
 * Split-only catalog entries (not Program 2.0 training unlock / calculator wheel).
 * Added for constructor muscle pools (chest dips, legs deadlift, triceps isolation).
 */
export const SPLIT_EXTRA_EXERCISES: Record<string, ExerciseConfig> = {
  dips: {
    name: 'Брусья с весом',
    type: 'A',
    step: 2.5,
    warmupStep: 2.5,
    primaryMuscle: 'chest',
    percentages: [66, 70, 74, 79, 72, 76, 81, 86],
    weekSchemes: [
      {sets: 4, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
    ],
    usesBodyWeight: true,
  },
  deadlift: {
    name: 'Становая тяга',
    type: 'A',
    step: 2.5,
    warmupStep: 5,
    // Primary: glutes + hamstrings; erectors assist — classify as legs for split tint/filters.
    primaryMuscle: 'legs',
    percentages: [65, 70, 75, 80, 72, 77, 82, 87],
    weekSchemes: [
      {sets: 3, reps: 6},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
      {sets: 4, reps: 3},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
      {sets: 3, reps: 3},
      {sets: 3, reps: 2},
    ],
  },
  /** Same type-B volume/percent program as curl; isolation for triceps. */
  lyingTricepExt: {
    name: 'Разгибание на трицепс лёжа',
    type: 'B',
    step: 2.5,
    warmupStep: 2.5,
    primaryMuscle: 'triceps',
    percentages: [68, 75, 79, 85, 71, 77, 83, 88],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 4, reps: 4},
      {sets: 3, reps: 8},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 3, reps: 4},
    ],
  },
  /** Seated calf machine — type D (machine calc) like leg curl / leg extension. */
  seatedCalfRaise: {
    name: 'Подъёмы на икры сидя в тренажёре',
    type: 'D',
    step: 3,
    warmupStep: 3,
    primaryMuscle: 'legs',
    percentages: [65, 68, 70, 76, 68, 73, 75, 80],
    weekSchemes: [
      {sets: 3, reps: 8},
      {sets: 4, reps: 7},
      {sets: 4, reps: 6},
      {sets: 4, reps: 5},
      {sets: 3, reps: 7},
      {sets: 4, reps: 6},
      {sets: 3, reps: 5},
      {sets: 4, reps: 4},
    ],
  },
};

/** Program 2.0 + split extras — lookups for constructor / persistence of split 1RM. */
export const CATALOG_EXERCISES: Record<string, ExerciseConfig> = {
  ...EXERCISES,
  ...SPLIT_EXTRA_EXERCISES,
};

export const TYPE_LABELS: Record<string, string> = {
  A: 'Тип А — Штанга крупная',
  B: 'Тип Б — Штанга малая',
  C: 'Тип В — Гантели',
  D: 'Тип Г — Тренажёр',
};

/** Program 2.0 unlock / saved-list limit (canon: 12). */
export const EX_COUNT = Object.keys(EXERCISES).length;

export const TYPE_COLORS: Record<string, string> = {
  A: '#ffb020',
  B: '#ffc94d',
  C: '#5ba4ff',
  D: '#3affb8',
};

export const SHORT_NAMES: Record<string, string> = {
  bench: 'Жим лёжа',
  dips: 'Брусья',
  squat: 'Присед',
  gluteBridge: 'Яг. мост',
  deadlift: 'Становая',
  legPress: 'Жим ног',
  row: 'Тяга к поясу',
  pullUp: 'Подтяг.',
  ohp: 'Жим стоя',
  curl: 'Бицепс',
  lyingTricepExt: 'Трицепс лёжа',
  dbPress: 'Жим ГН',
  lateralRaise: 'Махи',
  legExt: 'Разг. ног',
  legCurl: 'Сгиб. ног',
  seatedCalfRaise: 'Икры сидя',
};

/** Calculator / training picker order — Program 2.0 only. */
export const WHEEL_ORDER: string[] = [
  'bench',
  'squat',
  'gluteBridge',
  'legPress',
  'row',
  'ohp',
  'curl',
  'dbPress',
  'lateralRaise',
  'pullUp',
  'legCurl',
  'legExt',
];

/**
 * Split picker order: training set + extras.
 * Legs compounds first (deadlift → bridge → squat → press), isolation last.
 */
export const CATALOG_WHEEL_ORDER: string[] = [
  'bench',
  'dips',
  'deadlift',
  'gluteBridge',
  'squat',
  'legPress',
  'row',
  'ohp',
  'curl',
  'lyingTricepExt',
  'dbPress',
  'lateralRaise',
  'pullUp',
  'legCurl',
  'legExt',
  'seatedCalfRaise',
];

export function getCatalogExercise(key: string): ExerciseConfig | undefined {
  return CATALOG_EXERCISES[key];
}

export function isCatalogExerciseKey(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(CATALOG_EXERCISES, key);
}
````

### `packages/shared/src/data/learning-track.ts`
````
/**
 * LEARNING_TRACK — единый маршрут обучения (этап L2, docs/lectures-copy-plan-2026-11-10.md).
 *
 * Основа — selfstudy/content/learning-path.md (15 тем, уровни 🟢🟡🔴, граф зависимостей).
 * Правила этапа: только ссылки на существующие id — темы Теории (chapterId/group/topicId)
 * и статьи самоучителя (буквы A–O). Никаких копий текстов; id тем не меняются.
 * Инварианты: THEORY_CHAPTERS = 10, THEORY_READING_ARTICLES = 3, статьи A–O = 15.
 */
import type {LectureChapterId} from './theory.ts';
import {LECTURE_CHAPTER_GROUPS} from './theory.ts';

/** Публичное имя для UI: главы, к которым можно привязать шаг маршрута. */
export type LearningChapterId = LectureChapterId;

export type LearningStepLevel = 'base' | 'mid' | 'deep';
export type LearningStepPhase = 'month1' | 'month2' | 'health';
export type LearningArticleId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O';

export interface LearningTopicRef {
  chapterId: LearningChapterId;
  groupId: string;
  topicId: string;
}

export interface LearningTrackStep {
  id: string;
  kind: 'topic' | 'article';
  title: string;
  level: LearningStepLevel;
  phase: LearningStepPhase;
  /** Позиция в общем порядке маршрута (1–15, как в learning-path.md). */
  order: number;
  /** id шагов, которые надо пройти до этого. */
  requires: string[];
  /** Ближайшая тема Теории (связь «лекция → действие», этап L3). */
  topicRef?: LearningTopicRef;
  /** Буква статьи самоучителя. */
  articleId?: LearningArticleId;
}

export const LEARNING_ARTICLES: Readonly<Record<LearningArticleId, string>> = {
  A: 'A-otkaz-rir-poterya-skorosti',
  B: 'B-gspg-svobodnyy-testosteron',
  C: 'C-most-nervnaya-sistema',
  D: 'D-pochemu-god-a-ne-trenirovka',
  E: 'E-obem-ubuvayushchaya-otdacha',
  F: 'F-son-glavnaya-vosstanovleniya',
  G: 'G-plato-periodizaciya',
  H: 'H-chastota-split-fullbody',
  I: 'I-rpe-avtoregulyaciya',
  J: 'J-volokna-genetika',
  K: 'K-pitanie-massa-sushka',
  L: 'L-insulinorezistentnost',
  M: 'M-sosudy-gemodinamika',
  N: 'N-kogda-est-cirkadnye-ritmy',
  O: 'O-farmakologiya-serdce',
};

/** Порядок и связи — дословно из learning-path.md (§Маршрут новичка/продолжающего/здоровья). */
export const LEARNING_TRACK: readonly LearningTrackStep[] = [
  {
    id: 'lp-01-volume',
    kind: 'article',
    title: 'Объём и интенсивность — база',
    level: 'base',
    phase: 'month1',
    order: 1,
    requires: [],
    articleId: 'E',
    topicRef: {chapterId: 'basics', groupId: 'week-in-app', topicId: 'volume-colors'},
  },
  {
    id: 'lp-02-rir',
    kind: 'article',
    title: 'Отказ, RIR и потеря скорости',
    level: 'base',
    phase: 'month1',
    order: 2,
    requires: ['lp-01-volume'],
    articleId: 'A',
    topicRef: {chapterId: 'basics', groupId: 'effort', topicId: 'rpe'},
  },
  {
    id: 'lp-03-year-horizon',
    kind: 'article',
    title: 'Почему год, а не тренировка',
    level: 'base',
    phase: 'month1',
    order: 3,
    requires: ['lp-02-rir'],
    articleId: 'D',
    topicRef: {chapterId: 'basics', groupId: 'progression', topicId: 'overload'},
  },
  {
    id: 'lp-04-sleep',
    kind: 'article',
    title: 'Сон и восстановление',
    level: 'base',
    phase: 'month1',
    order: 4,
    requires: [],
    articleId: 'F',
    topicRef: {chapterId: 'late-dinner', groupId: 'melatonin-glucose', topicId: 'antagonism'},
  },
  {
    id: 'lp-05-stress-nerves',
    kind: 'article',
    title: 'Стресс и нервная система',
    level: 'mid',
    phase: 'month1',
    order: 5,
    requires: ['lp-04-sleep'],
    articleId: 'C',
  },
  {
    id: 'lp-06-periodization',
    kind: 'article',
    title: 'Периодизация и плато',
    level: 'mid',
    phase: 'month1',
    order: 6,
    requires: ['lp-01-volume', 'lp-02-rir'],
    articleId: 'G',
    topicRef: {chapterId: 'basics', groupId: 'progression', topicId: 'wave'},
  },
  {
    id: 'lp-07-frequency',
    kind: 'article',
    title: 'Частота, сплит и фуллбоди',
    level: 'mid',
    phase: 'month2',
    order: 7,
    requires: ['lp-02-rir', 'lp-06-periodization'],
    articleId: 'H',
  },
  {
    id: 'lp-08-autoregulation',
    kind: 'article',
    title: 'Авторегуляция и RPE',
    level: 'mid',
    phase: 'month2',
    order: 8,
    requires: ['lp-02-rir'],
    articleId: 'I',
    topicRef: {chapterId: 'specs', groupId: 'rpe-scale', topicId: 'rpe-reserve'},
  },
  {
    id: 'lp-09-fibers',
    kind: 'article',
    title: 'Типы волокон и генетика',
    level: 'deep',
    phase: 'month2',
    order: 9,
    requires: ['lp-02-rir', 'lp-08-autoregulation'],
    articleId: 'J',
  },
  {
    id: 'lp-10-nutrition-mass',
    kind: 'article',
    title: 'Питание для массы и сушки',
    level: 'mid',
    phase: 'month2',
    order: 10,
    requires: ['lp-02-rir', 'lp-09-fibers'],
    articleId: 'K',
  },
  {
    id: 'lp-11-insulin',
    kind: 'article',
    title: 'Метаболизм и инсулинорезистентность',
    level: 'base',
    phase: 'health',
    order: 11,
    requires: [],
    articleId: 'L',
    topicRef: {chapterId: 'diabetes-habits', groupId: 'habits', topicId: 'sedentary-glut4'},
  },
  {
    id: 'lp-12-vessels',
    kind: 'article',
    title: 'Сосуды и атеросклероз',
    level: 'mid',
    phase: 'health',
    order: 12,
    requires: ['lp-11-insulin'],
    articleId: 'M',
    topicRef: {chapterId: 'cardio', groupId: 'wall-blood-pressure', topicId: 'lipids-inflammation'},
  },
  {
    id: 'lp-13-circadian',
    kind: 'article',
    title: 'Питание и циркадные ритмы',
    level: 'mid',
    phase: 'health',
    order: 13,
    requires: ['lp-11-insulin'],
    articleId: 'N',
    topicRef: {chapterId: 'late-dinner', groupId: 'chronotypes', topicId: 'sleep-clock'},
  },
  {
    id: 'lp-14-shbg',
    kind: 'article',
    title: 'ГСПГ и тестостерон',
    level: 'deep',
    phase: 'health',
    order: 14,
    requires: ['lp-05-stress-nerves', 'lp-11-insulin'],
    articleId: 'B',
  },
  {
    id: 'lp-15-pharma-heart',
    kind: 'article',
    title: 'Фармакология и сердце',
    level: 'deep',
    phase: 'health',
    order: 15,
    requires: ['lp-12-vessels', 'lp-14-shbg'],
    articleId: 'O',
  },
];

/** id всех шагов (для проверки requires и для UI). */
export const LEARNING_TRACK_IDS: readonly string[] = LEARNING_TRACK.map(step => step.id);

/** Шаг по id, либо undefined. */
export function getLearningStep(id: string): LearningTrackStep | undefined {
  return LEARNING_TRACK.find(step => step.id === id);
}

/**
 * Проверка доступности шага: все requires имеют отметку checked = 'ok'
 * (прочитанное без самопроверки предпосылки не открывает следующий шаг —
 * по правилу learning-path «не переходить, пока не пройдены темы со стрелкой "до"»).
 */
export function isLearningStepUnlocked(
  step: LearningTrackStep,
  progress: Readonly<Record<string, {read: boolean; checked?: 'ok' | 'retry'}>>,
): boolean {
  return step.requires.every(requiredId => progress[requiredId]?.checked === 'ok');
}

/** Следующий шаг трека: первый заблокированный по порядку, либо undefined (всё пройдено). */
export function nextLearningStep(
  progress: Readonly<Record<string, {read: boolean; checked?: 'ok' | 'retry'}>>,
): LearningTrackStep | undefined {
  return LEARNING_TRACK.find(step => !isLearningStepUnlocked(step, progress));
}

/**
 * Сводка по треку: сколько шагов пройдено (checked = 'ok'), сколько всего,
 * сколько прочитано без самопроверки.
 */
export function learningTrackStats(
  progress: Readonly<Record<string, {read: boolean; checked?: 'ok' | 'retry'}>>,
): {total: number; done: number; read: number} {
  const total = LEARNING_TRACK.length;
  let done = 0;
  let read = 0;
  for (const step of LEARNING_TRACK) {
    const item = progress[step.id];
    if (item?.checked === 'ok') done += 1;
    else if (item?.read) read += 1;
  }
  return {total, done, read};
}

/** Все группы лекций по главам — для валидации topicRef (tests + L3-навигация). */
export function groupsOfChapter(chapterId: LearningChapterId) {
  return LECTURE_CHAPTER_GROUPS[chapterId] ?? [];
}
````

### `packages/shared/src/data/muscles.ts`
````
import type {MuscleMeta} from '../types/index.ts';

export const MUSCLE_CONTRIB: Record<string, Record<string, number>> = {
  bench: {chest: 1.0, triceps: 0.4, front_delt: 0.2},
  dips: {chest: 0.7, triceps: 0.5, front_delt: 0.2},
  gluteBridge: {glutes: 0.8, hamstrings: 0.2},
  deadlift: {glutes: 0.5, hamstrings: 0.4, traps: 0.2},
  legPress: {quads: 0.7, glutes: 0.3},
  squat: {quads: 0.6, glutes: 0.4},
  row: {lats: 0.5, traps: 0.3, biceps: 0.2, rear_delt: 0.2},
  pullUp: {lats: 0.7, biceps: 0.3},
  ohp: {front_delt: 0.7, mid_delt: 0.3, triceps: 0.3},
  curl: {biceps: 1.0},
  lyingTricepExt: {triceps: 1.0},
  dbPress: {chest: 0.7, triceps: 0.3, front_delt: 0.2},
  lateralRaise: {mid_delt: 1.0},
  legExt: {quads: 1.0},
  legCurl: {hamstrings: 1.0},
  seatedCalfRaise: {calves: 1.0},
};

export const MUSCLE_META: Record<string, MuscleMeta> = {
  chest: {label: 'Грудь', color: '#ffb020', catKey: 'push'},
  front_delt: {label: 'Перед. дельта', color: '#e85a2a', catKey: 'push'},
  mid_delt: {label: 'Сред. дельта', color: '#d04a20', catKey: 'push'},
  triceps: {label: 'Трицепс', color: '#b83a18', catKey: 'push'},
  lats: {label: 'Широчайшие', color: '#5ba4ff', catKey: 'pull'},
  biceps: {label: 'Бицепс', color: '#4090ee', catKey: 'pull'},
  traps: {label: 'Трапеции', color: '#2b77d4', catKey: 'pull'},
  rear_delt: {label: 'Задн. дельта', color: '#1a5eb8', catKey: 'pull'},
  quads: {label: 'Квадрицепсы', color: '#3affb8', catKey: 'legs'},
  glutes: {label: 'Ягодичные', color: '#00e099', catKey: 'legs'},
  hamstrings: {label: 'Бицепс бедра', color: '#00b878', catKey: 'legs'},
  calves: {label: 'Икры', color: '#00a868', catKey: 'legs'},
};

export const MUSCLE_ORDER = [
  'chest',
  'front_delt',
  'mid_delt',
  'triceps',
  'lats',
  'biceps',
  'traps',
  'rear_delt',
  'quads',
  'glutes',
  'hamstrings',
  'calves',
];

export const CAT_ORDER = ['push', 'pull', 'legs'] as const;

export const CAT_META: Record<string, {label: string; color: string}> = {
  push: {label: 'Жим', color: '#ffb020'},
  pull: {label: 'Тяга', color: '#5ba4ff'},
  legs: {label: 'Ноги', color: '#3affb8'},
};
````

### `packages/shared/src/data/rpe-rir-cards.ts`
````
export type TheoryCardBasis = 'исследования' | 'смешанная база' | 'эвристика'

export interface TheoryCard {
  id: string
  title: string
  category: 'сила' | 'техника' | 'восстановление' | 'гипертрофия'
  difficulty: 1 | 2 | 3
  basis: TheoryCardBasis
  front: string
  back: string
  examples: string[]
  source: string
  tags: string[]
}

export const RPE_RIR_THEORY_CARDS: TheoryCard[] = [
  {
    id: 'rpe_rir_mapping',
    title: 'Связь RPE и RIR',
    category: 'сила',
    difficulty: 1,
    basis: 'исследования',
    front: 'Как связаны шкалы RPE и RIR в силовом тренинге?',
    back: 'В силовом тренинге шкала RPE привязана к RIR: RPE 10 примерно равен нулю RIR, RPE 9 — одному RIR. RPE 8 примерно равен двум RIR, RPE 7 — трём RIR. Это рабочее правило для планирования близости к отказу, а не точная математика. На длинных подходах точность такой оценки обычно ниже.',
    examples: [
      'Присед 150×5 @8 означает, что у тебя осталось примерно 2 повторения в запасе.',
      'Если по плану 3×5 @7, вес подбирают так, чтобы каждый подход заканчивался с запасом 3 RIR. Смысл не в том, чтобы выжать фиксированный %1ПМ любой ценой.',
    ],
    source: 'Zourdos et al., 2016; Helms et al., 2016.',
    tags: ['RPE', 'RIR', 'авторегуляция', '1ПМ'],
  },
  {
    id: 'rpe_95_vs_10',
    title: 'Чем RPE 9,5 отличается от RPE 10',
    category: 'сила',
    difficulty: 2,
    basis: 'исследования',
    front: 'Почему в шкале есть RPE 9,5 и зачем он нужен?',
    back: 'RPE 10 означает предельное усилие: ни дополнительное повторение, ни более тяжёлый вес на то же число повторений обычно уже недоступны. RPE 9,5 означает почти максимум: ещё одно повторение маловероятно, но небольшой прирост веса на те же повторения иногда возможен. Эта градация полезна для тяжёлых синглов, двоек и троек, где шаг в 1 RPE слишком груб.',
    examples: [
      'Становая 220×1 @10 — это дневной максимум.',
      'Становая 215×1 @9,5 — повторение, скорее всего, уже не добавишь. Но 217,5 кг в этот день ещё можно было бы попробовать.',
    ],
    source: 'Zourdos et al., 2016.',
    tags: ['RPE 9,5', 'тяжёлые синглы', 'шкала усилия'],
  },
  {
    id: 'why_not_percent_only',
    title: 'Почему одного %1ПМ недостаточно',
    category: 'сила',
    difficulty: 2,
    basis: 'смешанная база',
    front: 'Почему фиксированный %1ПМ хуже отражает реальную готовность, чем %1ПМ + RPE?',
    back: 'Фиксированный %1ПМ предполагает, что твоя текущая форма совпадает с днём теста максимума. На практике готовность меняется из-за усталости, сна, веса тела, порядка упражнений и других факторов. Поэтому для ежедневной подстройки полезнее связка %1ПМ и целевого RPE. Процент задаёт ориентир, а RPE помогает не держать вес любой ценой. Это не значит, что RPE всегда даст лучший результат, но он делает назначение нагрузки более гибким.',
    examples: [
      'По плану 80%×5, но сегодня это ощущается как @9 вместо ожидаемого @7. Тогда RPE позволяет снизить вес и не ломать сессию.',
      'В хороший день тот же целевой @8 может дать вес выше обычного. Так ты получаешь больше специфической силовой работы без отдельного тестирования.',
    ],
    source: 'Zourdos et al., 2016; практическая логика авторегуляции.',
    tags: ['%1ПМ', 'готовность', 'авторегуляция', 'сила'],
  },
  {
    id: 'rir_accuracy_by_load',
    title: 'Точность RIR зависит от тяжести веса',
    category: 'техника',
    difficulty: 2,
    basis: 'исследования',
    front: 'На каких весах субъективная оценка RIR обычно точнее?',
    back: 'Оценка RIR обычно точнее, когда вес тяжелее и подход ближе к отказу. На более лёгких и длинных подходах люди чаще ошибаются в том, сколько повторений у них осталось. Поэтому RPE/RIR-таблицы обычно надёжнее работают в низко- и среднеповторных силовых диапазонах, чем в очень длинных подходах.',
    examples: [
      '2 RIR в тройке на тяжёлом весе обычно определить легче, чем 2 RIR в подходе на 10–12 повторений.',
      'Если работа идёт в диапазоне 8–12 повторений, полезно закладывать больший допуск по весу и не считать шкалу абсолютно точной.',
    ],
    source: 'Mansfield et al., 2020; Hughes et al., 2020.',
    tags: ['RIR', 'точность', 'нагрузка', 'проценты'],
  },
  {
    id: 'e1rm_from_set',
    title: 'Прогнозируемый дневной максимум',
    category: 'техника',
    difficulty: 2,
    basis: 'смешанная база',
    front: 'Как посчитать прогнозируемый дневной максимум (e1RM/ПДМ) из рабочего подхода?',
    back: 'e1RM — это оценка текущего максимума по уже выполненному подходу. В практических калькуляторах его считают так: e1RM = вес / коэффициент, где коэффициент берут из таблицы для конкретной пары повторения + RPE. Например, если для подхода на 8 повторений на RPE 8 принят коэффициент 0,86, то 180 / 0,86 = 209,3 кг. Полезность в том, что ты ориентируешься на текущую готовность по рабочему подходу, а не на старый тест 1ПМ. Ограничение: результат зависит от выбранной таблицы и индивидуальной вариативности, поэтому e1RM — оценка, а не измеренный максимум.',
    examples: [
      '180×3 @8 при коэффициенте 0,86 даёт e1RM около 209,3 кг.',
      'Если тот же спортсмен делает 165×6 @9 и получает более низкий e1RM, это может отражать худшую текущую готовность. Но это не обязательно реальное падение истинного 1ПМ.',
    ],
    source: 'Практика RPE-таблиц; Zourdos et al., 2016.',
    tags: ['e1RM', 'ПДМ', 'калькулятор', 'RPE'],
  },
  {
    id: 'next_set_autoload',
    title: 'Автоподбор веса на следующий подход',
    category: 'сила',
    difficulty: 2,
    basis: 'эвристика',
    front: 'Как использовать ПДМ для выбора веса в следующем подходе?',
    back: 'Практический алгоритм такой: оцениваешь выполненный подход и получаешь e1RM. Затем умножаешь его на коэффициент для целевых повторений и целевого RPE и округляешь вес к доступному шагу штанги. Это помогает держать нужную зону усилия, если предыдущий подход вышел тяжелее или легче плана. Но это именно коучинговая эвристика: следующий вес всё равно стоит сверять по технике, скорости и ощущениям.',
    examples: [
      'После 180×3 @8,5 e1RM может снизиться, и следующая тройка @8 по формуле получится немного легче прежнего плана.',
      'Если первый тестовый подход вышел @7,5 вместо @8, следующий рабочий вес можно немного повысить. Это лучше, чем ждать, пока ошибка накопится в конце упражнения.',
    ],
    source: 'Практическая эвристика на базе e1RM и RPE/RIR.',
    tags: ['автоподбор', 'e1RM', 'округление', 'подходы'],
  },
  {
    id: 'e1rm_drop_signal',
    title: 'Падение ПДМ как индикатор утомления',
    category: 'восстановление',
    difficulty: 3,
    basis: 'смешанная база',
    front: 'Что означает падение прогнозируемого дневного максимума от подхода к подходу?',
    back: 'Если e1RM заметно падает от подхода к подходу, усталость накапливается быстрее плана. На практике тренеры часто реагируют, когда просадка становится заметной и устойчивой несколько подходов подряд, например на несколько процентов. Но универсального научно подтверждённого порога вроде ровно 3–5% нет: ориентироваться стоит вместе с техникой, скоростью и целевым RPE.',
    examples: [
      '209,3 → 203,7 кг за несколько подходов может быть рабочей просадкой, если техника и целевой RPE ещё под контролем.',
      'Если e1RM и скорость системно падают, а плановые @8 превращаются в @9,5–10, логично снизить вес, убрать повторение или закончить упражнение.',
    ],
    source: 'Mangine et al., 2022; практическая эвристика авторегуляции.',
    tags: ['утомление', 'e1RM', 'авторегуляция', 'контроль'],
  },
  {
    id: 'rest_interval_rpe_drift',
    title: 'Почему RPE растёт быстрее при коротком отдыхе',
    category: 'восстановление',
    difficulty: 2,
    basis: 'исследования',
    front: 'Почему один и тот же вес ощущается тяжелее от подхода к подходу при коротком отдыхе?',
    back: 'При коротком отдыхе ты хуже восстанавливаешь локальную работоспособность. Поэтому одинаковый вес чаще ощущается тяжелее, а число повторений и скорость падают быстрее. Для силовой работы более длинные интервалы отдыха обычно лучше сохраняют качество подходов. Для гипертрофии различия по росту мышцы менее однозначны, но короткий отдых нередко уменьшает объём, который удаётся выполнить.',
    examples: [
      'Если стартовать с 160×6 @8, то при отдыхе 2–3 минуты следующие подходы часто уходят вверх по RPE быстрее. При 5–8 минутах они растут медленнее.',
      'Если цель — тяжёлые пятёрки и стабильная техника, длинный отдых обычно продуктивнее, чем жёсткое ограничение до 90–120 секунд.',
    ],
    source: 'Miranda et al., 2013; Senna et al., 2016; Singer et al., 2024.',
    tags: ['отдых', 'RPE', 'утомление', 'межподходный интервал'],
  },
  {
    id: 'five_percent_one_rpe_rule',
    title: 'Правило 5% или минус 1 повторение примерно равно минус 1 RPE',
    category: 'техника',
    difficulty: 2,
    basis: 'эвристика',
    front: 'Насколько полезно практическое правило: убрать 1 повторение или около 5% веса, чтобы снизить RPE примерно на 1?',
    back: 'Как полевое правило это полезно: минус около 5% веса или одно повторение часто снижает тяжесть примерно на шаг RPE. Но это не закон: сдвиг зависит от упражнения, уровня спортсмена, диапазона повторений и того, насколько точно ты оцениваешь RIR. Используй правило как стартовую прикидку, а не как точную математику.',
    examples: [
      'Если 150×5 ощущается как @9, то для @8 можно сначала попробовать 150×4 или примерно 142,5–145×5.',
      'Если 100×8 @8,5, снижение веса на 5% может не дать идеально тот же RPE. Но часто это помогает быстро попасть ближе к целевой зоне.',
    ],
    source: 'Практическая эвристика; индивидуальная вариативность повторений на %1ПМ.',
    tags: ['эвристика', 'коррекция веса', 'повторения', 'RPE'],
  },
  {
    id: 'rir_improves_with_exposure',
    title: 'Почему первая оценка RIR часто шумнее последующих',
    category: 'техника',
    difficulty: 2,
    basis: 'исследования',
    front: 'Почему спортсмен нередко ошибается с RIR в первом рабочем подходе, а потом попадает точнее?',
    back: 'Первые оценки RIR часто шумнее: спортсмен ещё не поймал локальное усилие именно в этом упражнении и в этот день. После первого рабочего подхода калибровка обычно улучшается, особенно если работа идёт ближе к отказу. Поэтому первый рабочий подход часто разумно использовать как калибровочный, а более жёсткие решения по весу принимать уже после него.',
    examples: [
      'Первый подход жима может показаться @9, а после накопления ощущения тот же вес оценивается ближе к реальному @8.',
      'Тестовый подход 1×3–5 @7,5–8 в начале упражнения даёт более надёжную базу для дальнейшего автоподбора.',
    ],
    source: 'Mansfield et al., 2020.',
    tags: ['калибровка', 'RIR', 'ошибка оценки', 'первый подход'],
  },
  {
    id: 'high_rpe_rare',
    title: 'Когда зона RPE 9.5–10 действительно нужна',
    category: 'сила',
    difficulty: 3,
    basis: 'исследования',
    front: 'Нужно ли регулярно заходить в RPE 9,5–10, чтобы расти в силе и мышцах?',
    back: 'Нет, постоянно жить в зоне RPE 9,5–10 не нужно. Работа очень близко к отказу обычно повышает утомление сильнее и надёжнее, чем улучшает долгосрочный результат. Поэтому такие усилия чаще используют как редкие контрольные точки, пиковые синглы или тестирование. Основной объём обычно держат немного дальше от отказа.',
    examples: [
      'Один сингл @9 каждые 1–3 недели — нормальный способ держать специфичность в приседе или тяге.',
      'Несколько тяжёлых рабочих подходов подряд в зоне @9,5–10 чаще создают долг по восстановлению, чем дают добавочную пользу.',
    ],
    source: 'Grgic et al., 2022; данные о proximity-to-failure и утомлении.',
    tags: ['отказ', 'пикинг', 'усталость', 'RPE 10'],
  },
  {
    id: 'deload_after_peak',
    title: 'Разгрузка после очень тяжёлых сессий',
    category: 'восстановление',
    difficulty: 2,
    basis: 'смешанная база',
    front: 'Почему после тяжёлых проходок разумно иногда вставлять разгрузку?',
    back: 'После блоков с очень тяжёлой работой и высокой близостью к отказу разгрузка может быть разумной. Тем более если скорость, e1RM, самочувствие или качество техники не возвращаются к обычному уровню. Но это не автоматическое правило после каждой тяжёлой тренировки. Смысл разгрузки — снять накопленную усталость настолько, чтобы следующая волна снова давала качественную работу.',
    examples: [
      'После ряда тяжёлых синглов и дублей облегчённая неделя может помочь вернуть качество техники и рабочую скорость.',
      'Если через 48–72 часа показатели остаются заметно просевшими, разгрузка часто продуктивнее, чем попытка сразу додавить объём.',
    ],
    source: 'Практика периодизации; Mangine et al., 2022.',
    tags: ['разгрузка', 'восстановление', 'пикинг', 'усталость'],
  },
  {
    id: 'backoff_percentages',
    title: 'Back-off подходы после top set',
    category: 'сила',
    difficulty: 3,
    basis: 'эвристика',
    front: 'Зачем после тяжёлого top set снижать вес на несколько процентов вместо продолжения тем же весом?',
    back: 'Смысл back-off подходов — отделить тяжёлый ориентирующий top set от дальнейшего рабочего объёма. Небольшое снижение веса после top set помогает удержать технику, скорость и нужный RPE в следующих подходах. Типичный диапазон снижения — несколько процентов, но точное число зависит от упражнения, цели блока и того, насколько тяжёлым был top set.',
    examples: [
      'Top set: 200×3 @8. Затем небольшой шаг вниз, чтобы последующие тройки остались рабочими, а не превратились в цепочку почти отказных подходов.',
      'Если цель — больше объёма в блоке накопления, снижение обычно делают больше, чем в коротком силовом блоке.',
    ],
    source: 'Практическая стратегия силового программирования.',
    tags: ['top set', 'back-off', 'объём', 'пауэрлифтинг'],
  },
  {
    id: 'hypertrophy_not_to_failure',
    title: 'Для гипертрофии не обязательно доходить до отказа',
    category: 'гипертрофия',
    difficulty: 2,
    basis: 'исследования',
    front: 'Нужно ли доводить каждый подход до отказа ради роста мышц?',
    back: 'Нет — если общий объём программы сопоставим, большинство гипертрофийных подходов не обязательно доводить до отказа. Обычно достаточно работать близко к нему, например оставляя 1–3 повторения в запасе. Отказ можно использовать точечно, особенно в изоляции, но делать его фоном всей программы обычно невыгодно по утомлению.',
    examples: [
      'Жим гантелей 3×10 @8–9 даёт гипертрофийный стимул без постоянного отказа.',
      'Сгибания на бицепс можно иногда вести до отказа в последнем подходе, но не обязательно делать так во всех упражнениях.',
    ],
    source: 'Grgic et al., 2022; Refalo et al., 2023.',
    tags: ['гипертрофия', 'отказ', 'RIR', 'объём'],
  },
  {
    id: 'strength_vs_hypertrophy_loads',
    title: 'Какие зоны нагрузки лучше для силы и какие для гипертрофии',
    category: 'сила',
    difficulty: 2,
    basis: 'исследования',
    front: 'Что говорят крупные обзоры о нагрузках для силы и гипертрофии?',
    back: 'Для роста максимальной силы тяжёлые нагрузки обычно дают преимущество: они лучше развивают навык и специфичность работы с большими весами. Для гипертрофии диапазон рабочих нагрузок шире: мышцы могут расти и на тяжёлых, и на лёгких весах. Главное — достаточная напряжённость подходов и не слишком малый общий объём. Поэтому силовой блок чаще строят вокруг тяжёлых низкоповторных подходов, а гипертрофийный — вокруг удобного объёма, а не одного магического процента.',
    examples: [
      'Сила: несколько рабочих подходов в диапазоне 3–5 повторений на тяжёлых весах.',
      'Гипертрофия: удобны 6–12 повторений, но рост возможен и вне этого диапазона, если усилие и объём достаточны.',
    ],
    source: 'Schoenfeld et al., 2021; dose-response meta-analyses on strength and hypertrophy.',
    tags: ['сила', 'гипертрофия', 'проценты', 'объём'],
  },
  {
    id: 'volume_table_from_file',
    title: 'Ориентиры объёма по зонам RPE и %1ПМ',
    category: 'сила',
    difficulty: 2,
    basis: 'эвристика',
    front: 'Можно ли использовать таблицы объёма по зонам RPE и %1ПМ как готовую норму?',
    back: 'Такие таблицы полезны как стартовые ориентиры, а не как жёсткая норма. Общая логика верная: чем выше интенсивность и чем ближе работа к отказу, тем меньше устойчивый объём. Такой объём обычно удаётся качественно переварить в одной сессии. Но конкретные диапазоны повторений и общего объёма всегда нужно подгонять под упражнение, стаж и текущую усталость.',
    examples: [
      'Если цель — техника и накопление, объём на умеренных весах обычно можно держать заметно выше, чем в тяжёлой зоне около 90%+.',
      'Если цель — тяжёлые синглы, даже несколько качественных одиночных повторений могут уже быть достаточным сессионным объёмом.',
    ],
    source: 'Практические ориентиры калькулятора; не универсальный стандарт.',
    tags: ['объём', 'RPE зоны', '%1ПМ', 'планирование'],
  },
  {
    id: 'session_sets_practical_cap',
    title: 'Почему 4–6 рабочих сетов на упражнение часто достаточно',
    category: 'восстановление',
    difficulty: 2,
    basis: 'эвристика',
    front: 'Почему во многих программах на одно упражнение часто хватает примерно 4–6 рабочих подходов?',
    back: 'Для многих упражнений 4–6 рабочих подходов в сессии действительно хватает, чтобы получить стимул без лишнего раздувания усталости. Но это не строгий потолок: на нужное число подходов влияют нагрузка, близость к отказу, стаж и место упражнения в тренировке. Идея не в числе как таковом: после нескольких качественных подходов малоценный объём на падающей технике уже не нужен.',
    examples: [
      'Присед: один top set и несколько back-off подходов часто продуктивнее, чем длинная цепочка тяжёлых подходов с расползающейся техникой.',
      'Если после нескольких рабочих подходов скорость и качество системно падают, добавление ещё нескольких подходов часто даёт мало пользы.',
    ],
    source: 'Практическая эвристика управления качеством и усталостью.',
    tags: ['подходы', 'усталость', 'минимально эффективный объём', 'качество'],
  },
  {
    id: 'rounding_increment',
    title: 'Почему калькулятор округляет к шагу штанги',
    category: 'техника',
    difficulty: 1,
    basis: 'эвристика',
    front: 'Зачем округлять расчётный вес к ближайшему доступному шагу штанги?',
    back: 'Потому что расчётный вес по RPE или e1RM — это оценка, а не лабораторная истина. На штанге нужен исполнимый вес, который реально собрать и воспроизводить между тренировками. Округление к ближайшему доступному шагу убирает ложную точность и делает схему пригодной для зала. Чем меньше шаг дисков, тем тоньше можно корректировать нагрузку в тяжёлых силовых зонах.',
    examples: [
      'Если формула выдала 181,8 кг, на практике обычно выбирают ближайший реально собираемый вес.',
      'Если зал позволяет шаг 1,25 кг, тонкая корректировка полезнее всего в тяжёлых зонах. Лишние 2,5 кг там уже заметно меняют RPE.',
    ],
    source: 'Практика силового тренинга и программирования.',
    tags: ['округление', 'штанга', 'практика', 'калькулятор'],
  },

  // ────── НЕЙРОННАЯ АДАПТАЦИЯ (NA) ──────
  {
    id: 'NA_01',
    title: 'Нейронная адаптация как первый драйвер силы',
    category: 'сила',
    difficulty: 1,
    basis: 'исследования',
    front: 'Почему в первые 2–6 недель сила часто растёт быстрее, чем объём мышц?',
    back: 'Потому что ранний прирост силы часто обеспечивается не гипертрофией, а улучшением работы нервной системы. Выше активация агонистов и межмышечная координация, выше motor unit recruitment и rate coding. Для практики это значит, что быстрый рост рабочих весов в начале цикла нельзя автоматически трактовать как быстрый набор мышц. Это нужно понимать, чтобы не завышать ожидания и не менять программу только потому, что визуально мышцы не выросли.',
    examples: [
      'Новичок прибавил 10–20 кг в приседе за 4–8 недель при минимальных изменениях окружности бедра.',
      'После 3–4 недель частой практики паузного жима штанга идёт увереннее, хотя вес тела почти не изменился.',
    ],
    source: 'Sale, 1988; Del Vecchio et al., 2019; Škarabot et al., 2020.',
    tags: ['нейронная_адаптация', 'ранний_прогресс', 'сила'],
  },
  {
    id: 'NA_02',
    title: 'Кривая сила–скорость',
    category: 'сила',
    difficulty: 2,
    basis: 'исследования',
    front: 'Что практически означает кривая сила–скорость для силового цикла?',
    back: 'Чем выше внешняя нагрузка, тем ниже скорость; чем ниже нагрузка, тем выше возможная скорость. Поэтому тяжёлые веса лучше развивают максимальную силу, а умеренные/лёгкие с высоким намерением ускорения — скорость развития силы и мощность. Так проще попадать в ограничивающее качество: при слабой чистой силе одной скоростной работой проблему не решить. Если не хватает взрывного старта, одних тяжёлых медленных повторений недостаточно.',
    examples: [
      'Для роста 1ПМ в жиме основа цикла строится вокруг тяжёлых подходов, а не только вокруг лёгких скоростных жимов.',
      'Для улучшения старта в тяге добавляют работу с быстрым намерением и умеренной нагрузкой, а не только тяжёлые двойки.',
    ],
    source: 'Zhang et al., 2023; Chen et al., 2024 meta-analysis context.',
    tags: ['сила_скорость', 'мощность', 'программирование'],
  },
  {
    id: 'NA_03',
    title: 'Рекрутирование моторных единиц',
    category: 'сила',
    difficulty: 2,
    basis: 'исследования',
    front: 'Зачем силовику понимать рекрутирование моторных единиц и rate coding?',
    back: 'Высокая сила зависит от того, сколько моторных единиц удаётся быстро подключить и с какой частотой они разряжаются. После нескольких недель силовой тренировки прирост силы связан с увеличением motor neuron output, recruitment и rate coding. Это нужно, чтобы понимать: близкие к тяжёлым усилиям подходы и техника важнее памповой работы, если задача — рост 1ПМ.',
    examples: [
      'Если цель — силовой жим, бесконечные подходы по 12–15 повторений не заменяют контакт с тяжёлыми весами.',
      'Если цель — скорость старта, баллистическая работа улучшает быстрое включение, но не заменяет тяжёлые приседы.',
    ],
    source: 'Del Vecchio et al., 2019; Škarabot et al., 2020.',
    tags: ['моторные_единицы', 'rate_coding', 'силовая_физиология'],
  },
  {
    id: 'NA_04',
    title: 'Утомление и качество силового сигнала',
    category: 'восстановление',
    difficulty: 2,
    basis: 'исследования',
    front: 'Почему чрезмерное утомление часто мешает силе, даже если объём кажется рабочим?',
    back: 'Потому что накопленная усталость ухудшает скорость развития усилия, технику и восстановление между сессиями. При более высокой потере скорости более высокий порог приводил к большей усталости и более медленному восстановлению. Наиболее выгодный диапазон для силы оказывался при меньших потерях скорости. Так проще не путать усталость, набранную на тренировке, с качественным стимулом для силы.',
    examples: [
      'Если в приседе последние 2–3 повторения резко медленнее первых, подход может дать больше усталости, чем пользы для силы.',
      'Три качественных тяжёлых подхода часто полезнее для силового цикла, чем пять подходов до явного развала скорости.',
    ],
    source: 'Zhang et al., 2023; Pareja-Blanco et al., 2019; Pareja-Blanco et al., 2020.',
    tags: ['утомление', 'velocity_loss', 'восстановление'],
  },

  // ────── АВТОРЕГУЛЯЦИЯ (APRE) ──────
  {
    id: 'APRE_01',
    title: 'Логика APRE 10/6/3',
    category: 'сила',
    difficulty: 1,
    basis: 'исследования',
    front: 'Чем отличаются APRE 10, APRE 6 и APRE 3 и для чего нужен каждый?',
    back: 'APRE — авторегулируемая прогрессия, где вес меняется по фактическому результату, а не только по календарю. APRE 10 обычно практичнее для объёма и гипертрофии, APRE 6 — компромисс между силой и объёмом. APRE 3 используется для более выраженного силового акцента. Это нужно, чтобы подстраивать нагрузку под текущую форму, не ломая направленность блока.',
    examples: [
      'В межсезонье атлет может использовать APRE 10 или 6, а ближе к силовому блоку перейти к APRE 3.',
      'Если форма сильно плавает от недели к неделе, APRE практичнее жёсткой линейной прибавки.',
    ],
    source: 'Horschig et al., 2014; Mann et al., 2010.',
    tags: ['APRE', 'авторегуляция', 'силовой_цикл'],
  },
  {
    id: 'APRE_02',
    title: 'Почему APRE может работать лучше линейной прогрессии',
    category: 'сила',
    difficulty: 2,
    basis: 'исследования',
    front: 'Есть ли данные, что APRE дает преимущество над обычной линейной схемой?',
    back: 'Да, на тренированных спортсменах 6 недель APRE дали больший прирост жима лёжа 1ПМ и прогнозируемого приседа 1ПМ. Также выше выносливость в повторениях, чем при линейной периодизации с фиксированным ростом интенсивности. Это не означает, что APRE всегда лучше: показан механизм, когда учёт дневных колебаний формы важнее жёсткой прибавки по шаблону.',
    examples: [
      'Если сон и стресс нестабильны, APRE помогает не завышать вес в плохой день и не недогружаться в хороший.',
      'Для спортсмена с частыми колебаниями готовности APRE обычно устойчивее, чем жёсткая прибавка 2,5 кг каждую неделю.',
    ],
    source: 'Mann et al., 2010.',
    tags: ['APRE', 'линейная_периодизация', 'доказательства'],
  },
  {
    id: 'APRE_03',
    title: 'Коррекция веса в APRE 6',
    category: 'техника',
    difficulty: 2,
    basis: 'эвристика',
    front: 'Как практически менять вес в APRE 6 по результату подхода?',
    back: 'Типовая логика APRE 6: меньше целевого окна в оценочном подходе — вес был завышен, заметно больше — занижен. На практике для штанги это часто означает шаг коррекции порядка ±2,5–5 кг, а при крупном недоборе/переборе — до ±5–10 кг. Это нужно, чтобы не тянуть ошибку планирования целую неделю и сразу переводить фактическую форму в рабочий вес.',
    examples: [
      'Планировался рабочий вес 100 кг в APRE 6, но вышло 9 повторений — логично поднять следующий рабочий подход до 102,5–105 кг.',
      'Если при целевом APRE 6 получилось только 3 повторения, вес стоит сразу уменьшить.',
    ],
    source: 'Horschig et al., 2014; Huang et al., 2025 network meta-analysis context.',
    tags: ['APRE6', 'коррекция_веса', 'авторегуляция'],
  },
  {
    id: 'APRE_04',
    title: 'Как периодизировать APRE без постоянной работы в отказ',
    category: 'восстановление',
    difficulty: 3,
    basis: 'смешанная база',
    front: 'Как использовать APRE блоками, чтобы не закапываться в усталость?',
    back: 'Авторегуляция не отменяет фазность: практичная логика — использовать APRE как короткий блок с разгрузкой, а не как бесконечный режим. В практических применениях встречается последовательность вроде 2–3 недель более объёмного варианта, затем разгрузка, затем переход к более силовому варианту. Это нужно потому, что APRE хорошо настраивает нагрузку внутри блока, но при постоянной работе без разгрузок усталость всё равно накапливается.',
    examples: [
      'После 2–3 недель APRE 6 можно вставить разгрузочную неделю на сниженном объёме и интенсивности.',
      'APRE 3 лучше подходит как короткий силовой блок, а не как круглогодичная база для всех упражнений.',
    ],
    source: 'Horschig et al., 2014; Huang et al., 2025.',
    tags: ['APRE', 'разгрузка', 'периодизация'],
  },

  // ────── СКОРОСТЬ ДВИЖЕНИЯ (VL) ──────
  {
    id: 'VL_01',
    title: 'Что такое velocity loss threshold',
    category: 'техника',
    difficulty: 1,
    basis: 'исследования',
    front: 'Что означает порог потери скорости в подходе и зачем он нужен?',
    back: 'Velocity loss threshold — процентное падение скорости внутри подхода относительно самых быстрых повторений. Например, VL20 означает, что подход останавливают, когда скорость падает примерно на 20%. Это нужно для управления усталостью: при одинаковом %1ПМ два подхода могут дать разный стресс. Стресс разный, если в одном подходе падение скорости минимально, а в другом огромное. VL делает стресс предсказуемее, чем работа «до ощущения тяжести» без порога.',
    examples: [
      'Если первое повторение приседа было 0,60 м/с, то при VL20 подход остановят примерно около 0,48 м/с.',
      'Два спортсмена работают с одинаковыми 75% 1ПМ, но один может закончить подход раньше и накопить меньше усталости.',
    ],
    source: 'Pareja-Blanco et al., 2017; Zhang et al., 2023.',
    tags: ['velocity_loss', 'VBT', 'контроль_усталости'],
  },
  {
    id: 'VL_02',
    title: 'Оптимальный VL для силы',
    category: 'сила',
    difficulty: 2,
    basis: 'исследования',
    front: 'Какой диапазон потери скорости чаще всего оказывается оптимальным для роста силы?',
    back: 'По dose-response данным прирост 1ПМ часто максимизируется в диапазоне VL20–30%. Эффективность прироста силы на каждое выполненное повторение выше при ещё меньшем VL. Это не значит, что 20–30% всегда идеальны: слишком высокий VL платит излишней усталостью за каждый процент прироста силы. Это нужно, чтобы строить силовые блоки вокруг качественных повторений.',
    examples: [
      'Для силового приседа часто логичнее держать VL около 10–25%, чем регулярно уходить к 40–50%.',
      'Если задача — поднять 1ПМ, подход с остановкой на умеренной потере скорости обычно выгоднее бесконечного grind.',
    ],
    source: 'Zhang et al., 2023; Pareja-Blanco et al., 2020.',
    tags: ['VL20', 'VL30', 'рост_силы'],
  },
  {
    id: 'VL_03',
    title: 'VL для гипертрофии vs VL для силы',
    category: 'гипертрофия',
    difficulty: 2,
    basis: 'исследования',
    front: 'Почему высокий velocity loss может быть полезнее для гипертрофии, но хуже по соотношению стимул/усталость для силы?',
    back: 'Более высокий VL обычно означает больше повторений в подходе. Плюс больше локальной усталости, больше времени под напряжением и, нередко, больший гипертрофический стимул. Но цена — выше утомление и хуже восстановление: высокий VL уместен в гипертрофийных фазах, а в силовом блоке экономичнее низкий VL. Это нужно для разделения задач: сила требует высокой эффективности сигнала.',
    examples: [
      'В блоке набора мышц можно позволить более высокий VL на части упражнений, если восстановление позволяет.',
      'В пиковом силовом блоке высокий VL чаще мешает, чем помогает, из-за лишней усталости.',
    ],
    source: 'Pareja-Blanco et al., 2020; Chen et al., 2024; Rodiles-Guerrero et al., 2025.',
    tags: ['гипертрофия', 'усталость', 'stimulus_fatigue_ratio'],
  },
  {
    id: 'VL_04',
    title: 'Восстановление после высоких порогов потери скорости',
    category: 'восстановление',
    difficulty: 3,
    basis: 'исследования',
    front: 'Как высокий VL влияет на восстановление между тренировками?',
    back: 'Более высокий velocity loss даёт более выраженное утомление и более медленное восстановление. То же верно для лёгких процентов с большими просадками скорости внутри подхода. В исследованиях более высокий VL ухудшал восстановление прыжка и силовых показателей на 24–48 часов по сравнению с более низким VL. Это нужно учитывать при планировании частоты: чем выше VL, тем меньше свободной частоты остаётся в неделе.',
    examples: [
      'Если атлет тренирует присед 2–3 касания в неделю, регулярные подходы до VL40 могут быстро забить восстановление.',
      'При высокой частоте по базовому упражнению чаще выгоднее держать VL ниже и сохранять качество повторений.',
    ],
    source: 'Pareja-Blanco et al., 2019; Pareja-Blanco et al., 2017.',
    tags: ['восстановление', 'частота', 'velocity_loss'],
  },
]
````

### `packages/shared/src/data/split-blocks.ts`
````
import type {
  Block,
  CustomSplit,
  ExercisePair,
  SplitDayNumber,
} from '../types/index.ts';
import {pairsForDay} from './split-pairs.ts';

/**
 * Фаза 2 плана: сущность «Блок» выполнения дня.
 *
 * Блоки — производная от `customExercisesByDay` + `pairsByDay`: одно упражнение
 * без связки → single, пара из ExercisePair → pair, 3+ подряд → cluster.
 * Хранятся в `CustomSplit.blocksByDay` для миграции и исполнения (таймер).
 */

/** Строит блоки дня из текущего сплита. Идемпотентно. */
export function buildBlocksForDay(split: CustomSplit, dayNumber: SplitDayNumber): Block[] {
  const keys = split.customExercisesByDay?.[dayNumber] ?? [];
  if (keys.length === 0) return [];

  const pairs = pairsForDay(split, dayNumber);
  const pairMap = new Map<string, ExercisePair>();
  for (const pair of pairs) {
    pairMap.set(pair.a, pair);
    pairMap.set(pair.b, pair);
  }

  const blocks: Block[] = [];
  const used = new Set<string>();

  for (const key of keys) {
    if (used.has(key)) continue;
    const pair = pairMap.get(key);
    if (pair) {
      const partner = pair.a === key ? pair.b : pair.a;
      if (!used.has(partner) && keys.includes(partner)) {
        used.add(key);
        used.add(partner);
        blocks.push({
          id: pair.id,
          type: 'pair',
          exerciseKeys: [key, partner],
          restHintSec: pair.restAfterA,
        });
        continue;
      }
    }
    used.add(key);
    blocks.push({
      id: `single:${key}`,
      type: 'single',
      exerciseKeys: [key],
      setMode: 'linear',
    });
  }

  // cluster: 3+ подряд без связок объединяем в один блок
  const clustered: Block[] = [];
  let run: Block[] = [];
  for (const block of blocks) {
    if (block.type === 'single' && run.length > 0 && run[run.length - 1].type === 'single') {
      run.push(block);
    } else {
      if (run.length >= 3) {
        clustered.push({
          id: `cluster:${run.map(b => b.exerciseKeys[0]).join('+')}`,
          type: 'cluster',
          exerciseKeys: run.flatMap(b => b.exerciseKeys),
          setMode: 'linear',
        });
      } else {
        clustered.push(...run);
      }
      run = [block];
    }
  }
  if (run.length >= 3) {
    clustered.push({
      id: `cluster:${run.map(b => b.exerciseKeys[0]).join('+')}`,
      type: 'cluster',
      exerciseKeys: run.flatMap(b => b.exerciseKeys),
      setMode: 'linear',
    });
  } else {
    clustered.push(...run);
  }

  return clustered;
}

/** Миграция сплита к схеме v2: заполняет blocksByDay и schemaVersion. Идемпотентна. */
export function migrateSplitToBlocks(split: CustomSplit): CustomSplit {
  if (split.schemaVersion === 2 && split.blocksByDay) return split;
  const blocksByDay: NonNullable<CustomSplit['blocksByDay']> = {};
  for (const day of split.days) {
    const blocks = buildBlocksForDay(split, day.dayNumber);
    if (blocks.length > 0) blocksByDay[day.dayNumber] = blocks;
  }
  return {
    ...split,
    blocksByDay: Object.keys(blocksByDay).length > 0 ? blocksByDay : split.blocksByDay,
    schemaVersion: 2,
    updatedAt: split.updatedAt,
  };
}

/** Блоки дня с миграцией на лету. */
export function blocksForDay(split: CustomSplit, dayNumber: SplitDayNumber): Block[] {
  if (split.blocksByDay?.[dayNumber]) return split.blocksByDay[dayNumber]!;
  return buildBlocksForDay(split, dayNumber);
}

/** Иммутабельный хелпер: записать setMode/cluster в блок дня. */
export function withBlockSetMode(
  split: CustomSplit,
  dayNumber: SplitDayNumber,
  blockId: string,
  setMode: 'linear' | 'pyramid' | 'cluster',
  cluster?: {miniReps: number; intraRestSec: number},
): CustomSplit {
  const dayBlocks = blocksForDay(split, dayNumber);
  const updated = dayBlocks.map(b =>
    b.id === blockId
      ? {...b, setMode, cluster: setMode === 'cluster' ? cluster : undefined}
      : b,
  );
  return {
    ...split,
    blocksByDay: {...(split.blocksByDay ?? {}), [dayNumber]: updated},
    schemaVersion: 2,
    updatedAt: new Date().toISOString(),
  };
}
````

### `packages/shared/src/data/split-exercises.ts`
````
import type {SplitMuscleId} from '../types/index.ts';

export const SPLIT_DAY_LIMITS = {
  /** 4 основных + до 2 дополнительных (этап S1). */
  MAX_EXERCISES_PER_DAY: 6,
  MAX_LEG_EXERCISES: 2,
} as const;

/** All leg exercises available in the program (user picks 2). Deadlift = glutes/hamstrings. */
export const LEG_EXERCISE_KEYS = [
  'deadlift',
  'gluteBridge',
  'squat',
  'legPress',
  'legCurl',
  'legExt',
  'seatedCalfRaise',
] as const;

export type LegExerciseKey = (typeof LEG_EXERCISE_KEYS)[number];

export const DEFAULT_LEG_EXERCISES: [LegExerciseKey, LegExerciseKey] = ['squat', 'legPress'];

/** Program order when a day needs trimming to 4 exercises. */
export const EXERCISES_BY_MUSCLE: Record<SplitMuscleId, readonly string[]> = {
  chest: ['bench', 'dips', 'dbPress'],
  biceps: ['curl'],
  legs: LEG_EXERCISE_KEYS,
  shoulders: ['ohp', 'lateralRaise'],
  back: ['row', 'pullUp'],
  triceps: ['lyingTricepExt'],
};

export function isLegExerciseKey(key: string): key is LegExerciseKey {
  return (LEG_EXERCISE_KEYS as readonly string[]).includes(key);
}

export function normalizeLegExercises(
  input: readonly string[] | undefined,
): [LegExerciseKey, LegExerciseKey] {
  const picked: LegExerciseKey[] = [];
  for (const key of input ?? DEFAULT_LEG_EXERCISES) {
    if (!isLegExerciseKey(key) || picked.includes(key)) continue;
    picked.push(key);
    if (picked.length === 2) break;
  }
  while (picked.length < 2) {
    const fallback = DEFAULT_LEG_EXERCISES.find(key => !picked.includes(key));
    if (!fallback) break;
    picked.push(fallback);
  }
  const first = picked[0] ?? DEFAULT_LEG_EXERCISES[0];
  const second = picked[1] ?? DEFAULT_LEG_EXERCISES[1] ?? first;
  return [first, second];
}

export function splitUsesLegs(days: {muscles: SplitMuscleId[]}[]): boolean {
  return days.some(day => day.muscles.includes('legs'));
}
````

### `packages/shared/src/data/split-muscles.ts`
````
import type {SplitMuscleId} from '../types/index.ts';

export const SPLIT_MUSCLES: SplitMuscleId[] = [
  'chest',
  'biceps',
  'legs',
  'shoulders',
  'back',
  'triceps',
];

export const SPLIT_MUSCLE_LABELS: Record<SplitMuscleId, string> = {
  chest: 'Грудь',
  biceps: 'Бицепс',
  legs: 'Ноги',
  shoulders: 'Плечи',
  back: 'Спина',
  triceps: 'Трицепс',
};

export type SplitBodyRegion = 'upper' | 'lower';

/** Accent tints for split exercise picker cards (quiet UI, one hue per group). */
export const SPLIT_MUSCLE_COLORS: Record<SplitMuscleId, string> = {
  chest: '#ffb020',
  back: '#5ba4ff',
  shoulders: '#e85a2a',
  biceps: '#4090ee',
  triceps: '#b83a18',
  legs: '#3affb8',
};

export const SPLIT_MUSCLE_REGION: Record<SplitMuscleId, SplitBodyRegion> = {
  chest: 'upper',
  back: 'upper',
  shoulders: 'upper',
  biceps: 'upper',
  triceps: 'upper',
  legs: 'lower',
};

export type SplitBodyRegionFilter = 'all' | SplitBodyRegion;

export const SPLIT_BODY_REGION_LABELS: Record<SplitBodyRegionFilter, string> = {
  all: 'Все',
  upper: 'Верх тела',
  lower: 'Низ тела',
};

export const UPPER_BODY_MUSCLES: SplitMuscleId[] = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
];

export const LOWER_BODY_MUSCLES: SplitMuscleId[] = ['legs'];

export function emptyBaseline(): Record<SplitMuscleId, number> {
  return {
    chest: 0,
    biceps: 0,
    legs: 0,
    shoulders: 0,
    back: 0,
    triceps: 0,
  };
}
````

### `packages/shared/src/data/split-pairs.ts`
````
import type {
  CustomSplit,
  ExercisePair,
  SplitDayNumber,
} from '../types/index.ts';

/**
 * Связки упражнений (этап S3, docs/split-training-pairing-plan-2026-11-11.md).
 *
 * Решение владельца 2026-11-12: связка — рекомендованная группировка двух
 * упражнений дня, а не строгий план отдыха. В выполнении у каждого упражнения
 * свой таймер; `restAfterA/B` — только подсказка-дефолт.
 *
 * Журнал не меняется: подходы пишутся по exerciseKey, e1RM и тренды как раньше.
 */

export const PAIR_LIMITS = {
  MAX_PAIRS_PER_DAY: 3,
  MIN_REST_SEC: 30,
  MAX_REST_SEC: 900,
} as const;

export const DEFAULT_PAIR_REST_SEC = {
  afterA: 180,
  afterB: 150,
} as const;

/** Сколько примерно длится подход второго упражнения — для оценки петли отдыха. */
const WORK_SEC = 40;

function clampRest(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(PAIR_LIMITS.MAX_REST_SEC, Math.max(PAIR_LIMITS.MIN_REST_SEC, Math.round(value)));
}

/** Все связки дня (пустой массив, если их нет). */
export function pairsForDay(split: CustomSplit, dayNumber: SplitDayNumber): ExercisePair[] {
  return split.pairsByDay?.[dayNumber] ?? [];
}

/** Связка, в которой участвует упражнение (одно упражнение — максимум в одной связке). */
export function pairForExercise(
  split: CustomSplit,
  dayNumber: SplitDayNumber,
  exerciseKey: string,
): ExercisePair | undefined {
  return pairsForDay(split, dayNumber).find(
    pair => pair.a === exerciseKey || pair.b === exerciseKey,
  );
}

/** Партнёр упражнения в связке. */
export function pairPartner(
  pair: ExercisePair,
  exerciseKey: string,
): string | undefined {
  if (pair.a === exerciseKey) return pair.b;
  if (pair.b === exerciseKey) return pair.a;
  return undefined;
}

/**
 * Оценка времени между подходами упражнения A: отдых после A + подход B + отдых после B.
 * Нужна для одной тихой строки в конструкторе, не для таймера.
 */
export function pairLoopSeconds(pair: ExercisePair): number {
  const restAfterA = clampRest(pair.restAfterA, DEFAULT_PAIR_REST_SEC.afterA);
  const restAfterB = clampRest(pair.restAfterB, DEFAULT_PAIR_REST_SEC.afterB);
  return restAfterA + WORK_SEC + restAfterB;
}

/** «≈ 6–7 мин» — грубая вилка, без секунд. */
export function pairLoopHint(pair: ExercisePair): string {
  const total = pairLoopSeconds(pair);
  const low = Math.max(1, Math.round((total - 30) / 60));
  const high = Math.max(low, Math.round((total + 30) / 60));
  return low === high ? `≈ ${low} мин` : `≈ ${low}–${high} мин`;
}

/** Валидная связка или null. */
export function normalizeExercisePair(value: unknown): ExercisePair | null {
  if (typeof value !== 'object' || value === null) return null;
  const raw = value as Record<string, unknown>;
  const a = typeof raw.a === 'string' ? raw.a.trim() : '';
  const b = typeof raw.b === 'string' ? raw.b.trim() : '';
  if (!a || !b || a === b) return null;

  const id = typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `${a}__${b}`;
  return {
    id,
    a,
    b,
    restAfterA: clampRest(raw.restAfterA, DEFAULT_PAIR_REST_SEC.afterA),
    restAfterB: clampRest(raw.restAfterB, DEFAULT_PAIR_REST_SEC.afterB),
  };
}

/**
 * Нормализация поля pairsByDay: битые записи отбрасываются, упражнение
 * не может быть в двух связках одного дня, лишние связки сверх лимита — тоже.
 */
export function normalizePairsByDay(input: unknown): CustomSplit['pairsByDay'] {
  if (typeof input !== 'object' || input === null) return undefined;
  const source = input as Record<string, unknown>;
  const result: NonNullable<CustomSplit['pairsByDay']> = {};

  for (const dayNumber of [1, 2, 3, 4] as const) {
    const rawDay = source[String(dayNumber)];
    if (!Array.isArray(rawDay)) continue;

    const pairs: ExercisePair[] = [];
    const used = new Set<string>();
    for (const entry of rawDay) {
      if (pairs.length >= PAIR_LIMITS.MAX_PAIRS_PER_DAY) break;
      const pair = normalizeExercisePair(entry);
      if (!pair) continue;
      if (used.has(pair.a) || used.has(pair.b)) continue;
      used.add(pair.a);
      used.add(pair.b);
      pairs.push(pair);
    }

    if (pairs.length > 0) result[dayNumber] = pairs;
  }

  return Object.keys(result).length > 0 ? result : undefined;
}

function withPairs(
  split: CustomSplit,
  dayNumber: SplitDayNumber,
  pairs: ExercisePair[],
): CustomSplit {
  const pairsByDay = {...split.pairsByDay};
  if (pairs.length > 0) {
    pairsByDay[dayNumber] = pairs;
  } else {
    delete pairsByDay[dayNumber];
  }

  return {
    ...split,
    pairsByDay: Object.keys(pairsByDay).length > 0 ? pairsByDay : undefined,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Связывает два упражнения дня. Если любое из них уже в связке — старая
 * связка снимается: одно упражнение живёт максимум в одной паре.
 */
export function withExercisePair(params: {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  a: string;
  b: string;
  restAfterA?: number;
  restAfterB?: number;
}): CustomSplit {
  const {split, dayNumber, a, b, restAfterA, restAfterB} = params;
  if (!a || !b || a === b) return split;

  const kept = pairsForDay(split, dayNumber).filter(
    pair => pair.a !== a && pair.b !== a && pair.a !== b && pair.b !== b,
  );
  if (kept.length >= PAIR_LIMITS.MAX_PAIRS_PER_DAY) return split;

  const pair: ExercisePair = {
    id: `${a}__${b}`,
    a,
    b,
    restAfterA: clampRest(restAfterA, DEFAULT_PAIR_REST_SEC.afterA),
    restAfterB: clampRest(restAfterB, DEFAULT_PAIR_REST_SEC.afterB),
  };

  return withPairs(split, dayNumber, [...kept, pair]);
}

/** Снимает связку с упражнением (если оно в ней участвовало). */
export function withoutExercisePair(params: {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  exerciseKey: string;
}): CustomSplit {
  const {split, dayNumber, exerciseKey} = params;
  const current = pairsForDay(split, dayNumber);
  const next = current.filter(
    pair => pair.a !== exerciseKey && pair.b !== exerciseKey,
  );
  if (next.length === current.length) return split;
  return withPairs(split, dayNumber, next);
}

/** Есть ли в сплите хоть одна связка. */
export function hasExercisePairs(split: CustomSplit): boolean {
  return Object.values(split.pairsByDay ?? {}).some(day => (day ?? []).length > 0);
}
````

### `packages/shared/src/data/split-presets.ts`
````
import {CATALOG_EXERCISES} from './exercises.ts';
import type {
  CustomSplit,
  SplitDayConfig,
  SplitDayNumber,
  SplitMuscleId,
} from '../types/index.ts';

/**
 * Пресеты сплита (этап S1, docs/split-training-pairing-plan-2026-11-11.md).
 *
 * «Стандартный» — read-only: его нельзя менять, из него делают копию
 * («Сделать своим»). Второй пресет — пример владельца: 2 дня в неделю,
 * 4 основных упражнения + 2 дополнительных.
 */

export interface SplitPresetDay {
  dayNumber: SplitDayNumber;
  name: string;
  /** Основные упражнения дня. */
  main: string[];
  /** Дополнительные упражнения (до двух). */
  extra?: string[];
}

export interface SplitPreset {
  id: string;
  name: string;
  summary: string;
  /** Стандартный пресет выбирается по стандарту и не редактируется напрямую. */
  readOnly: boolean;
  days: SplitPresetDay[];
}

export const STANDARD_SPLIT_PRESET_ID = 'standard';
export const SHORT_SPLIT_PRESET_ID = 'short-4plus2';
export const PROGRAM_SPLIT_PRESET_ID = 'program-standard';

export const SPLIT_PRESETS: readonly SplitPreset[] = [
  {
    id: STANDARD_SPLIT_PRESET_ID,
    name: 'Стандартный',
    summary: '12 упражнений на 2 дня: грудь и трицепс против спины и ног.',
    readOnly: true,
    days: [
      {
        dayNumber: 1,
        name: 'Грудь · плечи · трицепс',
        main: ['bench', 'dbPress', 'dips', 'ohp'],
        extra: ['lateralRaise', 'lyingTricepExt'],
      },
      {
        dayNumber: 2,
        name: 'Спина · ноги · бицепс',
        main: ['row', 'pullUp', 'squat', 'deadlift'],
        extra: ['legPress', 'curl'],
      },
    ],
  },
  {
    id: SHORT_SPLIT_PRESET_ID,
    name: 'Короткий 4+2',
    summary: '2 дня в неделю: 4 основных и 2 дополнительных в каждом дне.',
    readOnly: false,
    days: [
      {
        dayNumber: 1,
        name: 'Тяжёлая верхушка · ноги',
        main: ['deadlift', 'dips', 'bench', 'row'],
        extra: ['seatedCalfRaise', 'lateralRaise'],
      },
      {
        dayNumber: 2,
        name: 'Ноги · спина · бицепс',
        main: ['squat', 'legPress', 'pullUp', 'curl'],
        extra: ['legCurl', 'dbPress'],
      },
    ],
  },
  {
    id: PROGRAM_SPLIT_PRESET_ID,
    name: 'Стандартный расчёт',
    summary: 'Набор упражнений из стандартной программы: 3 дня.',
    readOnly: true,
    days: [
      {
        dayNumber: 1,
        name: 'Толчок + Ноги',
        main: ['bench', 'legPress', 'legExt', 'curl', 'lateralRaise'],
      },
      {
        dayNumber: 2,
        name: 'Ноги + Тяга',
        main: ['squat', 'dbPress', 'pullUp', 'legExt'],
      },
      {
        dayNumber: 3,
        name: 'Плечи + Ноги',
        main: ['ohp', 'row', 'gluteBridge', 'legCurl'],
      },
    ],
  },
];

export function getSplitPreset(id: string): SplitPreset | undefined {
  return SPLIT_PRESETS.find(preset => preset.id === id);
}

/** Упражнения дня в порядке: основные, затем дополнительные. */
export function presetExerciseKeys(day: SplitPresetDay): string[] {
  return [...day.main, ...(day.extra ?? [])].filter(key => Boolean(CATALOG_EXERCISES[key]));
}

/** Мышечные группы дня по каталогу (для SplitDayConfig). */
function musclesForDay(day: SplitPresetDay): SplitMuscleId[] {
  const muscles: SplitMuscleId[] = [];
  for (const key of presetExerciseKeys(day)) {
    const muscle = CATALOG_EXERCISES[key]?.primaryMuscle;
    if (muscle && !muscles.includes(muscle)) muscles.push(muscle);
  }
  return muscles;
}

export interface CreateSplitFromPresetOptions {
  id?: string;
  name?: string;
  now?: string;
}

/** Готовый сплит из пресета. Стандартный пресет клонируется этой же функцией. */
export function createSplitFromPreset(
  preset: SplitPreset,
  options: CreateSplitFromPresetOptions = {},
): CustomSplit {
  const now = options.now ?? new Date().toISOString();
  const days: SplitDayConfig[] = preset.days.map(day => ({
    dayNumber: day.dayNumber,
    muscles: musclesForDay(day),
    label: day.name,
  }));

  const customExercisesByDay: Partial<Record<SplitDayNumber, string[]>> = {};
  for (const day of preset.days) {
    const keys = presetExerciseKeys(day);
    if (keys.length > 0) customExercisesByDay[day.dayNumber] = keys;
  }

  return {
    id: options.id ?? crypto.randomUUID(),
    name: options.name ?? preset.name,
    daysPerWeek: preset.days.length as CustomSplit['daysPerWeek'],
    days,
    varyIntensity: true,
    weightMode: 'progression',
    createdAt: now,
    updatedAt: now,
    customExercisesByDay,
    sourcePresetId: preset.id,
  };
}
````

### `packages/shared/src/data/split-schemes.ts`
````
import {CATALOG_EXERCISES} from './exercises.ts';
import type {CustomSplit, SplitDayNumber, WeekScheme} from '../types/index.ts';

/**
 * Схемы подходов на уровне дня (этап S1, docs/split-training-pairing-plan-2026-11-11.md).
 *
 * Схема программы живёт в `ExerciseConfig.weekSchemes` и общая для всех дней.
 * Здесь — точечное перекрытие: «в этом дне у этого упражнения 5×4 вместо 4×4».
 * Пустое поле = поведение как сейчас, старые сплиты мигрируют без изменений.
 */

export const DAY_SCHEME_LIMITS = {
  MIN_SETS: 1,
  MAX_SETS: 12,
  MIN_REPS: 1,
  MAX_REPS: 30,
} as const;

/** Валидная схема подходов или null. */
export function normalizeDayScheme(value: unknown): WeekScheme | null {
  if (typeof value !== 'object' || value === null) return null;
  const raw = value as {sets?: unknown; reps?: unknown};
  const sets = raw.sets;
  const reps = raw.reps;
  if (typeof sets !== 'number' || !Number.isInteger(sets)) return null;
  if (typeof reps !== 'number' || !Number.isInteger(reps)) return null;
  if (sets < DAY_SCHEME_LIMITS.MIN_SETS || sets > DAY_SCHEME_LIMITS.MAX_SETS) return null;
  if (reps < DAY_SCHEME_LIMITS.MIN_REPS || reps > DAY_SCHEME_LIMITS.MAX_REPS) return null;
  return {sets, reps};
}

/** Перекрытия схем для дня (пустой объект, если их нет). */
export function daySchemeOverridesFor(
  split: CustomSplit,
  dayNumber: SplitDayNumber,
): Record<string, WeekScheme> {
  return split.schemeOverridesByDay?.[dayNumber] ?? {};
}

/**
 * Схема упражнения в дне: перекрытие дня важнее схемы программы.
 * weekIndex нужен только для fallback на weekSchemes.
 */
export function resolveDayScheme(params: {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  exerciseKey: string;
  weekIndex: number;
}): WeekScheme | undefined {
  const {split, dayNumber, exerciseKey, weekIndex} = params;
  const override = daySchemeOverridesFor(split, dayNumber)[exerciseKey];
  if (override) return override;
  return CATALOG_EXERCISES[exerciseKey]?.weekSchemes[weekIndex];
}

/** Иммутабельно ставит схему упражнения в дне. */
export function withDayScheme(params: {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  exerciseKey: string;
  scheme: WeekScheme;
}): CustomSplit {
  const {split, dayNumber, exerciseKey, scheme} = params;
  const normalized = normalizeDayScheme(scheme);
  if (!normalized) return split;

  const dayOverrides = {...daySchemeOverridesFor(split, dayNumber)};
  dayOverrides[exerciseKey] = normalized;

  return {
    ...split,
    schemeOverridesByDay: {
      ...split.schemeOverridesByDay,
      [dayNumber]: dayOverrides,
    },
    updatedAt: new Date().toISOString(),
  };
}

/** Иммутабельно снимает перекрытие (схема снова из программы). */
export function withoutDayScheme(params: {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  exerciseKey: string;
}): CustomSplit {
  const {split, dayNumber, exerciseKey} = params;
  const dayOverrides = {...daySchemeOverridesFor(split, dayNumber)};
  if (!(exerciseKey in dayOverrides)) return split;
  delete dayOverrides[exerciseKey];

  const schemeOverridesByDay = {...split.schemeOverridesByDay};
  if (Object.keys(dayOverrides).length > 0) {
    schemeOverridesByDay[dayNumber] = dayOverrides;
  } else {
    delete schemeOverridesByDay[dayNumber];
  }

  return {
    ...split,
    schemeOverridesByDay:
      Object.keys(schemeOverridesByDay).length > 0 ? schemeOverridesByDay : undefined,
    updatedAt: new Date().toISOString(),
  };
}

/** Есть ли в сплите хоть одно перекрытие схемы. */
export function hasDaySchemeOverrides(split: CustomSplit): boolean {
  return Object.values(split.schemeOverridesByDay ?? {}).some(
    day => Object.keys(day ?? {}).length > 0,
  );
}

/**
 * Нормализация для сохранения (сервер и клиент читают по-разному,
 * но структура поля одинаковая): битые записи отбрасываются.
 */
export function normalizeDaySchemeOverrides(input: unknown): CustomSplit['schemeOverridesByDay'] {
  if (typeof input !== 'object' || input === null) return undefined;
  const source = input as Record<string, unknown>;
  const result: NonNullable<CustomSplit['schemeOverridesByDay']> = {};

  for (const dayNumber of [1, 2, 3, 4] as const) {
    const raw = source[String(dayNumber)];
    if (typeof raw !== 'object' || raw === null) continue;
    const daySchemes: Record<string, WeekScheme> = {};
    for (const [exerciseKey, value] of Object.entries(raw as Record<string, unknown>)) {
      if (!exerciseKey.trim()) continue;
      const scheme = normalizeDayScheme(value);
      if (!scheme) continue;
      daySchemes[exerciseKey.trim()] = scheme;
    }
    if (Object.keys(daySchemes).length > 0) result[dayNumber] = daySchemes;
  }

  return Object.keys(result).length > 0 ? result : undefined;
}
````

### `packages/shared/src/data/strength-formula.ts`
````
import {z} from 'zod';

export const FormulaPartOrderSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

export const StrengthFormulaPartSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  hint: z.string().min(1),
  tone: z.enum(['positive', 'negative']),
  visualOrder: FormulaPartOrderSchema,
});

export const StrengthFormulaOverviewSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  thesis: z.string().min(1),
  formulaParts: z.array(StrengthFormulaPartSchema).length(5),
  parameters: z.array(z.string().min(1)).min(1),
  rounding: z.string().min(1),
  logic: z.string().min(1),
});

export const PriorityLevelSchema = z.enum([
  'foundation',
  'optimization',
  'tuning',
  'advanced',
  'remove',
]);

export type PriorityLevel = z.infer<typeof PriorityLevelSchema>;

export const PRIORITY_ORDER: Record<PriorityLevel, number> = {
  foundation: 0,
  optimization: 1,
  tuning: 2,
  advanced: 3,
  remove: 4,
} as const;

export const StrengthFactorTierSchema = z.object({
  rank: z.enum(['S-TIER', 'A-TIER', 'B-TIER', 'C-TIER', 'F-TIER']),
  zone: z.string().min(1),
  level: PriorityLevelSchema,
  plainLabel: z.string().min(1),
  detail: z.string().min(1),
  action: z.string().min(1),
  keyParameters: z.array(z.string().min(1)).min(1),
  trigger: z.string().min(1),
  color: z.string().min(1),
  textColor: z.string().min(1).optional(),
});

export const StrengthWavePhaseSchema = z.object({
  id: z.string().min(1),
  phase: z.string().min(1),
  weeks: z.string().min(1),
  goal: z.string().min(1),
  intensity: z.string().min(1),
  scheme: z.string().min(1),
  volume: z.string().min(1),
  focus: z.string().min(1),
  stopRule: z.string().min(1),
  color: z.string().min(1),
});

export const StrengthWarmupStepSchema = z.object({
  stage: z.string().min(1),
  weight: z.string().min(1),
  reps: z.string().min(1),
  rest: z.string().min(1),
  goal: z.string().min(1),
  color: z.string().min(1),
  isWorkSet: z.boolean().optional(),
});

export const StrengthScienceCardSchema = z.object({
  id: z.string().min(1),
  group: z.string().min(1),
  category: z.enum(['Сила', 'Техника', 'Восстановление']),
  difficulty: z.number().int().min(1).max(3),
  question: z.string().min(1),
  answer: z.string().min(1),
  application: z.string().min(1),
  source: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  color: z.string().min(1),
});

export const StrengthProtocolStepSchema = z.object({
  step: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  bullets: z.array(z.string().min(1)).optional(),
  color: z.string().min(1),
});

export const StrengthAutoregChecklistSchema = z.object({
  before: z.array(z.string().min(1)).min(1),
  during: z.array(z.string().min(1)).min(1),
  after: z.array(z.string().min(1)).min(1),
});

export const StrengthFormulaDataSchema = z.object({
  overview: StrengthFormulaOverviewSchema,
  factorTiers: z.array(StrengthFactorTierSchema).min(1),
  wavePhases: z.array(StrengthWavePhaseSchema).min(1),
  bicepsNote: z.string().min(1),
  warmupStack: z.array(StrengthWarmupStepSchema).min(1),
  scienceCards: z.array(StrengthScienceCardSchema).min(1),
  protocolSteps: z.array(StrengthProtocolStepSchema).min(1),
  autoregChecklist: StrengthAutoregChecklistSchema,
});

export type FormulaPartVisualOrder = z.infer<typeof FormulaPartOrderSchema>;
export type StrengthFormulaPart = z.infer<typeof StrengthFormulaPartSchema>;
export type StrengthFormulaOverview = z.infer<typeof StrengthFormulaOverviewSchema>;
export type StrengthFactorTier = z.infer<typeof StrengthFactorTierSchema>;
export type StrengthWavePhase = z.infer<typeof StrengthWavePhaseSchema>;
export type StrengthWarmupStep = z.infer<typeof StrengthWarmupStepSchema>;
export type StrengthScienceCard = z.infer<typeof StrengthScienceCardSchema>;
export type StrengthProtocolStep = z.infer<typeof StrengthProtocolStepSchema>;
export type StrengthAutoregChecklist = z.infer<typeof StrengthAutoregChecklistSchema>;
export type StrengthFormulaData = z.infer<typeof StrengthFormulaDataSchema>;

const strengthFormulaDataInput = {
  overview: {
    title: 'Формула силы',
    subtitle:
      'Практичная карта: что двигать в первую очередь, как строить 8 недель и где не накопить лишнюю усталость.',
    thesis:
      'Сила растёт, когда тяжёлая специфичная практика воспроизводится чаще, чем накапливается лишняя усталость.',
    formulaParts: [
      {
        id: 'specificity',
        label: 'Специфичность',
        hint: 'Тренируй тот паттерн, амплитуду и скорость, в которых хочешь стать сильнее.',
        tone: 'positive',
        visualOrder: 1,
      },
      {
        id: 'heavy-exposures',
        label: 'Тяжёлые экспозиции',
        hint: 'Нужны регулярные касания зоны 80–90% 1ПМ без постоянного отказа.',
        tone: 'positive',
        visualOrder: 2,
      },
      {
        id: 'recovery',
        label: 'Восстановление',
        hint: 'Сон, питание и длинный отдых между подходами сохраняют качество усилия.',
        tone: 'positive',
        visualOrder: 3,
      },
      {
        id: 'quality',
        label: 'Качество повторений',
        hint: 'Техника, полный ROM и внешняя задача важнее случайного добивания объёма.',
        tone: 'positive',
        visualOrder: 4,
      },
      {
        id: 'excess-fatigue',
        label: 'Лишняя усталость',
        hint: 'Отказ в каждом подходе, короткий отдых и лишние спецметоды крадут пик силы.',
        tone: 'negative',
        visualOrder: 5,
      },
    ],
    parameters: ['Пример: присед 120 кг', 'жим 120 кг', 'бицепс 60 кг'],
    rounding: 'CEILING(вес / 2,5) × 2,5',
    logic: 'Накопление → интенсификация → откат → пик',
  },
  factorTiers: [
    {
      rank: 'S-TIER',
      zone: 'Фундамент',
      level: 'foundation',
      plainLabel: 'Тренируй то, что хочешь улучшить',
      detail:
        'Сила специфична: перенос выше, когда совпадают упражнение, амплитуда, скорость и тип усилия.',
      action: 'Выбери 1–2 ключевых упражнения на цикл и тренируй их по 2–3 касания в неделю.',
      keyParameters: [
        '>85% 1ПМ',
        '2–3 экспозиции в неделю',
        'специфичность',
        'отдых 5+ минут',
        'сон 7–9 часов',
        'профицит калорий',
      ],
      trigger: 'Если этого нет, всё остальное даёт мало отдачи.',
      color: '#ffb020',
      textColor: '#000',
    },
    {
      rank: 'A-TIER',
      zone: 'Оптимум',
      level: 'optimization',
      plainLabel: 'Держи тяжёлую работу качественной',
      detail: 'Сила лучше растёт от регулярных тяжёлых подходов с запасом, чем от хаотичного отказа.',
      action: 'Работай чаще в RPE 8–9, оставляя 1–2 повторения в запасе на большинстве подходов.',
      keyParameters: [
        '3–6 подходов',
        'RPE 8–9 / RIR 1–2',
        'периодизация',
        'делоад',
        'авторегуляция',
        'взрывные подходы 40–60%',
      ],
      trigger: 'Подключай, когда база стабильна и восстановление под контролем.',
      color: '#ffc94d',
      textColor: '#000',
    },
    {
      rank: 'B-TIER',
      zone: 'Тюнинг',
      level: 'tuning',
      plainLabel: 'Шлифуй слабые звенья после базы',
      detail:
        'Подсобка, паузы и объёмная база полезны, когда они решают конкретную проблему упражнения.',
      action: 'Добавляй 1–2 вспомогательных упражнения, а не отдельную программу поверх основной.',
      keyParameters: ['подсобка', 'паузы', 'объёмная база 65–80%', 'изоляция 12–20 повторений'],
      trigger: 'Шлифуй слабые звенья, но не перегружай ЦНС вспомогательной работой.',
      color: '#5ba4ff',
      textColor: '#000',
    },
    {
      rank: 'C-TIER',
      zone: 'Спецметоды',
      level: 'advanced',
      plainLabel: 'Используй спецметоды только под задачу',
      detail:
        'Негативы, цепи, резина и изометрия помогают опытным атлетам, но быстро дорожают усталостью.',
      action:
        'Вводи один спецметод на блок и убирай его, если техника или восстановление проседают.',
      keyParameters: ['негативы', 'цепи и резина', 'изометрия'],
      trigger: 'Точечный инструмент для опытных, а не замена базе.',
      color: '#3affb8',
      textColor: '#000',
    },
    {
      rank: 'F-TIER',
      zone: 'Мусор',
      level: 'remove',
      plainLabel: 'Убери то, что крадёт силу',
      detail:
        'Пампинг ради пампинга, короткий отдых и отказ в каждом подходе повышают усталость быстрее, чем силу.',
      action: 'Если элемент не улучшает главный подъём или восстановление, вычеркни его из блока.',
      keyParameters: [
        'внутренний фокус',
        'отказ в каждом подходе',
        'отдых <2 минут',
        'пампинг вместо задачи',
        'нестабильная опора',
        'дефицит калорий',
      ],
      trigger: 'Крадут силу, мешают технике и повышают риск травмы.',
      color: '#ff4d4d',
      textColor: '#fff',
    },
  ],
  wavePhases: [
    {
      id: 'accumulation',
      phase: 'Накопление',
      weeks: '1–2',
      goal: 'Гипертрофия и техника',
      intensity: '70–74% 1ПМ',
      scheme: '4×8 → 4×7',
      volume: '32 → 28 повторений',
      focus: 'RIR 2, полный ROM, контроль эксцентрики.',
      stopRule: 'Останови подход, если техника начинает ломаться раньше последнего повторения.',
      color: '#ffc94d',
    },
    {
      id: 'transition',
      phase: 'Переход',
      weeks: '3–4',
      goal: 'Адаптация и сила',
      intensity: '79–83% 1ПМ',
      scheme: '4×6 → 4×5',
      volume: '24 → 20 повторений',
      focus: 'Внешний фокус, отдых 4–5 минут, RIR 1–2.',
      stopRule: 'Если RPE уже на втором подходе ≥ 9,5, снизь вес на 2,5–5 кг.',
      color: '#ffb020',
    },
    {
      id: 'deload',
      phase: 'Делоад',
      weeks: '5',
      goal: 'Суперкомпенсация',
      intensity: 'около 77% 1ПМ',
      scheme: '4×6',
      volume: '24 повторения',
      focus: 'Снижение RPE до 7, восстановление суставов и техники.',
      stopRule: 'Не превращай делоад в тест: скорость и техника важнее веса.',
      color: '#5ba4ff',
    },
    {
      id: 'peak',
      phase: 'Пик',
      weeks: '6–8',
      goal: 'Максимальная сила',
      intensity: '81–92% 1ПМ',
      scheme: '4×5 → 4×3',
      volume: '20 → 12 повторений',
      focus: 'Скоростное намерение, RIR 0–1, кластеры при усталости.',
      stopRule: 'При падении скорости более чем на четверть сократи один рабочий подход.',
      color: '#3affb8',
    },
  ],
  bicepsNote:
    'Для бицепса стандартные 3 подхода расширены до 4–5, что даёт прирост объёма примерно на 33–40%. Суммируй этот стресс с тяговыми упражнениями дня. Если локти начинают гореть, сразу убирай один подход.',
  warmupStack: [
    {
      stage: 'Разминка 1',
      weight: '20 кг',
      reps: '12',
      rest: '1–2 мин',
      goal: 'Активация, пульс и мобильность.',
      color: '#5ba4ff',
    },
    {
      stage: 'Разминка 2',
      weight: '35–45 кг',
      reps: '6',
      rest: '2–3 мин',
      goal: 'Прогрев суставов и мягкий старт ЦНС.',
      color: '#5ba4ff',
    },
    {
      stage: 'Разминка 3',
      weight: '55–60 кг',
      reps: '5',
      rest: '2–3 мин',
      goal: 'Нейроактивация и отработка рабочего паттерна.',
      color: '#ffc94d',
    },
    {
      stage: 'Разминка 4',
      weight: '70–72,5 кг',
      reps: '4',
      rest: '3–4 мин',
      goal: 'Подгонка под рабочий тонус.',
      color: '#ffc94d',
    },
    {
      stage: 'Рабочие подходы ×4',
      weight: '85 кг',
      reps: '8',
      rest: '4–5 мин',
      goal: 'Полная отдача и внешний фокус.',
      color: '#ffb020',
      isWorkSet: true,
    },
  ],
  scienceCards: [
    {
      id: 'strength_formula_specificity',
      group: 'Специфичность и перенос',
      category: 'Сила',
      difficulty: 1,
      question: 'Почему специфичность стоит выше остальных факторов?',
      answer:
        'Рост силы переносится туда, где совпадают паттерн, амплитуда, скорость и тип сокращения. Сила — это навык координации, а не только объём мышц.',
      application:
        'Если цель — жим 1ПМ, 2–3 касания штанги в неделю полезнее, чем набор случайной изоляции.',
      source: 'Saeterbakken et al., 2025',
      tags: ['специфичность', '1ПМ'],
      color: '#ffb020',
    },
    {
      id: 'strength_formula_load_zone',
      group: 'Специфичность и перенос',
      category: 'Сила',
      difficulty: 1,
      question: 'Какая зона интенсивности лучше для 1ПМ?',
      answer:
        'Лучше всего работают нагрузки выше 80% 1ПМ в диапазоне 1–6 повторений. Тяжёлые веса учат рекрутировать высокопороговые моторные единицы и работать в соревновательной механике.',
      application: 'Хороший ориентир — присед 4×3 на 82–85% 1ПМ с запасом 1–3 повторения.',
      source: 'Lopez et al., 2021',
      tags: ['интенсивность', 'тяжёлые веса'],
      color: '#ffb020',
    },
    {
      id: 'strength_formula_neural_component',
      group: 'Специфичность и перенос',
      category: 'Техника',
      difficulty: 2,
      question: 'Как сила растёт быстрее объёма мышц?',
      answer:
        'За счёт нейромышечной адаптации: рекрутирования, синхронизации и снижения антагонистического торможения. Сила может заметно расти даже при почти неизменном весе тела.',
      application:
        'После 6–8 недель силового блока рост 1ПМ без визуального набора мышц — нормальный сценарий.',
      source: 'Rong et al., 2025',
      tags: ['нейроадаптация', 'координация'],
      color: '#ffc94d',
    },
    {
      id: 'strength_formula_sets',
      group: 'Объём и частота',
      category: 'Сила',
      difficulty: 1,
      question: '1 подход или несколько для роста силы?',
      answer:
        'Несколько качественных подходов выигрывают у одиночного. Сила лучше растёт от регулярных тяжёлых экспозиций, а не от одного пикового усилия.',
      application: 'Вместо 1×5 используй top set и 2–3 back-off подхода в той же задаче.',
      source: 'Krieger, 2009',
      tags: ['подходы', 'объём'],
      color: '#ffb020',
    },
    {
      id: 'strength_formula_frequency',
      group: 'Объём и частота',
      category: 'Сила',
      difficulty: 2,
      question: 'Частота: 3 сессии в неделю лучше 1–2 при равном объёме?',
      answer:
        'Магии в самой частоте нет. Её плюс — разнести объём на менее утомляющие сессии и сохранить качество повторений и техники.',
      application:
        '6 тяжёлых подходов жима часто лучше разбить на 3 сессии по 2 подхода, чем сделать всё за один день.',
      source: 'Grgic et al., 2018',
      tags: ['частота', 'восстановление'],
      color: '#ffc94d',
    },
    {
      id: 'strength_formula_rest',
      group: 'Объём и частота',
      category: 'Восстановление',
      difficulty: 1,
      question: 'Почему отдых 3–5 минут лучше для силы?',
      answer:
        'Длинный отдых сохраняет повторения, тоннаж и качество усилия. Короткие паузы поднимают метаболическую усталость и мешают снова выдавать высокий уровень силы.',
      application: 'После приседа 3×3 на 85% держи около 4 минут отдыха вместо 90 секунд.',
      source: 'de Salles et al., 2009',
      tags: ['отдых', 'паузы между подходами'],
      color: '#ffb020',
    },
    {
      id: 'strength_formula_rom',
      group: 'Техника и управление усталостью',
      category: 'Техника',
      difficulty: 2,
      question: 'Когда полная амплитуда лучше частичной?',
      answer:
        'Полная амплитуда обычно даёт лучший общий рост силы и мышц. Частичная амплитуда полезна только для конкретного угла или слабой точки.',
      application:
        'База — полный присед. Присед с ограничителями или частичная амплитуда — только как вспомогательный инструмент.',
      source: 'Pallarés et al., 2021',
      tags: ['амплитуда', 'слабые точки'],
      color: '#5ba4ff',
    },
    {
      id: 'strength_formula_failure',
      group: 'Техника и управление усталостью',
      category: 'Восстановление',
      difficulty: 2,
      question: 'Нужно ли работать до отказа для силы?',
      answer:
        'Нет — при равном объёме отказ не даёт преимущества по силе, но создаёт больше усталости и удлиняет восстановление.',
      application: 'Держи рабочие подходы около RIR 1–3 вместо постоянного RPE 10.',
      source: 'Grgic et al., 2022',
      tags: ['отказ', 'RIR'],
      color: '#ff4d4d',
    },
    {
      id: 'strength_formula_intent_velocity',
      group: 'Техника и управление усталостью',
      category: 'Техника',
      difficulty: 2,
      question: 'Нужно ли ускорять штангу на тяжёлых весах?',
      answer:
        'Да. Намерение максимально ускорить концентрику поддерживает высокое нервно-мышечное усилие, даже если фактическая скорость штанги низкая.',
      application:
        'В жиме 6×2 на 75% опускай контролируемо, а вверх работай с намерением взорваться.',
      source: 'Davies et al., 2017',
      tags: ['скорость', 'намерение'],
      color: '#5ba4ff',
    },
    {
      id: 'strength_formula_periodization',
      group: 'Периодизация и VBT',
      category: 'Сила',
      difficulty: 2,
      question: 'Что реально даёт периодизация?',
      answer:
        'Она помогает организовать колебания интенсивности и усталости. При равном объёме разница между линейной и волновой моделями обычно невелика.',
      application:
        'Практичный блок: 3 недели накопления, 3 интенсификации, 1 подводка и 1 разгрузка.',
      source: 'Moesgaard et al., 2022',
      tags: ['периодизация', 'блоки'],
      color: '#3affb8',
    },
    {
      id: 'strength_formula_vbt_settings',
      group: 'Периодизация и VBT',
      category: 'Техника',
      difficulty: 3,
      question: 'Какие настройки VBT практичны для силы?',
      answer:
        'Часто лучше всего работают 70–80% 1ПМ, 3–5 подходов, 2–4 минуты отдыха и порог потери скорости 15–30%. Это позволяет дозировать усталость без лишнего накопления.',
      application: 'В приседе можно вести 5×3 на 75–80% и обрывать подход при 20% velocity loss.',
      source: 'Zhang et al., 2023',
      tags: ['VBT', 'velocity loss'],
      color: '#3affb8',
    },
    {
      id: 'strength_formula_vbt_vs_percent',
      group: 'Периодизация и VBT',
      category: 'Техника',
      difficulty: 3,
      question: 'Когда VBT лучше, чем процент от 1ПМ?',
      answer:
        'Когда готовность сильно гуляет из-за стресса, недосыпа или сезона. Скорость даёт обратную связь по текущему состоянию, а не по старому тесту.',
      application:
        'Если по плану стоит 80%, но скорость выглядит как 85%, VBT подскажет опустить вес в нужную зону.',
      source: 'Zhang et al., 2022',
      tags: ['VBT', 'авторегуляция'],
      color: '#3affb8',
    },
    {
      id: 'strength_formula_variable_resistance',
      group: 'Периодизация и VBT',
      category: 'Сила',
      difficulty: 3,
      question: 'Когда нужны цепи и резина?',
      answer:
        'Они могут помочь тренированным атлетам за счёт сверхнагрузки в зоне механического преимущества, но не заменяют базовую тяжёлую работу.',
      application:
        'Жим с цепями уместен в блоке на локаут, если старт стабильный, а скорость теряется в верхней части амплитуды.',
      source: 'Dos Santos et al., 2022',
      tags: ['цепи', 'переменное сопротивление'],
      color: '#3affb8',
    },
  ],
  protocolSteps: [
    {
      step: '01',
      title: 'Тест 1ПМ',
      description:
        'Проведи тест за 5–7 дней до старта. Если не хочешь тестировать максимум, оцени 1ПМ по формуле вес × (1 + повторения / 30) из отказного подхода на 3–5 повторений.',
      color: '#ffb020',
    },
    {
      step: '02',
      title: 'Жёсткие правила',
      bullets: [
        'Отдых 4–5 минут между рабочими подходами.',
        'Сон не меньше 7 часов и калорийный профицит +200–300 ккал.',
        'Отказ оставляй только на последние подходы изоляции, ориентир RIR 0–1.',
      ],
      color: '#ffc94d',
    },
    {
      step: '03',
      title: 'Авторегуляция',
      bullets: [
        'Если уже на втором подходе RPE ≥ 9,5, снижай вес на 2,5–5 кг до конца блока.',
        'Если скорость штанги падает более чем на 25% от первого подхода, сокращай работу на один подход.',
      ],
      color: '#5ba4ff',
    },
    {
      step: '04',
      title: 'Трекинг',
      description:
        'Записывай фактический вес, повторения и RPE после каждой тренировки. Волновая прогрессия работает только при честном журнале.',
      color: '#3affb8',
    },
  ],
  autoregChecklist: {
    before: [
      'Оцени сон, стресс, боль и общую готовность.',
      'Если усталость высокая, снизь целевой тоннаж на 10–20%.',
      'Проверь, что первый тяжёлый подход не выглядит как максимум.',
    ],
    during: [
      'RPE выше плана на 1+? Остановись на одно повторение раньше.',
      'Техника ломается? Сбрось вес или заверши упражнение.',
      'Сохраняй отдых 4–5 минут между тяжёлыми рабочими подходами.',
    ],
    after: [
      'Запиши фактический вес, повторения, RPE и короткий комментарий.',
      'Если восстановление затянулось, добавь день отдыха перед следующей сессией.',
      'Если боль держится две тренировки подряд, убери один подход или спецметод.',
    ],
  },
} satisfies z.input<typeof StrengthFormulaDataSchema>;

const strengthFormulaFallback: StrengthFormulaData = {
  overview: {
    title: 'Формула силы',
    subtitle: 'Данные секции временно недоступны.',
    thesis: 'Данные секции временно недоступны.',
    formulaParts: [
      {id: 'fallback-1', label: 'Недоступно', hint: 'Недоступно', tone: 'positive', visualOrder: 1},
      {id: 'fallback-2', label: 'Недоступно', hint: 'Недоступно', tone: 'positive', visualOrder: 2},
      {id: 'fallback-3', label: 'Недоступно', hint: 'Недоступно', tone: 'positive', visualOrder: 3},
      {id: 'fallback-4', label: 'Недоступно', hint: 'Недоступно', tone: 'positive', visualOrder: 4},
      {id: 'fallback-5', label: 'Недоступно', hint: 'Недоступно', tone: 'negative', visualOrder: 5},
    ],
    parameters: [],
    rounding: 'Недоступно',
    logic: 'Недоступно',
  },
  factorTiers: [],
  wavePhases: [],
  bicepsNote: 'Данные секции временно недоступны.',
  warmupStack: [],
  scienceCards: [],
  protocolSteps: [],
  autoregChecklist: {
    before: ['Данные секции временно недоступны.'],
    during: ['Данные секции временно недоступны.'],
    after: ['Данные секции временно недоступны.'],
  },
};

const parsedStrengthFormulaData = StrengthFormulaDataSchema.safeParse(strengthFormulaDataInput);

const runtimeProcess =
  typeof globalThis === 'object' && 'process' in globalThis
    ? (globalThis as {process?: {env?: {NODE_ENV?: string}}}).process
    : undefined;

if (!parsedStrengthFormulaData.success && runtimeProcess?.env?.NODE_ENV !== 'production') {
  console.warn(
    '[strength-formula] Zod validation failed, using fallback data.',
    parsedStrengthFormulaData.error.flatten(),
  );
}

export const strengthFormulaData: StrengthFormulaData = parsedStrengthFormulaData.success
  ? parsedStrengthFormulaData.data
  : strengthFormulaFallback;

export const STRENGTH_FORMULA_OVERVIEW = strengthFormulaData.overview;
export const STRENGTH_FACTOR_TIERS = strengthFormulaData.factorTiers;
export const STRENGTH_WAVE_PHASES = strengthFormulaData.wavePhases;
export const STRENGTH_BICEPS_NOTE = strengthFormulaData.bicepsNote;
export const STRENGTH_WARMUP_STACK = strengthFormulaData.warmupStack;
export const STRENGTH_SCIENCE_CARDS = strengthFormulaData.scienceCards;
export const STRENGTH_PROTOCOL_STEPS = strengthFormulaData.protocolSteps;
export const STRENGTH_AUTOREG_CHECKLIST = strengthFormulaData.autoregChecklist;
````

### `packages/shared/src/data/theory.ts`
````
/** Matches web `ChapterId` — kept here so shared data does not import the UI package. */
export type LectureChapterId =
  | 'basics'
  | 'mtor'
  | 'tiers'
  | 'top3'
  | 'specs'
  | 'tendons'
  | 'cardio'
  | 'mechanics'
  | 'strength'
  | 'progression'
  | 'diabetes-habits'
  | 'late-dinner';

export type LectureCallout = {
  value: string;
  caption: string;
};

export type LectureChapterLink = {
  chapterId: LectureChapterId;
  principle: string;
  context: string;
};

export type LectureCheckIn = {
  question: string;
  answer: string;
};

export type LectureTopic = {
  id: string;
  title: string;
  lecture: readonly string[];
  definition: string;
  pattern?: string;
  bullets?: readonly string[];
  callout?: LectureCallout;
  caseStudy?: {title: string; body: string};
  chapterLink?: LectureChapterLink;
};

export type LectureLessonGroup = {
  id: string;
  step: string;
  title: string;
  lede: string;
  topics: readonly LectureTopic[];
  checkIn?: LectureCheckIn;
};

export type LectureConcept = {
  title: string;
  definition: string;
  pattern?: string;
  bullets?: readonly string[];
};

/** First gold used mTOR-prefixed names; keep existing imports compiling. */
export type MtorCallout = LectureCallout;
export type MtorChapterLink = LectureChapterLink;
export type MtorCheckIn = LectureCheckIn;
export type MtorTopic = LectureTopic;
export type MtorLessonGroup = LectureLessonGroup;
export type MtorConcept = LectureConcept;

/**
 * Chapter 02 lecture — primary source. Compact MTOR_CONCEPTS is derived below.
 */
export const MTOR_LESSON_GROUPS: readonly MtorLessonGroup[] = [
  {
    id: 'cell-decision',
    step: '2.1',
    title: 'Что решает клетка',
    lede: 'mTORC1 — прораб на стройке: без заказа, материала и сметы работа не начинается.',
    topics: [
      {
        id: 'cascade',
        title: 'Сигнальный каскад mTOR',
        lecture: [
          'Мышца растёт, когда у клетки есть повод тратить энергию на новые белки. Поводы складываются: нагрузка, аминокислоты, запас энергии.',
          'Этот счётчик называют mTOR, точнее рабочий комплекс mTORC1. Его удобно держать как прораба: он даёт бригаде добро, когда есть заказ, материал и смета.',
          'Заявки приходят с разных входов: механическая нагрузка, аминокислоты, гормональный фон, запас энергии. Дальше цепочка PI3K → Akt доводит сигнал до mTORC1.',
          'Если заявка одна, прораб кивает слабо; если сходятся несколько — начинается синтез белка. Якорь: прораб ждёт и работу, и материалы, и ресурсы.',
        ],
        definition:
          'mTOR — интеграционный центр клеточного роста; рабочий комплекс mTORC1 принимает сигналы от механической нагрузки, аминокислот, гормонов и энергетического статуса.',
        pattern:
          'нагрузка / аминокислоты / гормоны → PI3K → Akt → mTORC1 → S6K1 + 4E-BP1 → синтез белка',
        bullets: [
          'PI3K отвечает на факторы роста, в том числе IGF-1 и инсулин',
          'Akt снимает часть тормозов и активирует mTORC1',
          'Без нескольких совпавших входов mTORC1 работает слабее',
        ],
      },
      {
        id: 'effectors',
        title: 'S6K1 и 4E-BP1',
        lecture: [
          'Когда mTORC1 даёт добро, работу делают два эффектора. Их имена не нужно зубрить как заклинание — достаточно роли.',
          'S6K1 ускоряет сборку рибосом и выпуск структурных белков. Локально это «газ»: темп работ на площадке растёт.',
          '4E-BP1 в покое держит старт синтеза закрытым; фосфорилирование снимает этот стоп, и eIF4E запускает сборку белка.',
          'Газ и ручник здесь только картинка рядом с терминами. Точный смысл: S6K1 наращивает мощность синтеза, 4E-BP1 снимает блок с инициации; оба нужны параллельно.',
        ],
        definition: 'S6K1 и 4E-BP1 — белки, через которые mTORC1 запускает синтез белка.',
        pattern: 'mTORC1 → S6K1 (рибосомы) + 4E-BP1 → eIF4E (старт трансляции)',
        bullets: [
          'S6K1 увеличивает рибосомальный аппарат мышцы',
          '4E-BP1 освобождает eIF4E для инициации трансляции',
          'Один эффектор без второго даёт неполный запуск',
        ],
      },
    ],
    checkIn: {
      question: 'Может ли mTORC1 сам, без эффекторов, строить мышцу?',
      answer:
        'Нет — это интегратор, прораб: синтез запускают эффекторы S6K1 и 4E-BP1, и только если на входе совпали нагрузка, аминокислоты и энергия.',
    },
  },
  {
    id: 'three-inputs',
    step: '2.2',
    title: 'Три входа',
    lede: 'Прораб ориентируется на три сигнала: нагрузку, лейцин и энергию; если одного нет, сигнал к росту слабеет.',
    topics: [
      {
        id: 'mechanical',
        title: 'Механический сигнал',
        lecture: [
          'Силовой подход деформирует саркомеры; механорецепторы через FAK, PI3K и MAPK сообщают клетке: «здесь была настоящая работа».',
          'Это самый сильный вход: рабочая зона 80–90% от 1ПМ, близко к отказу, а не бесконечные лёгкие повторения «на памп».',
          'Рост всё равно происходит не в зале: синтез разворачивается в восстановлении, ориентир 24–48 часов. Тренировка только отправляет заявку, готового роста она не даёт.',
          'Якорь: три входа, не один рычаг; без еды и сна прораб отложит даже тяжёлую заявку.',
        ],
        definition:
          'Силовая тренировка деформирует саркомеры и через механорецепторы запускает пути FAK, PI3K и MAPK.',
        pattern: 'напряжение → FAK / PI3K / MAPK → быстрые волокна → сигнал к росту',
        bullets: [
          'Высокое механическое напряжение — сильнейший стимул mTORC1',
          'Ориентир: 80–90% 1ПМ, работа близко к отказу',
          'Синтез идёт в восстановлении 24–48 часов, не во время сета',
        ],
        caseStudy: {
          title: 'Тот же вес четвёртый месяц',
          body: 'Жим 80 кг × 8 не меняется с января. Питание и сон в норме, но нагрузка стоит на месте. Для mTORC1 это одна и та же заявка: прораб не видит новой работы. Сначала двигают нагрузку, потом ждут отклик.',
        },
        chapterLink: {
          chapterId: 'basics',
          principle: 'Прогрессивная перегрузка',
          context:
            'Глава 01: без роста веса, объёма или плотности остаётся только поддержка формы. Этот вход mTORC1 и есть биологический смысл прогрессии.',
        },
      },
      {
        id: 'leucine',
        title: 'Лейцин и аминокислоты',
        lecture: [
          'Нагрузка без стройматериалов ничего не строит. Лейцин через Rag-GTPase подтягивает mTORC1 к лизосоме — в то место клетки, где комплекс может включиться.',
          'Порог: 2–3 г лейцина за приём — это примерно 25–35 г белка. Ниже порога материалов не хватает, выше порога синтез выходит на плато. Литры протеина рост не ускоряют.',
          'Распределяй белок на 4–5 приёмов в день, каждый до порога лейцина. Сигнал к синтезу подаётся многократно в течение дня, а не однократно.',
        ],
        definition:
          'Лейцин активирует Rag-GTPase и переносит mTORC1 к лизосоме. Без аминокислот комплекс не включится даже после тренировки.',
        pattern: 'лейцин → Rag-GTPase → mTORC1 у лизосомы → активация',
        bullets: [
          'Порог: 2–3 г лейцина (около 25–35 г белка) за приём',
          'После порога синтез выходит на плато',
          'Ориентир: 4–5 белковых приёмов в день',
        ],
        callout: {
          value: '2–3 г',
          caption: 'Лейцин за приём (около 25–35 г белка). Не доза «на глаз».',
        },
      },
      {
        id: 'energy-ampk',
        title: 'Энергия и AMPK',
        lecture: [
          'AMPK — датчик нехватки энергии: когда ATP падает, а AMP растёт, клетка включает режим экономии. mTORC1 притормаживают, расход энергии становится уместнее.',
          'AMPK не «враг роста» и не приговор кардио — это ограничитель при нехватке энергии. Спокойная ходьба в профиците и длинное кардио на жёстком дефиците — разные ситуации.',
          'Для роста мышц нужен профицит или хотя бы неглубокий дефицит. Дефицит не обнуляет тренировку, но ослабляет сигнал к росту. Энергии должно хватать на стройку.',
        ],
        definition:
          'AMPK — сенсор энергетического дефицита; при росте AMP он ограничивает mTOR и сдвигает клетку к экономии.',
        pattern: 'дефицит энергии → AMPK ↑ → mTORC1 ↓ → слабее анаболизм',
        bullets: [
          'AMPK ограничивает рост при энергетическом стрессе, а не «вреден всегда»',
          'Гипертрофии нужен профицит или умеренный баланс',
          'Глубокий дефицит снижает синтез белка даже при силовой работе',
        ],
      },
    ],
    checkIn: {
      question: 'Какой вход можно выкинуть, если два других сильны?',
      answer:
        'Никакой. Механика без белка, белок без нагрузки, нагрузка в жёстком дефиците — три варианта слабой заявки. Прораб ждёт все три сигнала сразу.',
    },
  },
  {
    id: 'balance',
    step: '2.3',
    title: 'Рост как баланс',
    lede: 'Мышца растёт, когда за сутки синтез белка превышает распад. Важен итог дня, а не всплеск сразу после протеина.',
    topics: [
      {
        id: 'mps-mpb',
        title: 'Синтез минус распад',
        lecture: [
          'Гипертрофия — не вспышка mTORC1 на 20 минут, а итог целых суток: синтез (MPS) минус распад (MPB). Рост есть, когда синтез стабильно выше распада за день.',
          'После силовой сессии мышца дольше остаётся чувствительной к аминокислотам. Ориентир в данных главы — 24–48 часов, не «закрыть окно за полчаса».',
          'Недосып и хронический стресс поднимают распад и мешают mTORC1. Можно идеально попасть в лейциновый порог и всё равно уйти в ноль, если ночь развалена.',
          'Якорь: рост — итог за сутки, не пик после одной банки протеина.',
        ],
        definition:
          'Гипертрофия = MPS − MPB: чистый рост ткани есть только когда синтез устойчиво выше распада.',
        pattern: 'высокий MPS после зала + достаточные аминокислоты → меньше MPB → плюс на сальдо',
        bullets: [
          'Анаболическая чувствительность держится 24–48 часов',
          'В этом окне мышца лучше отвечает на белок',
          'Недосып и стресс повышают MPB и ослабляют mTORC1',
        ],
        callout: {
          value: '24–48 ч',
          caption:
            'Ориентир повышенной чувствительности после силовой сессии, а не измеритель пика mTORC1.',
        },
        caseStudy: {
          title: 'Окно в 30 минут',
          body: 'После жима — шейкер в раздевалке, дальше до ночи почти без белка. Клетка получила короткий импульс, а потом пустой остаток дня; 24–48 часов чувствительности простаивают. Распредели белок на 4–5 приёмов, а не лови секунды у стойки.',
        },
      },
    ],
    checkIn: {
      question: 'Если белок выпит сразу после зала, день уже «закрыт»?',
      answer:
        'Нет. Один приём не решает: синтез повышен часы, но распад идёт всегда. Нужны несколько приёмов за день и восстановление.',
    },
  },
  {
    id: 'protocol',
    step: '2.4',
    title: 'Практический протокол',
    lede: 'На практике задача — собрать в одном дне три сигнала: нагрузку, белок и энергию.',
    topics: [
      {
        id: 'three-signals',
        title: 'Три сигнала вместе',
        lecture: [
          'Сильный отклик даёт совпадение всех трёх сигналов.',
          'Нет механики — белку некуда идти; нет белка — заявка с зала гаснет; нет энергии — AMPK включает экономию.',
          'Формула «нагрузка × белок × энергия» — учебная, это не умножение ферментов. Смысл простой: если один множитель равен нулю, остальные не спасают.',
        ],
        definition:
          'Для сильного отклика мышца должна получить три сигнала сразу; если один выпал, mTORC1 активируется слабее.',
        pattern: 'нагрузка × белок × энергия = сигнал роста',
        bullets: [
          'Силовая без белка даёт слабую гипертрофию',
          'Белок без тренировки почти не строит ткань',
          'Дефицит при тяжёлой работе сдвигает клетку к экономии',
        ],
      },
      {
        id: 'boosters',
        title: 'Что усиливает отклик',
        lecture: [
          'Усилители — условия, при которых стройка вообще начинается.',
          'Силовой стимул, белок 2–2,2 г на кг веса, профицит, сон 7–9 часов, нормальный гормональный фон, мышца 2–3 касания в неделю.',
          'Каждый пункт закрывает вход, а не «добавляет 10% mTOR».',
        ],
        definition: 'Набор условий, при которых mTORC1 и гипертрофия работают устойчивее.',
        bullets: [
          'Силовая работа — главный стимул',
          'Белок 2–2,2 г на кг веса тела',
          'Энергетический профицит',
          'Сон 7–9 часов',
          'Каждую мышцу 2–3 касания в неделю',
        ],
      },
      {
        id: 'brakes',
        title: 'Что тормозит mTORC1',
        lecture: [
          'Тормоза зеркальны усилителям — то же условие, но со знаком минус.',
          'Глубокий дефицит и мало белка; слишком длинное кардио на фоне усталости; недосып; хронический стресс. Плюс системное воспаление и программа, которую тело не успевает восстанавливать.',
          'Алкоголь рядом с тренировкой тоже мешает, но не как фиксированный «минус 25%». Снижение синтеза зависит от дозы и от того, был ли белок в приёме. Для протокола достаточно правила: не строить восстановление вокруг спиртного.',
        ],
        definition:
          'Условия, которые ограничивают синтез белка и усиливают катаболизм. AMPK здесь — один из механизмов экономии, не вечный враг.',
        bullets: [
          'Дефицит калорий и нехватка белка',
          'Длительное кардио на фоне энергетического стресса',
          'Недосып и хронический стресс',
          'Переусложнённый план без восстановления',
        ],
        caseStudy: {
          title: 'Тяжёлый зал на жёсткой сушке',
          body: 'Пять силовых, два длинных кардио, минус 800 ккал, сон 5 часов: нагрузка есть, ресурсов нет. AMPK здесь работает как ограничитель, а не доказательство, что «кардио всегда убивает mTOR». Сначала закрывают сон и дефицит, потом ждут гипертрофию.',
        },
      },
      {
        id: 'algorithm',
        title: 'Алгоритм дня',
        lecture: [
          'Сборка такая: сначала силовая в зоне 80–90% 1ПМ, близко к отказу — заявка механике. Затем в 0–2 часа приём 0,3–0,5 г белка/кг, чтобы набрать лейцин.',
          'Дальше — энергетический баланс без глубокого дефицита, чтобы AMPK не включал экономию. По дню — 4–5 белковых приёмов. Ночь закрывает день: без сна синтез не дописывается.',
          'Таймлайн ниже — учебная карта входов: клики не измеряют пик mTORC1 в мышце, «4 из 5» — сценарий, не процент роста.',
        ],
        definition: 'Пошаговая сборка дня, в котором три сигнала успевают встретиться.',
        pattern: 'зал 80–90% → белок 0.3–0.5 г/кг → профицит → 4–5 приёмов → сон',
        bullets: [
          'Шаг 1: силовая 80–90% 1ПМ, близко к отказу',
          'Шаг 2: белок 0,3–0,5 г/кг за 0–2 часа',
          'Шаг 3: не топить AMPK глубоким дефицитом',
          'Шаг 4: 4–5 приёмов белка',
          'Шаг 5: сон, иначе день не закрыт',
        ],
      },
    ],
    checkIn: {
      question: 'Таймлайн показывает, насколько у тебя «включён mTOR» прямо сейчас?',
      answer:
        'Нет. Это карта, закрыты ли входы за день: прораб проверяет заявки, а не измеряет пик mTORC1. Итог «4 из 5» — учебный сценарий, не процент роста.',
    },
  },
  {
    id: 'limits',
    step: '2.5',
    title: 'Границы и контекст',
    lede: 'Фармакология меняет правила игры, но здесь это оговорка, а не рецепт. Натуральный рост держится на основах из главы 01: прогрессии, 1ПМ, волне и индивидуальном подходе.',
    topics: [
      {
        id: 'pharma',
        title: 'Фармакологический анаболизм',
        lecture: [
          'Анаболические стероиды усиливают синтез белка ещё и через миоядра, не только через тренировочный сигнал.',
          'Поэтому рост может идти при меньшей интенсивности — это теория механизма, не инструкция.',
          'После отмены часть прироста, набранного этим путём, теряется. Приложению другое: стероиды не заменяют три входа и не протокол главы.',
        ],
        definition:
          'Анаболические стероиды усиливают синтез белка частично независимо от тренировочного сигнала, действуя на миоядра.',
        pattern: 'стероиды → больше миоядер → синтез даже при меньшей нагрузке',
        bullets: [
          'Механизм частично обходит тренировочный вход',
          'Это теоретическая оговорка, не метод приложения',
          'Натуральный контур по-прежнему требует нагрузки, белка и энергии',
        ],
      },
      {
        id: 'integration',
        title: 'Сборка с главой 01',
        lecture: [
          'mTORC1 — точка, где сходятся прогрессия, еда и восстановление. Клетка перестраховывается: ей дешевле не строить впустую.',
          'Поэтому глава 02 не отменяет 1ПМ, волну и RPE. Прораб отвечает на ту нагрузку, которую ты измерил и смог сдвинуть.',
          'Индивидуальный потолок всё ещё задаёт глава 01, не каскад PI3K.',
        ],
        definition:
          'mTORC1 интегрирует нагрузку, аминокислоты, гормоны и энергию и тем самым задаёт баланс MPS/MPB.',
        pattern: 'нагрузка + аминокислоты + гормоны + энергия → сальдо MPS/MPB',
        bullets: [
          'Несколько входов должны совпасть',
          'Это центр, через который читаются тренировка и питание',
          'Цифры плана по-прежнему берутся из 1ПМ и волны, не из названия фермента',
        ],
        chapterLink: {
          chapterId: 'basics',
          principle: '1ПМ, волна, RPE',
          context:
            'Рабочие 80–90% имеют смысл только если 1ПМ честный, а волна и RPE не превращают каждую неделю в отказ. mTORC1 отвечает на эту дозировку, а не на намерение «тренироваться жёстко».',
        },
      },
    ],
    checkIn: {
      question: 'Достаточно ли понять mTORC1, чтобы набрать вес без прогрессии?',
      answer:
        'Нет. Каскад объясняет, почему работают три входа. Веса, волна и 1ПМ по-прежнему из главы 01: без перегрузки прорабу нечего строить.',
    },
  },
];

/** Compact glossary for macOS TheoryScreen — old fields only. */
export const MTOR_CONCEPTS: readonly MtorConcept[] = MTOR_LESSON_GROUPS.flatMap(group =>
  group.topics.map(topic => ({
    title: topic.title,
    definition: topic.definition,
    ...(topic.pattern ? {pattern: topic.pattern} : {}),
    ...(topic.bullets ? {bullets: topic.bullets} : {}),
  })),
);

/**
 * Reading article — insulin-resistance habits.
 * Sourced from the clinical talk, not a treatment protocol.
 */
export const DIABETES_HABITS_SOURCE = {
  kind: 'Клинический разбор',
  citation: 'Дневник врача Егорова',
  title: 'ТОП 5 привычек, которые каждого приведут к диабету!',
  url: 'https://www.youtube.com/watch?v=xqM-kXnsznc',
} as const;

export const DIABETES_HABITS_LESSON_GROUPS: readonly MtorLessonGroup[] = [
  {
    id: 'cases',
    step: '1.1',
    title: 'Два пациента',
    lede: 'Одинаковый рост, разный лабораторный контур: диабет уже есть или анализы ещё спокойны — решает не только цифра на весах.',
    topics: [
      {
        id: 'patient-diabetes',
        title: 'Уже диабет 2-го типа',
        lecture: [
          'Два человека одного роста могут выглядеть «просто с запасом веса», а лаборатория показывает разные стадии поломки.',
          'Первый пример из разбора: 37 лет, 180 см, 160 кг. Автор фиксирует сахарный диабет 2-го типа — гликированный гемоглобин 6,7%.',
          'Рядом тяжёлый гипогонадизм: низкий тестостерон и низкий ГСПГ на фоне жирового гепатоза, инсулин 28,2, индекс HOMA 8,0.',
          'Поджелудочная ещё выдаёт гормон, ткани его почти не слышат. Это инсулинорезистентность на пределе, а не «просто полнота».',
        ],
        definition:
          'Пример автора: 37 лет, 160 кг при 180 см, HbA1c 6,7%, HOMA 8,0, инсулин 28,2, гипогонадизм, низкий ГСПГ, жировой гепатоз.',
        pattern: 'высокий инсулин + HOMA 8,0 → ткани не отвечают → диабет 2-го типа',
        bullets: [
          'HbA1c 6,7% в этом разборе уже читается как диабет 2-го типа',
          'HOMA 8,0 и инсулин 28,2 — железа работает, клетки не слышат',
          'Низкий тестостерон и ГСПГ здесь связаны с жировой болезнью печени',
        ],
        caseStudy: {
          title: '37 лет · 160 кг при 180 см',
          body: 'Гликированный гемоглобин 6,7%, гипогонадизм, низкий ГСПГ и жировой гепатоз; HOMA 8,0, инсулин 28,2, поджелудочная на пределе, ткани резистентны.',
        },
      },
      {
        id: 'patient-recovered-labs',
        title: 'Лишний вес без поломки анализов',
        lecture: [
          'Второй пример: 30 лет, рост тоже 180 см, около 100 кг — примерно 20 кг лишнего, но анализы спокойные.',
          'Инсулин, HOMA и тестостерон в норме, гликированный гемоглобин 5,3% — разница не в «везении возраста».',
          'За два месяца он сбросил 8 кг: убрал простые сахара, снизил калорийность, начал регулярно тренироваться.',
          'Вес ещё не целевой, но инсулиновый контур уже не на пределе — направление значит больше, чем абсолютная цифра на весах.',
        ],
        definition:
          'Пример автора: 30 лет, около 100 кг, HbA1c 5,3%, гормоны в норме после минус 8 кг за два месяца.',
        pattern: 'минус сахар + дефицит + тренировки → анализы спокойнее при ещё лишнем весе',
        bullets: [
          'HbA1c 5,3% при запасе около 20 кг — не приговор, если вектор вниз',
          'Простые сахара убраны, калорийность снижена, есть тренировки',
          '8 кг за 2 месяца сдвинули лабораторию раньше «идеального» веса',
        ],
        caseStudy: {
          title: '30 лет · около 100 кг при 180 см',
          body: 'Около 20 кг избытка, но инсулин, HOMA и тестостерон в норме, HbA1c 5,3%. За 2 месяца −8 кг, без простых сахаров, ниже калорийность, регулярные тренировки.',
        },
      },
    ],
    checkIn: {
      question: 'Почему у второго анализы спокойнее при лишнем весе?',
      answer:
        'Не вес сам по себе, а направление — минус 8 кг, без простых сахаров, тренировки. У первого — стойкая резистентность при HOMA 8,0, поломка уже состоялась.',
    },
  },
  {
    id: 'habits',
    step: '1.2',
    title: 'Пять опасных привычек',
    lede: 'Диабет здесь собирается из быта: мало шагов, постоянный инсулин, короткий сон, вечерний алкоголь и «нормальный» набор веса.',
    topics: [
      {
        id: 'sedentary-glut4',
        title: 'Гиподинамия и «синдром начальника»',
        lecture: [
          'С ростом статуса или возраста шаги часто сжимаются до такси, лифта и парковки у входа — автор называет это «синдромом начальника».',
          'Без работы мышц не активируется белок-переносчик глюкозы GLUT4. Рецепторы теряют чувствительность — диабет возможен и у худых с малым количеством мышц, skinny fat.',
          'Ноги и ягодицы несут около 60% мышц тела. Если низ не работает, большая часть склада для глюкозы простаивает.',
        ],
        definition:
          'Без мышечной нагрузки GLUT4 в мышце не выходит к мембране, ткани хуже забирают глюкозу даже при нормальном весе.',
        pattern: 'гиподинамия → GLUT4 молчит → глюкоза остаётся в крови',
        bullets: [
          'Такси, лифт и сидячий день — та же ловушка, что «нет времени на зал»',
          'Skinny fat: мало мышц, инсулинорезистентность без большого веса',
          'Приоритет — ноги и ягодицы, около 60% мышц всего тела',
        ],
        callout: {
          value: 'GLUT4',
          caption: 'Переносчик глюкозы в мышце. Без движения не открывается.',
        },
      },
      {
        id: 'ultra-processed',
        title: 'Ультрапереработка, перекусы, жидкие калории',
        lecture: [
          'Дробное питание «чтобы не голодным» плюс кофе со сладостями держит инсулин высоким весь день. Пока инсулин не падает, жиросжигание не включается вовсе.',
          'Так закрепляется стойкая инсулинорезистентность: ткани перестают отвечать, поджелудочная работает сверхурочно.',
          'Жидкие калории — газировки, соки, энергетики, сладкий чай и кофе — дают быстрый скачок сахара и инсулина и отдельно подстёгивают аппетит.',
        ],
        definition:
          'Частые перекусы и сладкие напитки держат инсулин без пауз; жидкие калории дают резкий пик глюкозы и сильнее разгоняют голод.',
        pattern: 'перекусы весь день → инсулин не падает → жиросжигание блокируется',
        bullets: [
          'Паузы без еды нужнее, чем ещё один «полезный» перекус',
          'Кофе со сладостями — тот же непрерывный инсулин',
          'Соки и газировки убрать целиком, не «разбавлять»',
        ],
      },
      {
        id: 'sleep-late-dinner',
        title: 'Недосып и поздние ужины',
        lecture: [
          'Сон по 5–6 часов поднимает кортизол и грелин — гормон голода. Ткани в этом фоне хуже отвечают на инсулин.',
          'К вечеру чувствительность к инсулину и так снижается. Обильная еда на ночь ломает циркадный ритм и качество сна.',
          'Автор предлагает основной объём пищи днём, до 16:00–17:00, а вечер и ночь оставить без еды.',
        ],
        definition:
          'Короткий сон и еда поздно вечером повышают кортизол и грелин и попадают в окно, где ткани уже хуже слышат инсулин.',
        pattern: 'недосып + ужин ночью → кортизол / грелин ↑ → чувствительность к инсулину ↓',
        bullets: [
          'Ориентир сна в этом разборе — не 5–6 часов',
          'Основной рацион до 16:00–17:00',
          'Вечер без еды — пищевая пауза, не «ещё одна диета»',
        ],
        callout: {
          value: '16:00–17:00',
          caption: 'Граница основного рациона в разборе автора. Вечер свободен от еды.',
        },
      },
      {
        id: 'evening-alcohol',
        title: 'Вечерний алкоголь',
        lecture: [
          'Регулярные 1–2 бокала вина или пива вечером и по выходным, по словам автора, полностью блокируют жиросжигание и ломают фазы сна.',
          'В этом состоянии ЦНС работает как при стрессе: пульс выше, восстановления нет, метаболизм следующего дня уже сбит.',
          'Доза и состав приёма меняют величину эффекта, для протокола главы достаточно правила: не строить вечер вокруг спиртного.',
        ],
        definition:
          'Вечерний алкоголь в этом разборе — блок жиросжигания и сломанный сон, даже в «умеренных» 1–2 бокалах.',
        bullets: [
          'Выходные бокалы считаются так же, как будничные',
          'Сон после алкоголя не равен восстановлению',
          'Следующий день метаболически уже не нейтрален',
        ],
      },
      {
        id: 'creep-stress',
        title: 'Плавный набор веса и хронический стресс',
        lecture: [
          'Миф, что плюс 1–2 кг в год с возрастом — норма. За десять лет это 10–20 кг, часто висцерального жира.',
          'Хронический рабочий и финансовый стресс держит кортизол: мышцы тают, появляется отёчность, собирается метаболический синдром.',
          'Вес «ползёт незаметно», пока талия и лаборатория не станут как у первого пациента; контроль — ранний стоп.',
        ],
        definition:
          'Годовой набор 1–2 кг не физиологическая норма; вместе с высоким кортизолом он ведёт к висцеральному жиру и метаболическому синдрому.',
        pattern: '+1–2 кг в год → за 10 лет +10–20 кг висцерального жира',
        bullets: [
          'Не нормализовать медленный набор как «возраст»',
          'Кортизол ест мышцы и держит отёк',
          'Талия — более ранний сигнал, чем «ещё не 160 кг»',
        ],
      },
    ],
    checkIn: {
      question: 'Можно ли заработать диабет без большого веса, просто из быта?',
      answer:
        'Да — без GLUT4 в ногах и ягодицах ткани не забирают глюкозу. Skinny fat в этом разборе — тот же риск при малой мышце.',
    },
  },
  {
    id: 'protocol',
    step: '1.3',
    title: 'Что делать',
    lede: 'Не ждать HbA1c 6,7%: работа ног, дневной рацион, пауза вечером, отказ от жидких калорий и алкоголя, контроль талии.',
    topics: [
      {
        id: 'recommendations',
        title: 'Сборка дня',
        lecture: [
          'Сборка дня разворачивает привычки в обратную сторону: шаги возвращаются, еда уезжает в первую половину дня, напитки — вода, вечер без алкоголя.',
          'Ноги и ягодицы работают ежедневно — ходьба, лестница вместо лифта, силовая 2–3 касания в неделю. GLUT4 открывается работой мышц, а не намерением на тренировке.',
          'Еда: основной объём — до 16:00–17:00, между приёмами паузы без перекусов. Пока инсулин успевает падать между едой, жиросжигание включается.',
          'Напитки и вечер: соки, газировки и сладкий кофе — убрать целиком. Алкоголь с повестки вечера снять — сон после него не восстановление.',
          'Контроль: талия и вес, ориентир автора для мужчин — рост минус 100. Направление значит больше, чем разовая цифра: минус 8 кг за два месяца уже сдвинули анализы второго пациента.',
          'Это конспект клинического разбора, не протокол лечения: цифры пациентов и привычки — из видео, не из калькулятора приложения.',
          'Что запомнить: диабет здесь собирается бытом, привычек пять. GLUT4 работает только под нагрузкой ног и ягодиц; непрерывные перекусы и жидкие калории не дают инсулину падать. Недосып, поздние ужины и вечерний алкоголь добивают окно восстановления; контроль — талия и направление веса.',
        ],
        definition:
          'Практический минимум автора: мышцы ног и ягодиц, рацион до вечера, отказ от жидких калорий и алкоголя. Контроль веса — по ориентиру автора «рост минус 100».',
        pattern: 'мышцы ног × дневной рацион × пауза вечером = меньше непрерывного инсулина',
        bullets: [
          'Ходьба и лестница считаются: GLUT4 отвечает на любую работу ног',
          'Силовая 2–3 касания в неделю — база поверх бытовой нагрузки',
          'Взвешивание — недельный тренд, не ежедневный суд',
        ],
        callout: {
          value: 'рост − 100',
          caption: 'Базовый ориентир веса для мужчин в этом разборе. Не формула диагноза.',
        },
      },
    ],
    checkIn: {
      question: 'С чего начать, если вес ещё «не катастрофа»?',
      answer:
        'С работы ног и ягодиц, вечерней паузы без еды и отказа от жидких калорий. Второй пациент сдвинул анализы за два месяца без идеального веса.',
    },
  },
];

/** Compact glossary derived from the diabetes-habits reading article. */
export const DIABETES_HABITS_CONCEPTS: readonly MtorConcept[] =
  DIABETES_HABITS_LESSON_GROUPS.flatMap(group =>
    group.topics.map(topic => ({
      title: topic.title,
      definition: topic.definition,
      ...(topic.pattern ? {pattern: topic.pattern} : {}),
      ...(topic.bullets ? {bullets: topic.bullets} : {}),
    })),
  );

/**
 * Reading article — late dinner vs melatonin window.
 * Sourced from the clinical talk, not a treatment protocol.
 */
export const LATE_DINNER_SOURCE = {
  kind: 'Клинический разбор',
  citation: 'Дневник врача Егорова',
  title: 'Почему вредно есть на ночь?',
  url: 'https://www.youtube.com/watch?v=JMbwy3zP7Ws',
} as const;

export const LATE_DINNER_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'melatonin-glucose',
    step: '1.1',
    title: 'Конфликт мелатонина и глюкозы',
    lede: 'К ночи тканям уже не до еды: мелатонин поднимается, а инсулин работает слабее.',
    topics: [
      {
        id: 'antagonism',
        title: 'Гормональный антагонизм',
        lecture: [
          'За 2–3 часа до сна начинается выработка мелатонина. Это не «сонный чай», а сигнал, что сутки закрываются.',
          'На этом фоне чувствительность тканей к инсулину естественно снижается. Мышца хуже забирает глюкозу, даже если ужин «полезный».',
          'Если поесть в этом окне, сахар и инсулин остаются повышенными на всю ночь.',
          'Восстановление не стартует: еда не даёт вегетатике уйти в парасимпатический режим расслабления.',
        ],
        definition:
          'За 2–3 часа до сна растёт мелатонин, и ткани хуже отвечают на инсулин. Ночной ужин оставляет глюкозу в крови и блокирует ночной парасимпатический режим.',
        pattern: 'мелатонин ↑ → чувствительность к инсулину ↓ → сахар и инсулин ночью держатся',
        bullets: [
          'Полноценный приём — до мелатонинового окна, не внутри',
          'Ночь без еды — ночь в парасимпатике',
        ],
        callout: {
          value: '2–3 ч',
          caption: 'Окно до сна, в котором мелатонин уже мешает инсулину. Не длина ужина.',
        },
      },
    ],
    checkIn: {
      question: 'Почему «полезный» ужин перед сном всё равно держит сахар?',
      answer:
        'Мелатонин уже снижает чувствительность к инсулину — глюкоза плохо уходит в мышцы, инсулин остаётся высоким всю ночь.',
    },
  },
  {
    id: 'chronotypes',
    step: '1.2',
    title: 'Хронотипы и тайминг',
    lede: 'Мелатонин привязан к твоему отбою, а не к часам офиса. Жаворонок и сова закрывают рацион в разное время.',
    topics: [
      {
        id: 'sleep-clock',
        title: 'Отбой задаёт окно еды',
        lecture: [
          'Секреция мелатонина следует индивидуальному режиму сна, а не общему «ужинать в семь».',
          'Жаворонки с отбоем в 22:00–23:00: мелатонин начинает подниматься около 19:00–20:00. В этом разборе им лучше закончить питание до 16:00–17:00.',
          'Совы с отбоем в 01:00–02:00: подъём мелатонина смещён на 21:00–22:00, поэтому ужин около 19:00–20:00 ещё попадает в допустимое окно.',
        ],
        definition:
          'Тайминг еды считается от личного отбоя: мелатонин жаворонка закрывает окно ужина раньше, чем у совы.',
        pattern: 'время отбоя → подъём мелатонина → граница последнего приёма',
        bullets: [
          'Жаворонок, отбой 22:00–23:00: еда до 16:00–17:00',
          'Сова, отбой 01:00–02:00: ужин около 19:00–20:00',
          'Копировать чужой график без своего отбоя бессмысленно',
        ],
      },
    ],
    checkIn: {
      question: 'Можно ли сове ужинать в 20:00, если жаворонку уже поздно?',
      answer:
        'Да, если её отбой около 01:00–02:00 и мелатонин поднимается к 21:00–22:00. Окно считается от сна, не от общественных часов.',
    },
  },
  {
    id: 'garmin',
    step: '1.3',
    title: 'Ночной пульс и восстановление',
    lede: 'У автора сдвиг ужина на день снизил ночной пульс и поднял HRV — это личный трек, не норма для всех.',
    topics: [
      {
        id: 'hr-hrv',
        title: 'ЧСС, HRV и ночной диурез',
        lecture: [
          'При ужине в 20:00 ночной пульс автора на Garmin не опускался ниже 50–55 уд/мин.',
          'После переноса последнего приёма на 16:00–17:00 пульс ночью стабильно снижался до 45–47 уд/мин.',
          'Вариабельность пульса (ВЧП / HRV) — ориентир физиологического восстановления — выросла с 50–60 до 75–82.',
          'Ранний ужин ещё и убирает ночные походы в туалет: жидкость успевает выйти до сна, а не среди ночи.',
        ],
        definition:
          'Трек автора: ранний ужин снизил ночной пульс с 50–55 до 45–47, поднял HRV с 50–60 до 75–82, диурез меньше.',
        pattern: 'ужин днём → ниже ночной пульс → выше HRV → цельный сон',
        bullets: [
          'Цифры Garmin — опыт автора, не целевые зоны приложения',
          'Разница видна по устойчивым ночам трека, не по одному вечеру',
          'Жидкость лучше вывести до отбоя, чем вставать ночью',
        ],
        callout: {
          value: '45–47',
          caption: 'Ночной пульс автора после ужина в 16:00–17:00, уд/мин. Не норматив.',
        },
        caseStudy: {
          title: 'Garmin: ужин 20:00 против 16:00–17:00',
          body: 'Поздний ужин: ночной пульс не ниже 50–55, HRV 50–60. Ранний: 45–47 уд/мин, HRV 75–82, без ночных подъёмов в туалет.',
        },
      },
    ],
    checkIn: {
      question: 'Что в этом разборе меняется раньше веса — пульс или талия?',
      answer:
        'Ночной пульс и HRV — автор фиксирует более глубокое восстановление после переноса ужина, ещё до «идеального» веса.',
    },
  },
  {
    id: 'research',
    step: '1.4',
    title: 'Смещение калорий на день',
    lede: 'При той же суточной калорийности раньше есть выгоднее, чем переносить объём на вечер.',
    topics: [
      {
        id: 'early-calories',
        title: 'Исследования 2018–2022',
        lecture: [
          'Клинические работы 2018–2022 годов, на которые опирается автор, связывают смещение калорий на первую половину дня с более низким базовым инсулином.',
          'Тот же суточный калораж, но раньше по часам, ассоциирован с более низким гликированным гемоглобином и более лёгким удержанием веса.',
          'Это аргумент, куда класть уже выбранный объём еды.',
        ],
        definition:
          'При одинаковой суточной калорийности раннее питание в разборе автора связано с ниже базовым инсулином, ниже HbA1c и проще удержанием веса.',
        pattern: 'те же ккал раньше → ниже базовый инсулин → проще вес и HbA1c',
        bullets: [
          'Суточный калораж не меняется — меняется часы',
          'Вечерний перекос калорий дороже для инсулина',
          'Это клинический конспект, не метаанализ приложения',
        ],
      },
    ],
    checkIn: {
      question: 'Если калории за день те же, зачем двигать ужин?',
      answer:
        'Потому что вечером ткани уже хуже слышат инсулин. Те же ккал утром и днём легче закрываются, чем ночью.',
    },
  },
  {
    id: 'late-rules',
    step: '1.5',
    title: 'Если ужин всё же поздний',
    lede: 'База — 3–4 часа до сна; если пришлось есть позже: маленький белок с жиром и клетчаткой, не OMAD на ночь.',
    topics: [
      {
        id: 'forced-snack',
        title: 'Правила позднего приёма',
        lecture: [
          'Базовый ориентир автора: любой полноценный приём пищи закончить за 3–4 часа до сна.',
          'Поздний приём собирается из лёгкого белка, жиров и клетчатки в 300–400 ккал, без простых углеводов и растянутого желудка.',
          'Единственный крупный приём перед сном (OMAD на ночь) может «вырубить» сознание перерастяжением желудка.',
          'Но качество сна при этом автор сравнивает с алкогольным опьянением: утро тяжёлое, восстановления нет.',
          'Что запомнить: ужин планировать от своего отбоя, мелатонин за 2–3 часа до сна закрывает окно. При равном калораже раньше есть выгоднее для инсулина и веса. Вынужденный поздний приём — это 300–400 ккал белка, жира и клетчатки, а не «вырубающий» OMAD.',
        ],
        definition:
          'Полноценная еда заканчивается за 3–4 часа до сна. Вынужденный поздний приём: 300–400 ккал без простых углеводов. Крупный OMAD на ночь портит сон, хотя сознание отключается.',
        pattern: '3–4 ч до сна → если позже, 300–400 ккал без простого сахара',
        bullets: [
          'Сначала сдвинуть ужин, не искать «разрешённый десерт»',
          'Поздний перекус: белок + жир + клетчатка, 300–400 ккал',
          'OMAD перед сном — тяжёлое утро',
        ],
        callout: {
          value: '300–400',
          caption: 'Потолок вынужденного позднего перекуса, ккал. Без простых углеводов.',
        },
        caseStudy: {
          title: 'OMAD на ночь',
          body: 'Большой единственный приём перед сном отключает сознание через растяжение желудка. Сон при этом похож на алкогольный: утро тяжёлое, не выспавшееся.',
        },
      },
    ],
    checkIn: {
      question: 'Если рабочий день кончился в 21:00, что есть?',
      answer:
        'Не полноценный ужин, а порция 300–400 ккал: белок, жир, клетчатка, без простых углеводов. И сдвигать отбой или завтрак, чтобы следующее окно снова было 3–4 часа.',
    },
  },
];

/** Compact glossary derived from the late-dinner reading article. */
export const LATE_DINNER_CONCEPTS: readonly MtorConcept[] = LATE_DINNER_LESSON_GROUPS.flatMap(
  group =>
    group.topics.map(topic => ({
      title: topic.title,
      definition: topic.definition,
      ...(topic.pattern ? {pattern: topic.pattern} : {}),
      ...(topic.bullets ? {bullets: topic.bullets} : {}),
    })),
);

/**
 * Reading article — AAS courses vs arterial wall.
 * Sourced from the clinical talk, not a treatment protocol and not HRT advice.
 */
export const ANABOLIC_VESSELS_SOURCE = {
  kind: 'Клинический разбор',
  citation: 'Дневник врача Егорова',
  title: 'Что анаболики делают с сосудами?',
  url: 'https://www.youtube.com/watch?v=2kKssc-FqzY',
} as const;

export const ANABOLIC_VESSELS_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'not-hrt',
    step: '1.1',
    title: 'Курс, не заместительная терапия',
    lede: 'Речь про курс из нескольких андрогенов, где сосуд платит за рост мышц.',
    topics: [
      {
        id: 'cycle-not-trt',
        title: 'Два-три препарата, не референс',
        lecture: [
          'Оговорка автора: этот разбор не про гормонозаместительную терапию адекватными дозами, которые держат тестостерон в референсных значениях для мужчин.',
          'Речь про андрогенно-анаболические курсы: два-три препарата с разным эффектом, часто с производными тестостерона — изменённый анаболический и андрогенный индекс.',
          'Влияние тестостерона на сосуды автор описывает как U-образное: плохо и очень низко (гипогонадизм), и очень высоко. Нужен оптимум тестостерона и эстрадиола, не «чем больше, тем лучше».',
          'Парадокс картинки: «качок» на курсе с точки зрения биохимии сосудистого русла близок к мужчине-гипогонадику с лишним весом, давлением и жиром. Снаружи тела разные, а внутри сосудистые поломки похожие.',
          'Запомнить: разбираются курсы из 2–3 андрогенов, не ЗГТ в референсе. Для сосуда важен оптимум — вредны и низкие, и сверхвысокие значения тестостерона.',
        ],
        definition:
          'Конспект про курсы AAS из 2–3 препаратов, не про ЗГТ в референсе. Тестостерон для сосудов U-образен: вредны и низкие, и сверхвысокие значения.',
        pattern: 'курс 2–3 андрогена → не ЗГТ → сосуд в зоне сверхвысоких доз',
        bullets: [
          'Референсный тестостерон в этом видео не разбирается',
          'U-образная кривая: гипогонадизм и «фарм» сходятся в сосудистом риске',
          'Это клинический конспект, не протокол лечения и не совет к курсу',
        ],
      },
    ],
    checkIn: {
      question: 'Почему заместительная терапия в референсе здесь не тема разговора?',
      answer:
        'Автор явно отделяет заместительную терапию в норме от курса из двух-трёх андрогенов. Механизмы ниже — про сверхвысокие дозы и производные, не про «закрыть дефицит».',
    },
  },
  {
    id: 'early-vessels',
    step: '1.2',
    title: 'Ранний атеросклероз',
    lede: 'Инфаркт в 28 лет здесь не «редкая генетика»: коронарные артерии могут закрываться без семейного анамнеза.',
    topics: [
      {
        id: 'cases-coronary',
        title: 'Возраст не защищает коронары',
        lecture: [
          'Повод разбора: блогер Вадим «Дочи» Иванов умер от остановки сердца в 28 лет. Первый инфаркт, второй, в 2025 году третий — выраженная сердечная недостаточность, сердце остановилось.',
          'Семейный анамнез ранних инфарктов и инсультов он публично не приводил. Списывать всё на «генетику» автор считает недооценкой препаратов.',
          'Цитата из обзора смертности в бодибилдинге, которую зачитывает автор. У 24-летнего бодибилдера закупорки основных коронарных артерий более чем на 75% при отсутствии семейного анамнеза сердечных заболеваний.',
          'Раньше в качковской среде звучали два механизма: рост давления и плохой липидный профиль. В этом разборе механизмов повреждения сосудов больше десяти.',
          'Запомнить: возраст не защита — 28 лет, стеноз коронар более 75% без семейного анамнеза; списывать всё на генетику — недооценка препаратов.',
        ],
        definition:
          'Ранние коронарные события на курсах AAS автор не сводит к семейной генетике. В примерах — 28 лет остановка сердца, 24 года стеноз коронар более 75% без семейного анамнеза.',
        pattern: 'молодой возраст × курс AAS → коронар может закрыться без «плохой семьи»',
        bullets: [
          'Два старых объяснения — давление и липиды — не покрывают весь список',
          'Механизмов в этом разборе больше десяти',
          'Цифры пациентов — из видео, не из калькулятора приложения',
        ],
        callout: {
          value: '>75%',
          caption:
            'Стеноз основных коронар у 24-летнего бодибилдера в цитате автора. Не семейный анамнез.',
        },
        caseStudy: {
          title: '28 лет · остановка сердца',
          body: 'Первый инфаркт, второй, в 2025 году третий с выраженной недостаточностью. Публичного семейного ряда ранних сосудистых смертей автор не находит.',
        },
      },
    ],
    checkIn: {
      question: 'Достаточно ли «у Васьки всё хорошо на фарме» как аргумента?',
      answer:
        'Нет — автор называет это самообманом: генетика меняет скорость поломки, не отменяет механизмы. Чужой долгий курс не гарантия и твоих коронар.',
    },
  },
  {
    id: 'ros-nitric',
    step: '1.3',
    title: 'Турбина: ROS и оксид азота',
    lede: 'Сильный анаболический сигнал разгоняет обмен как турбину: больше мощности и больше «выхлопа» внутри сосуда.',
    topics: [
      {
        id: 'oxidative-no',
        title: 'Супероксид вместо оксида азота',
        lecture: [
          'Первый механизм — оксидативный стресс: анаболический сигнал автор сравнивает с турбиной на двигателе, больше топлива, больше мощности, больше остатков сгорания.',
          'В клетке это реактивные формы кислорода, так называемые ROS. Они бьют по эндотелию — внутренней оболочке сосуда — ещё до разговора про липиды, давление и отёк.',
          'Вместо оксида азота образуется супероксид, родственный свободный радикал. Дальше избыточный кислород реагирует с NO и даёт пероксинитрит: окисляет ЛПНП, повреждает ДНК эндотелиоцитов, нитрозилирует белки.',
          'Исследование 2010 года, на которое опирается автор: биодоступность оксида азота у пользователей стероидов снижена. Памп на фарме — не доказательство живого NO: сосуд скорее напрягается, чем расслабляется.',
          'Запомнить: сильный анаболический сигнал — это ROS на эндотелии, супероксид вместо NO и пероксинитрит. Повреждение начинается до разговоров про липиды и давление, а памп — не живой NO.',
        ],
        definition:
          'Выраженный анаболизм повышает ROS: вместо NO — супероксид и пероксинитрит, эндотелий повреждается без обязательного «плохого анализа на холестерин».',
        pattern: 'анаболический разгон → ROS ↑ → NO ↓ → эндотелий ломается',
        bullets: [
          '2010: биодоступность NO у пользователей стероидов ниже',
          'Памп на курсе не равен здоровой вазодилатации',
          'Турбина здесь — разгон обмена: больше топлива, больше выхлопа ROS внутри сосуда',
        ],
      },
    ],
    checkIn: {
      question: 'Если давление и липиды ещё «нормальные», сосуд уже спокоен?',
      answer:
        'Не обязательно — автор начинает с ROS и потери NO: повреждение эндотелия до классических цифр давления и холестерина.',
    },
  },
  {
    id: 'estradiol',
    step: '1.4',
    title: 'Эстрадиол не враг сосуда',
    lede: 'Сушить форму низким эстрадиолом и жить долго — разные задачи. Сосуду нужен оптимум, не война с «женским» гормоном.',
    topics: [
      {
        id: 'estradiol-endothelium',
        title: 'Антиоксидант эндотелия',
        lecture: [
          'В качковской логике тестостерон — «мужской», эстрадиол — «женский, давить». На курсе берут неароматизируемые препараты, производные ДГТ, ингибиторы ароматазы: тестостерона много, эстрадиола мало.',
          'По разбору автора эстрадиол — один из сильных антиоксидантов, противовоспалительных сигналов и стабилизаторов эндотелия, плюс опора липидного профиля. Это верно и для мужчин, и для женщин.',
          'В фертильном возрасте у женщин выше эстрадиол: лучше липиды, выше чувствительность к инсулину, эластичнее сосуды, ниже давление. Мужской пол как фактор сердечно-сосудистого риска автор связывает в том числе с андрогенами без достаточной ароматизации.',
          'Много эстрадиола тоже плохо, но для эндотелия мало ещё хуже, чем умеренный избыток. Сам тестостерон этих защитных эффектов не даёт; ДГТ на андрогенном рецепторе стенки скорее вредит. Для сцены сушат эстрадиол; чтобы жить, нужен оптимум.',
          'Запомнить: эстрадиол — антиоксидантная опора и стабилизатор стенки эндотелия. Сушить его «в ноль» — оставить сосуд без защиты при высоком андрогенном фоне, нужен оптимум, а не война с гормоном.',
        ],
        definition:
          'Эстрадиол стабилизирует эндотелий и липиды, а война с ароматизацией на курсе оставляет сосуд без защиты при высоком андрогенном фоне.',
        pattern: 'мало эстрадиола + много андрогена → эндотелий без антиоксидантной опоры',
        bullets: [
          'Неароматизируемые AAS и ингибиторы ароматазы режут эстрадиол специально',
          'Тестостерон сам по себе не заменяет противовоспалительный эффект эстрадиола',
          'Оптимум, не «в ноль» и не безграничный рост',
        ],
      },
    ],
    checkIn: {
      question: 'Зачем на курсе давят эстрадиол, если сосуду он нужен?',
      answer:
        'Чтобы быть суше и снизить риск гинекомастии и отёка; цена — потеря антиоксидантной и противовоспалительной защиты эндотелия.',
    },
  },
  {
    id: 'wall-blood-pressure',
    step: '1.5',
    title: 'Липиды, стенка, кровь, давление',
    lede: 'Холестерин цепляется к уже повреждённой стенке — потом растёт мышечный слой артерии, густеет кровь, симпатика не выключает ночь.',
    topics: [
      {
        id: 'lipids-inflammation',
        title: 'Окисленный ЛПНП и липкий эндотелий',
        lecture: [
          'Дислипидемия — отдельный атерогенный фактор: на фоне избытка андрогенов ЛПВП падает быстро, ЛПНП растёт. Окисленные частицы ЛПНП легче входят в эндотелий и собирают бляшку.',
          'При том же ЛПНП мало эстрадиола значит сильнее окисление. Липиды оказываются «не в том месте»: цепляются к уже повреждённой оболочке. Статины на курсе правят цифры профиля, оксидативный стресс не убирают.',
          'Следующий слой — молекулы адгезии: воспалённый эндотелий становится липким, даже при «нулевом» холестерине к стенке липнут лейкоциты, моноциты, глюкоза. Дезагреганты и противовоспалительные не закрывают такой риск полностью.',
          'Субфебрилитет 37,0–37,3 на курсе автор не списывает на «реакцию на масло». Это системное воспаление на сам препарат: иммунитет отвечает, человек всё равно тренируется и переедает.',
        ],
        definition:
          'Андрогены ломают баланс ЛПВП/ЛПНП и окисляют частицы; воспаление делает эндотелий липким, и статины не отменяют ROS.',
        pattern: 'ЛПНП окислился → прилип к повреждённому эндотелию → бляшка',
        bullets: [
          'Обратный захват холестерина тоже страдает при низком ЛПВП',
          'Тромбоз здесь ближе к фибрину и воспалению, чем к «просто густой крови»',
          'Тот же провоспалительный контур автор сравнивает с мужчиной с лишним весом',
        ],
        callout: {
          value: '37,0–37,3',
          caption:
            'Субфебрилитет на курсе в разборе автора — маркер воспаления, не обязательная «реакция на масло».',
        },
      },
      {
        id: 'media-growth',
        title: 'Растёт бицепс — растёт шланг',
        lecture: [
          'Артерия — мышечный сосуд: средняя оболочка (медия) из гладких мышц держит давление. На курсе этот слой утолщается так же, как скелетная мышца без обязательной тренировки.',
          'Толще медия — сосуд хуже расслабляется, просвет уже, давление держится выше; интима тоже накапливает молекулы, не только холестерин. В сравнениях автора у «фармы» средний слой толще, чем у натуральных бодибилдеров.',
          'Сердце растёт тем же ходом: вскрытие Dallas Carver у автора — сердце более 800 г при ориентире около 350–400 г.',
        ],
        definition:
          'Гладкие мышцы медии растут на AAS независимо от тренировки артерии: стенка толще, просвет уже, давление выше, и интима тоже утолщается.',
        pattern: 'хотели рост скелетной мышцы → вырос и мышечный слой артерии',
        bullets: [
          'Вазоконстрикция на фарме держит сосуд в сокращении',
          'Натуральный рост мышцы завязан на механику; биохимия курса снимает этот тормоз',
          'Цифра 800 г — пример вскрытия из разбора, не норматив приложения',
        ],
        callout: {
          value: '800 г',
          caption:
            'Масса сердца Dallas Carver на вскрытии в разборе автора. Ориентир нормы в том же абзаце: около 350–400 г.',
        },
      },
      {
        id: 'hematocrit-shear-bp',
        title: 'Сдвиг потока и ночная симпатика',
        lecture: [
          'Полицитемия и рост гематокрита ломают ламинарный поток: кровь идёт рывками, особенно в бифуркациях и мелких коронарах. Эндотелиальный сдвиг — защитный фактор; если поток медленный, бляшка растёт быстрее.',
          'После первого инфаркта у Иванова была недостаточность, низкое давление и низкая фракция выброса; низкий поток ещё сильнее уронил сдвиг. Автор отмечает: даже статины, дезагреганты и тирзепатид не остановили прогресс у Иванова. В 2025 году — ещё один инфаркт и почти полный фиброз миокарда.',
          'Артериальная гипертензия в этом списке — итог: ренин-ангиотензиновая система, ночная симпатика, хронический анаболизм без нормального катаболизма; сосуд не отдыхает, вазоконстрикция держится.',
          'Что запомнить: сосуд платит по всей длине — ROS вместо NO, окисленный ЛПНП к воспалённой стенке и толстеющая медия. Густая кровь ломает сдвиг потока, симпатика не выключает ночь, и сердце растёт вдогонку. Статины и дезагреганты двигают цифры анализов, но не механику дороги.',
        ],
        definition:
          'Высокий гематокрит портит сдвиг на эндотелии; слишком низкое давление после инфаркта тоже. Гипертензия на курсе — следствие RAAS и симпатики, не отдельная случайность.',
        pattern: 'густая кровь / слабый поток → сдвиг ↓ → бляшка быстрее; RAAS → давление ↑',
        bullets: [
          'Тромбы автор связывает скорее с воспалением и фибрином, чем с одним гематокритом',
          'U-образность давления: и слишком низкое, и слишком высокое вредны',
          'Ночь на курсе не равна восстановлению вегетатики',
        ],
        caseStudy: {
          title: 'Кардиопакет как «разрешение»',
          body: 'Статины, дезагреганты и тирзепатид в разборе не остановили атеросклероз. Пакет кардиопрепаратов меняет цифры анализов, но не механику дороги: ROS, сдвиг на эндотелии и рост медии продолжают работать. Это не «теперь можно», а вариант «уже поздно».',
        },
      },
    ],
    checkIn: {
      question: 'Почему «подстелить» статинами под себя всё же недостаточно?',
      answer:
        'Профиль липидов можно подвинуть, но ROS, липкий эндотелий, рост медии и сломанный сдвиг остаются. Автор показывает прогресс атеросклероза даже на пакете кардиопрепаратов.',
    },
  },
];

/** Compact glossary derived from the anabolic-vessels reading article. */
export const ANABOLIC_VESSELS_CONCEPTS: readonly MtorConcept[] =
  ANABOLIC_VESSELS_LESSON_GROUPS.flatMap(group =>
    group.topics.map(topic => ({
      title: topic.title,
      definition: topic.definition,
      ...(topic.pattern ? {pattern: topic.pattern} : {}),
      ...(topic.bullets ? {bullets: topic.bullets} : {}),
    })),
  );

export const THEORY_CONCEPTS = [
  {
    title: '1ПМ — одно повторение с максимальным весом',
    body: 'Максимальный вес, который ты можешь поднять в одном повторении. Используется как основа для расчёта рабочих весов: берём % от 1ПМ на каждую неделю. Реальный максимум делать не нужно — формула Эпли восстанавливает 1ПМ из отказного подхода на 4–8 повторений.',
  },
  {
    title: 'Прогрессивная перегрузка',
    body: 'Основной принцип роста мышц: нагрузка должна постепенно расти. Это может быть рост веса, объёма (кол-во подходов × повторений) или плотности тренировки. Без прогрессии нет адаптации — мышцы просто поддерживают текущую форму.',
  },
  {
    title: 'Волновая периодизация',
    body: 'Интенсивность и объём меняются волнами, а не одной прямой. Нед 1–4 вес растёт, объём падает; нед 5 — волновой откат: вес снижается, объём восстанавливается. Нед 6–8 — второй заход с более высоким пиком; так дольше прогрессируешь без перетренированности.',
  },
  {
    title: '3-дневный сплит',
    body: '3 тренировки в неделю, каждая прорабатывает разные группы. День 1 — толчок и ноги, день 2 — ноги и тяга, день 3 — плечи и ноги. Каждая мышца получает 2–3 стимула за цикл — оптимально для роста при достаточном восстановлении.',
  },
  {
    title: 'Рабочий вес vs. тестовый вес',
    body: 'Тестовый вес — вес отказного подхода (4–8 повт), из него считается 1ПМ. Рабочий вес — % от 1ПМ для каждой тренировочной недели. На 1-й неделе около 68–70% от 1ПМ, к концу цикла — 85–90%. Округляется вверх до ближайшего шага блинов на штанге (кроме гантелей — вниз).',
  },
  {
    title: 'Подтягивания — специальный режим',
    body: 'Рабочий вес = вес тела + дополнительный вес, из этой суммы рассчитывается 1ПМ. В таблице прогрессии отображается только прибавка к весу тела (+X кг на пояс). Отрицательное значение — ассистированные повторения с бандажом или на тренажёре.',
  },
  {
    title: 'Объём и цветовая индикация',
    body: 'В калькуляторе «повт итого» = подходы × повторения за тренировку (не fractional подходы на мышцу). Жёлтый (≥28) — высокий объём, серый (17–27) — средний, красный (≤16) — низкий, силовой акцент. Дозу на мышцу смотри в блоке «Объём за сессию» ниже.',
  },
  {
    title: 'Подсчёт подходов: Total, Direct, Fractional',
    body: 'Разные методы по-разному считают нагрузку: Total считает синергистам полный подход, Direct — только целевое упражнение, Fractional — синергистам 0,5. Для силы лучше предсказывает Direct, для гипертрофии — Fractional (Remmert et al., 2025).',
  },
  {
    title: 'Доза за сессию (PUOS)',
    body: 'Точка PUOS — объём за сессию, выше которого дополнительная прибавка подходов редко даёт уверенное преимущество (не вред и не потолок). Гипертрофия: ориентир около 11 fractional подходов на мышцу за сессию. Сила: около 2 direct тяжёлых подходов (≥80% 1ПМ). Недельный ориентир роста — около 31 fractional (Pelland et al.).',
  },
  {
    title: 'Изоляция и база',
    body: 'Базовые упражнения уже дают fractional-нагрузку синергистам (помощникам), поэтому изоляцию добавляй, только когда этой доли мало для роста малой группы. Для поддержания часто хватает около 1/3 от объема набора.',
  },
  {
    title: 'Формула Эпли — расчёт 1ПМ',
    body: 'В приложении используется модифицированная формула Эпли с консервативными коэффициентами (1,3/1,2/1,1). При малом числе повторений точность ниже, идеальный диапазон для теста — 5–8 повторений до отказа, результат округляется до 0,1 кг.',
  },
  {
    title: 'RPE — шкала воспринимаемой нагрузки',
    body: 'RPE (Rate of Perceived Exertion) оценивает тяжесть подхода от 1 до 10. RPE 10 = отказ, 9 = мог сделать ещё одно повторение, 8 = ещё 2 в запасе. В силовом цикле лёгкие недели идут на RPE 4–5, средние на 6–7, тяжёлые на 8–9. Никогда не нужно выходить на RPE 10 в рабочих подходах — это угнетает ЦНС и ухудшает восстановление.',
  },
  {
    title: 'Три зоны тренинга',
    body: 'Силовая зона (80–100% 1ПМ, 1–6 повт) — развитие максимальной силы, рекрутирование быстрых волокон. Зона гипертрофии (67–80% 1ПМ, 8–12 повт) — рост мышц, лучшее соотношение объём/восстановление. Зона выносливости (ниже 65% 1ПМ, 15+ повт) — локальная мышечная выносливость. Для натурального атлета приоритетна силовая зона: высокая интенсивность при умеренном объёме.',
  },
  {
    title: 'Нейромышечная адаптация',
    body: 'Первые недели прогресса — обучение нервной системы рекрутировать больше двигательных единиц одновременно. Синглы и дабли (1–2 повторения с большим весом) перед основной работой «активируют» ЦНС и повышают качество последующих подходов. Сила растёт быстрее объёма, поэтому даже на лёгкой неделе полезно сделать 1 сингл на 80% 1ПМ.',
  },
  {
    title: 'Отдых между подходами',
    body: 'При работе с тяжёлыми весами (80–90% 1ПМ и выше) отдых должен быть не менее 5 минут. Если отдыхать 2–3 минуты, утомление наложится, RPE сдвинется вверх на 1–2 пункта, и запланированная средняя нагрузка превратится в тяжёлую. Без контроля это перетренированность, поэтому при многоповторке (8–12 повт) допустимо 2–3 минуты.',
  },
  {
    title: 'Кластерные подходы (Cluster Sets)',
    body: 'Кластерный подход — это один крупный подход, внутри которого повторения разделяются короткими паузами 10–30 секунд. Вместо 6 повторений подряд ты делаешь 2+2+2 или 1+1+1+1+1. Смысл — в сохранении качества. Выше скорость штанги, чище техника, больше тяжёлых повторений в зоне 80–95% 1ПМ. Особенно полезно там, где нужны сила, мощность и стабильный двигательный паттерн.',
  },
  {
    title: 'Почему короткая пауза работает',
    body: 'При тяжёлых повторениях основная энергия идёт из системы ATP-PCr, а фосфокреатин заметно проседает уже за несколько секунд напряжённой работы. Пауза 15–30 секунд частично восстанавливает PCr и уменьшает накопление метаболитов, поэтому следующее повторение получается мощнее. В результате меньше падают сила и скорость, а нервная система не захлёбывается так быстро. Для тяжёлых подходов это часто эффективнее, чем давить до технического развала.',
  },
  {
    title: 'Скорость штанги и качество повторов',
    body: 'Когда повторения выполняются подряд, к концу подхода скорость штанги обычно резко падает, а техника начинает компенсироваться. Кластеры и rest-pause уменьшают это падение, поэтому каждое повторение остаётся ближе к исходному паттерну. Это особенно заметно в приседе, жиме и тяге, где плохая последняя пара повторений даёт мало пользы и много шумовой усталости. Если задача — развивать силу, качественное тяжёлое повторение лучше, чем любой ценой дожать число.',
  },
  {
    title: 'Кластеры vs традиционный сет',
    body: 'Обычный подход копит метаболическую усталость быстрее, поэтому последние повторения часто становятся медленными и грязными. Кластерный формат распределяет ту же работу на мини-блоки и помогает собрать больше качественных повторений на высоком % от 1ПМ. По ощущению подход может быть не легче, но его структура лучше сохраняет механику и снижает ненужный технический развал. Для гипертрофии прямой отказ иногда уместен, но в силовой работе кластеры часто практичнее.',
  },
  {
    title: 'Как программировать кластеры',
    body: 'Чаще всего кластеры имеют смысл в диапазоне 80–95% 1ПМ. На 80–85% хорошо работают схемы 3+3 или 2+2+2. На 87–92% — 2+2+1 или 1+1+1+1, а на 90–95% — качественные одиночки с короткими паузами. Внутри кластера обычно хватает 10–30 секунд отдыха, между полноценными подходами — 3–5 минут. Если паузы становятся длиннее, а повторений мало, это уже скорее одиночные подъёмы, а не кластер.',
  },
  {
    title: 'Кластеры для силы, мощности и контроля усталости',
    body: 'Мощность = сила × скорость, поэтому тяжёлое, но ещё быстрое повторение часто полезнее, чем медленное отказное. Кластерный формат помогает дольше держать высокую скорость штанги и высокий уровень нервного усилия, не превращая подход в вязкую борьбу. Это помогает накапливать объём в тяжёлой зоне без чрезмерной периферической усталости и без резкого скачка RPE. Итог простой: больше качественной силовой работы, меньше бесполезного утомления.',
  },
  {
    title: 'Если 5 повторов не идут подряд',
    body: 'Если по плану нужно 5 повторений, но уже 3-й дался тяжело, а 4–5-й грозят читингом, разумно сделать микрокластер. Схема: 3 чистых повторения, пауза 20–40 секунд, ещё 2 чистых повторения. Это лучше, чем добивать последние повторения инерцией, мостом или отрывом таза. Так сохраняется целевая механика и честная оценка рабочей нагрузки, без любого другого читинга. Такой приём особенно уместен в базовых силовых упражнениях, когда цель — сила и техника, а не любой ценой добить число. Не превращай подход в бесконечную череду микро-подходов: сделал паузу, закончил повторения, остановился.',
  },
  {
    title: 'Пример силовой схемы с кластерами',
    body: 'Для жима лёжа рабочая схема может выглядеть как 5×(2+2+2) на 85–88% 1ПМ. Пауза внутри кластера — 15–20 секунд, между подходами — 3–4 минуты. Для приседа — 4×(3+3) на 85%, для тяги — 5×(1+1+1) на 90% с короткими паузами. Такой формат помогает набрать много тяжёлых повторений без сильного падения скорости штанги. Если техника начинает разваливаться даже в кластерном формате, вес завышен.',
  },
  {
    title: 'Сухожилия — адаптация через статическую работу',
    body: 'Сухожилия адаптируются при деформации 4,5–6,5%, что соответствует тяжёлым нагрузкам (>70% 1ПМ, рабочий ориентир 85–90% при контроле техники). Многоповторка наращивает мышцы, но слабо укрепляет сухожилия — дисбаланс «сила > жёсткость» повышает травматизм. Протокол: 5×4 на 85–90% 1ПМ, 3 тренировки в неделю, изометрическое удержание 3–6 с в пике момента силы. Ориентир — время под нагрузкой (TUT) и качество удержания, а не отказ.',
  },
  {
    title: 'Деформация сухожилия — зоны риска',
    body: 'При максимальном усилии сухожилие растягивается: ниже 4,5% — недостаточный стимул для адаптации, 4,5–6,5% — рабочая зона ремоделирования, выше 9% — зона травматизма. Если сухожилие податливое (10–12% деформации), начинай примерно с 60% 1ПМ и постепенно выходи к 85–90%. Растяжка снижает жёсткость — в силовом тренинге это минус. Изометрические удержания 3–6 с в пике момента повышают жёсткость ткани.',
  },
  {
    title: 'Прогрессия — единственное условие результата',
    body: 'Без увеличения рабочих весов или объёма не работает ни объёмный, ни интенсивный подход: прогрессия — обязательное условие любого результата. Натуральный атлет должен прогрессировать каждый цикл (8 недель), даже если прирост составляет всего 2,5 кг к рабочему весу.',
  },
];

/**
 * Chapter 01 lecture — primary source. Compact BASICS_CORE is derived below.
 * Direct / Fractional / PUOS stay in FractionalVolumeSection, not as lecture topics.
 */
export const BASICS_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'load-meter',
    step: '1.1',
    title: 'Метрика нагрузки',
    lede: '1ПМ — точка отсчёта для плана: все рабочие проценты считаются от него, без него они наугад.',
    topics: [
      {
        id: '1rm',
        title: '1ПМ — одно повторение с максимальным весом',
        lecture: [
          'В плане веса задают в процентах: например, «70% на эту неделю». Но 70% — от чего? От того самого максимального веса, который ты можешь поднять.',
          'Этот максимум называют 1ПМ: вес на одно повторение с максимальной нагрузкой. От него приложение считает все рабочие проценты.',
          'Поднимать настоящий максимум в зале не нужно — это тяжело и рискованно. Достаточно отказного подхода на 4–8 повторений: из него вычисляют 1ПМ.',
          'Якорь: без оценки 1ПМ рабочие проценты только гадают, а не планируют.',
        ],
        definition:
          '1ПМ — максимальный вес на одно повторение. Это точка отсчёта для рабочих процентов, а не конкурс на каждой тренировке.',
        pattern: 'тест 4–8 повт → оценка 1ПМ → рабочий вес = % от 1ПМ',
        bullets: [
          'Делать настоящий максимум на тренировке не обязательно',
          '1ПМ вычисляют из отказного подхода на 4–8 повторений',
        ],
        caseStudy: {
          title: 'Вечная охота за максимумом',
          body: 'Если каждую неделю выжимать максимум на 1–2 повторения, оценка 1ПМ прыгает: сегодня усталость, завтра свежесть. Отсюда скачут рабочие проценты, а восстановление страдает от предельных подходов. Тест на 4–8 повторений даёт ровную оценку неделя к неделе.',
        },
      },
      {
        id: 'epley',
        title: 'Формула Эпли',
        lecture: [
          'Приложение не угадывает 1ПМ «на глаз», оно считает его по модифицированной формуле Эпли.',
          'Это стандартная формула: по весу и числу повторений отказного подхода она предсказывает результат на одно повторение. Коэффициенты в приложении намеренно занижены — 1,3 / 1,2 / 1,1, чтобы рабочие веса не завышались.',
          'Ступени привязаны к длине теста: до 5 повторений — 1,3, окно 5–8 — 1,2, дальше 8 — снова осторожнее, 1,1.',
          'Лучшее окно для теста — 5–8 повторений до отказа. На 1–4 повторениях точность падает, свыше 8 — оценка получается ещё заниженнее.',
          'Результат округляют до 0,1 кг — этого достаточно для шага блинов на штанге, без ложной точности.',
        ],
        definition:
          'В приложении — модифицированная формула Эпли с консервативными коэффициентами 1,3 / 1,2 / 1,1; лучший тест — 5–8 повторений до отказа.',
        pattern: 'мало повторов (<5) → ниже точность',
        bullets: [
          'Результат округляют до 0,1 кг',
          'Не гонись за «красивым» максимумом на 1–2 повторения — это не улучшает оценку',
        ],
      },
      {
        id: 'weights',
        title: 'Рабочий вес vs тестовый вес',
        lecture: [
          'Тестовый вес — это отказной подход (4–8 повторений), из которого вычисляют 1ПМ. Это отдельная проверка, а не обычная тренировка.',
          'Рабочий вес — процент от 1ПМ на конкретную неделю цикла. В начале цикла ориентир около 68–70%, к концу — 85–90%.',
          'Вычисленный вес округляют до реального: на штанге — вверх, до шага блинов, с гантелями — вниз. Так рабочий вес не перескакивает безопасный запас.',
        ],
        definition:
          'Тестовый вес — отказной подход для оценки 1ПМ, рабочий — процент от 1ПМ на конкретную неделю.',
        pattern: 'старт ~68–70% → к пику ~85–90%',
        bullets: [
          'Округление: штанга — вверх к шагу блинов, гантели — вниз',
          'Не путай тест и обычную тренировку',
        ],
        callout: {
          value: '68–70% → 85–90%',
          caption: 'Старт цикла и пик рабочих процентов от оценённого 1ПМ.',
        },
      },
    ],
    checkIn: {
      question:
        'Нужно ли делать настоящий максимум на одно повторение, чтобы пользоваться процентами?',
      answer:
        'Нет. Достаточно отказного подхода на 4–8 повторений — формула Эпли вычислит 1ПМ из него. А без оценки 1ПМ проценты задавать неоткуда.',
    },
  },
  {
    id: 'progression',
    step: '1.2',
    title: 'Прогрессия',
    lede: 'Нагрузка должна расти, чтобы мышцы росли, — это прогрессивная перегрузка. Но растёт она волнами: за подъёмом следует откат — неделя полегче. Гнаться за прибавкой каждую неделю не нужно.',
    topics: [
      {
        id: 'overload',
        title: 'Прогрессивная перегрузка',
        lecture: [
          'Пока нагрузка не меняется, мышца сохраняет то, что уже есть. Чтобы мышца росла, нагрузку нужно постепенно увеличивать.',
          'Увеличивать можно по-разному: вес на снаряде, объём (подходы × повторения) или плотность — меньше пауза при том же объёме.',
          'Прибавка может быть маленькой: плюс 2,5 кг за весь цикл — уже прогрессия. Добавлять каждую неделю не обязательно.',
          'Без прогрессии план поддерживает текущую форму, а не строит новую.',
        ],
        definition:
          'Чтобы мышцы росли, нагрузка должна постепенно расти: вес, объём или плотность тренировки.',
        pattern: 'без прогрессии → только поддержка формы',
        bullets: [
          'Рост веса, подходов × повторений или плотности',
          'Даже +2,5 кг за цикл — уже прогрессия',
        ],
        callout: {
          value: '+2,5 кг',
          caption: 'За цикл этого достаточно, чтобы назвать нагрузку прогрессией, а не топтанием.',
        },
        chapterLink: {
          chapterId: 'mtor',
          principle: 'механический вход',
          context: 'Перегрузка на штанге — один из трёх входов к mTORC1, не единственный рычаг.',
        },
      },
      {
        id: 'wave',
        title: 'Волновая периодизация',
        lecture: [
          'Если каждую неделю только добавлять вес, рано или поздно упрёшься в стену. Поэтому нагрузку ведут волной: подъём — спад — новый подъём.',
          'Недели 1–4 вес растёт, объём (число подходов) понемногу падает. Неделя 5 — откат: вес снижается, объём возвращается.',
          'Недели 6–8 — второй заход, и пик в нём выше первого. Так прогресс держится дольше и без перетренированности.',
          'Якорь: откат — это шаг к новому пику; прогресс при этом сохраняется.',
        ],
        definition: 'Интенсивность и объём меняются волнами, а не растут линейно до упора.',
        pattern: 'нед 1–4 вверх · нед 5 откат · нед 6–8 выше пик',
        bullets: [
          'Откат даёт восстановление, а не «потерю прогресса»',
          'Дольше держит прогресс без перетренированности',
        ],
        caseStudy: {
          title: 'Линейный рост без недели 5',
          body: 'Если каждую неделю только добавлять вес и никогда не откатываться, усталость копится: подходы упираются в отказ, техника разваливается. Неделя 5 с пониженным весом нужна для этого: она даёт второму заходу выйти на более высокий пик.',
        },
      },
    ],
    checkIn: {
      question: 'Откат на неделе 5 означает потерю всего прогресса?',
      answer:
        'Нет. На неделе 5 вес снижается, а объём возвращается — тело восстанавливается. Тогда второй заход, недели 6–8, выходит на более высокий пик.',
    },
  },
  {
    id: 'week-in-app',
    step: '1.3',
    title: 'Неделя в приложении',
    lede: 'Этот раздел о том, как план устроен в приложении: сплит недели, особый подсчёт у подтягиваний и цвет объёма. Цвет показывает объём всей тренировки, а не дозу на отдельную мышцу.',
    topics: [
      {
        id: 'split',
        title: '3-дневный сплит',
        lecture: [
          'В плане три тренировки в неделю, и каждая нагружает сразу несколько групп, а не «день груди до отказа».',
          'День 1 — толчок и ноги, день 2 — ноги и тяга, день 3 — плечи и ноги.',
          'Каждая мышца получает 2–3 стимула за цикл. При наличии восстановления этого достаточно для роста.',
          'Лучше три дня по 2–3 стимула, чем один день до отказа.',
        ],
        definition:
          'Три тренировки в неделю на разные акценты: так каждая мышца получает 2–3 стимула за цикл.',
        pattern: 'День 1 толчок+ноги · День 2 ноги+тяга · День 3 плечи+ноги',
        bullets: [
          'Частота за цикл вместо одного дня на группу',
          'Восстановление между стимулами — часть плана',
        ],
        caseStudy: {
          title: 'Четвёртый день «для скорости»',
          body: 'Четвёртая тренировка выглядит как ускорение прогресса. Но если восстановление не поспевает, уже к третьей неделе падает качество рабочих подходов. Три дня — расчёт: каждая мышца получает 2–3 стимула за цикл и успевает восстановиться.',
        },
      },
      {
        id: 'pullups',
        title: 'Подтягивания — специальный режим',
        lecture: [
          'У подтягиваний свой подсчёт веса: рабочий вес = вес тела плюс прибавка на поясе. Грифа, как в жиме, здесь нет.',
          '1ПМ вычисляется из этой суммы. В таблице прогрессии показывается только прибавка — например, «+X кг к весу тела».',
          'Пример модели: тело 80, прибавка −10 (резина или тренажёр) — расчёт идёт от 70.',
          'Минус означает помощь: резина или тренажёр часть веса забирает на себя.',
          'Отрицательная прибавка — ассистированные повторения. Это нормальный старт, а не ошибка ввода.',
          'Прогресс виден прямо по прибавке: минус уменьшается, затем ноль, затем плюс. Пересчитывать всё в «вес на грифе» не нужно.',
        ],
        definition:
          'Рабочий вес = вес тела + прибавка, в таблице прогрессии видно именно прибавку к телу.',
        pattern: '1ПМ из (тело + доп) · ассист = отрицательная прибавка',
        bullets: [
          'На поясе показывают +X кг, не полный вес на грифе',
          'Ассистированные повторения — нормальный старт',
        ],
      },
      {
        id: 'volume-colors',
        title: 'Объём и цветовая индикация',
        lecture: [
          'В калькуляторе «повт итого» — это подходы × повторения за тренировку. Цвет рядом — быстрая подсказка по объёму всей сессии.',
          'Границы цвета: жёлтый (28 и больше) — высокий объём, серый (17–27) — средний, красный (16 и меньше) — низкий, силовой акцент.',
          'Нагрузку на конкретную мышцу приложение считает отдельно — через Direct и Fractional. Это блок ниже, цветом сессии он не считается.',
          'Якорь: цвет сессии ≠ доза на мышцу, он показывает только объём тренировки.',
        ],
        definition:
          'В калькуляторе «повт итого» = подходы × повторения за тренировку, это не fractional подходы на мышцу.',
        pattern: 'жёлтый ≥28 · серый 17–27 · красный ≤16',
        bullets: [
          'Цвет — быстрый ориентир по объёму сессии',
          'Доза на мышцу: Direct / Fractional ниже в этой главе',
        ],
      },
    ],
    checkIn: {
      question: 'Жёлтый цвет «повт итого» значит, что мышца уже получила дозу?',
      answer:
        'Нет. Цвет показывает объём всей тренировки — подходы × повторения. Дозу на конкретную мышцу приложение считает отдельно: через Direct и Fractional.',
    },
  },
  {
    id: 'effort',
    step: '1.4',
    title: 'Усилие',
    lede: 'RPE — шкала усилия: она показывает, насколько тяжело дался подход. В рабочих подходах цикла до отказа не доходят.',
    topics: [
      {
        id: 'rpe',
        title: 'RPE — шкала усилия',
        lecture: [
          'Один и тот же вес в разные дни ощущается по-разному — цифра на снаряде сама об этом не говорит. Для этого есть шкала усилия RPE от 1 до 10.',
          'RPE — это сколько повторений ещё оставалось в запасе. RPE 10 — отказ: больше повторений сделать нельзя.',
          'RPE 9 — в запасе примерно одно повторение, RPE 8 — примерно два. В силовом цикле лёгкие недели идут на 4–5, средние на 6–7, тяжёлые на 8–9.',
          'Рабочие подходы не ставят на 10: постоянный отказ бьёт по ЦНС и замедляет восстановление. Полная таблица шкалы — в главе 05.',
        ],
        definition:
          'RPE от 1 до 10: насколько тяжело был подход. RPE 10 — отказ, 9 — ещё одно повторение в запасе.',
        pattern: 'лёгкие 4–5 · средние 6–7 · тяжёлые 8–9 · не RPE 10 в рабочих',
        bullets: [
          'Рабочие подходы без постоянного отказа берегут ЦНС',
          'Полная шкала — в главе 05',
        ],
        chapterLink: {
          chapterId: 'specs',
          principle: 'шкала RPE',
          context: 'Таблица усилия и процентов — в спецификациях, не дублируется здесь.',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли доводить рабочие подходы до RPE 10?',
      answer:
        'Нет. В силовом цикле рабочие подходы стоят на 8–9. Постоянный отказ бьёт по ЦНС и восстановлению. Полная шкала — в главе 05.',
    },
  },
];

type BasicsLessonItem = {
  id: string;
  title: string;
  definition: string;
  pattern?: string;
  bullets?: readonly string[];
};

/** Compact glossary derived from the chapter 01 lecture. */
export const BASICS_CORE: readonly BasicsLessonItem[] = BASICS_LESSON_GROUPS.flatMap(group =>
  group.topics.map(topic => ({
    id: topic.id,
    title: topic.title,
    definition: topic.definition,
    ...(topic.pattern ? {pattern: topic.pattern} : {}),
    ...(topic.bullets ? {bullets: topic.bullets} : {}),
  })),
);

/**
 * Mechanics chapter cards — textbook shape matching mTOR / special methods.
 * Why: horizontal carousel truncated copy; vertical elevated cards scan top→bottom.
 */
export const MECHANICAL_CONCEPTS = [
  {
    id: 'formula',
    title: 'Главная формула',
    definition:
      'Максимальная сила = способность мышц производить усилие × способность техники выгодно реализовать это усилие.',
    pattern: 'мышцы × техника = результат на штанге',
    bullets: [
      'Два человека с одинаковыми мышцами покажут разный результат при разной механике',
      'Слабое упражнение часто значит невыгодные рычаги, а не «слабые мышцы»',
    ],
  },
  {
    id: 'torque',
    title: 'Крутящий момент',
    definition:
      'Упражнение тяжёлое не потому что «вес большой», а потому что вес создаёт неудобный момент в конкретной позиции.',
    pattern: 'дальше от оси сустава → больше момент → тяжелее удержать',
    bullets: [
      'В одной точке амплитуды легко, в другой — мёртвая точка',
      'Оценивай позицию и рычаг, а не только цифру на грифе',
    ],
  },
  {
    id: 'moments',
    title: 'Внешний и внутренний момент',
    definition:
      'Внешний момент создаёт штанга и гравитация — «давление задачи». Внутренний момент создают мышцы и сухожилия — ответ тела.',
    pattern: 'движение возможно, пока внутренний момент уравновешивает внешний',
    bullets: [
      'Когда внешний момент слишком велик → мёртвая точка или технический развал',
      'Техника и позиция меняют внешний момент без смены веса на грифе',
    ],
  },
  {
    id: 'anthropometry',
    title: 'Антропометрия',
    definition:
      'Длина рук, бёдер, голеней, торса и ширина таза меняют рычаги в каждом упражнении. Идеального тела для всего нет.',
    pattern: 'одна антропометрия — присед · другая — тяга · третья — жим',
    bullets: [
      'Это вопрос механики, а не мотивации',
      'Копировать чужую технику без учёта пропорций — типичная ошибка',
    ],
  },
  {
    id: 'squat',
    title: 'Присед: длина бедра',
    definition:
      'Длина бедра сильнее всего задаёт траекторию: куда уходит таз, какой наклон корпуса и сколько нагрузки получает задняя цепь.',
    pattern: 'длинные бёдра → таз назад + наклон · короткие бёдра / длинный торс → вертикальнее',
    bullets: [
      'При длинных бёдрах выше нагрузка на спину и заднюю цепь',
      'Не копируй технику человека с другими пропорциями',
    ],
  },
  {
    id: 'bench',
    title: 'Жим лёжа: руки и мост',
    definition:
      'Длина рук задаёт путь штанги. Короткие руки — меньше амплитуда и выгоднее механика; длинные — длиннее путь и ярче слабые точки.',
    pattern: 'мост + лопатки + хват сокращают реальную амплитуду',
    bullets: [
      'При длинных руках мост и положение лопаток критичны',
      'Хват тоже часть механики, не только «удобства»',
    ],
  },
  {
    id: 'deadlift',
    title: 'Становая: руки решают',
    definition:
      'Длинные руки укорачивают путь штанги и облегчают старт в классике. Длинные ноги при коротких руках усложняют сильную стартовую позицию.',
    pattern: 'длинные руки → короче путь · сумо — опция под таз и ноги',
    bullets: [
      'Сумо может резко улучшить механику при подходящей антропометрии',
      'Сложный старт чаще про рычаги, чем про «слабую спину»',
    ],
  },
  {
    id: 'no-universal',
    title: 'Нет универсальной техники',
    definition:
      'Принципы общие: контроль, устойчивость, безопасная траектория, эффективная передача силы. Реализация у всех разная.',
    pattern: 'правильная техника = выгодная твоим пропорциям',
    bullets: [
      'Меняются стойка, разворот стоп, высота штанги, хват, наклон корпуса',
      'Красиво на видео чемпиона ≠ выгодно тебе',
    ],
  },
  {
    id: 'mistakes',
    title: 'Частые ошибки',
    definition:
      'Чаще всего ломает прогресс не «мало старания», а неверная модель техники и рычагов.',
    bullets: [
      'Думать, что техника должна выглядеть одинаково у всех',
      'Путать красивую технику и выгодную',
      'Считать, что слабое упражнение = слабые мышцы',
      'Копировать чужую механику без учёта антропометрии',
      'Оценивать подход только по ощущениям в мышцах, а не по рычагам и моментам',
    ],
  },
] as const;

/**
 * Chapter 08 lecture — why levers beat effort. MECHANICAL_CONCEPTS cards stay the interactive;
 * do not re-lecture squat / bench / deadlift rows.
 */
export const MECHANICS_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'levers-not-effort',
    step: '8.1',
    title: 'Рычаги, не старание',
    lede: 'Результат на грифе — мышцы и техника вместе, а слабое упражнение чаще про невыгодный рычаг, не про «мало старания».',
    topics: [
      {
        id: 'muscle-times-technique',
        title: 'Мышцы × техника',
        lecture: [
          'Два человека с одинаковой силой мышц могут поднять разный вес. Разница в том, как усилие доходит до грифа.',
          'Максимальная сила здесь — способность мышц производить усилие, умноженная на способность техники выгодно это усилие реализовать.',
          'Если упражнение «не идёт», сначала смотри рычаг и позицию, а не вини мышцы. Якорь: механика решает, а не сила желания.',
          'Порядок факторов силы — в главе 09; здесь только почему цифра на грифе врёт без выгодной техники.',
        ],
        definition:
          'Максимальная сила = способность мышц производить усилие × способность техники выгодно реализовать это усилие.',
        pattern: 'мышцы × техника = результат на штанге',
        bullets: [
          'Одинаковые мышцы при разной механике дают разный результат',
          'Слабое упражнение часто значит невыгодные рычаги, а не слабые мышцы',
        ],
        callout: {
          value: 'мышцы × техника',
          caption: 'Два входа в цифру на грифе. Старание без выгодного рычага не чинит формулу.',
        },
        caseStudy: {
          title: 'Одинаковые мышцы, разный вес',
          body: 'Два атлета с близкой силой мышц, у одного позиция собирает усилие к грифу, у другого рычаг «съедает» тот же вес. Разница в механике, а не в мотивации старания.',
        },
        chapterLink: {
          chapterId: 'strength',
          principle: 'порядок факторов',
          context: 'Что поднимать первым в формуле силы — глава 09, не повтор карты механики.',
        },
      },
    ],
    checkIn: {
      question: 'Если упражнение слабое, значит ли это, что мышцы слабые?',
      answer:
        'Нет — часто дело в невыгодных рычагах, ведь мышцы × техника = результат, и механика решает, а не сила желания.',
    },
  },
  {
    id: 'moment-not-number',
    step: '8.2',
    title: 'Момент, не цифра',
    lede: 'Тяжесть подхода — от момента в конкретной позиции, не от числа на блинах.',
    topics: [
      {
        id: 'torque-position',
        title: 'Момент в позиции',
        lecture: [
          'Вес на грифе один и тот же по всей амплитуде. Ощущение тяжести — нет: в одной точке легко, в другой — мёртвая.',
          'Упражнение тяжёлое не потому что «вес большой», а потому что вес создаёт неудобный момент в этой позиции.',
          'Чем дальше груз от оси сустава, тем больше момент и тем тяжелее удержать. Якорь: цифра на грифе ≠ момент в суставе, это только нагрузка.',
          'Карты ниже разбирают момент по упражнениям, а лекция не пересказывает каждую точку амплитуды.',
        ],
        definition:
          'Тяжесть — от крутящего момента в позиции: дальше от оси сустава → больше момент → тяжелее удержать. Цифра на грифе сама по себе этого не показывает.',
        pattern: 'дальше от оси сустава → больше момент → тяжелее удержать',
        bullets: [
          'В одной точке амплитуды легко, в другой — мёртвая точка',
          'Смотри позицию и рычаг, не только килограммы',
        ],
        callout: {
          value: 'дальше от оси → тяжелее',
          caption: 'Момент растёт с плечом рычага. Не путать с изометрией сухожилия из главы 06.',
        },
      },
    ],
    checkIn: {
      question: 'Достаточно ли смотреть вес на грифе, чтобы понять, почему подход тяжёлый?',
      answer:
        'Нет — цифра на грифе ≠ момент в суставе: тяжесть идёт от момента в позиции, не от числа на блинах.',
    },
  },
  {
    id: 'external-internal',
    step: '8.3',
    title: 'Внешний и внутренний',
    lede: 'Штанга ставит задачу, мышцы и сухожилия отвечают — гриф движется, пока ответ уравновешивает давление.',
    topics: [
      {
        id: 'two-moments',
        title: 'Задача и ответ',
        lecture: [
          'Внешний момент создают штанга и гравитация — это давление задачи, а внутренний создают мышцы и сухожилия — ответ тела.',
          'Гриф движется, пока внутренний момент уравновешивает внешний; если внешний слишком велик, это мёртвая точка или технический развал.',
          'Техника и позиция меняют внешний момент без смены веса на грифе: тот же блин, другая задача.',
          'Это не окно деформации сухожилия: здесь момент — про рычаг в упражнении, не про процент растяжения ткани.',
        ],
        definition:
          'Внешний момент создаёт штанга и гравитация, внутренний — мышцы и сухожилия; пока внутренний уравновешивает внешний, гриф движется.',
        pattern: 'движение возможно, пока внутренний момент уравновешивает внешний',
        bullets: [
          'Слишком большой внешний момент → мёртвая точка или развал техники',
          'Позиция меняет внешний момент без смены веса',
        ],
      },
    ],
    checkIn: {
      question: 'Можно ли облегчить подход без смены блинов на грифе?',
      answer:
        'Да — техника и позиция меняют внешний момент, и гриф движется, пока внутренний момент уравновешивает внешний.',
    },
  },
  {
    id: 'own-levers',
    step: '8.4',
    title: 'Свои рычаги',
    lede: 'Длина сегментов задаёт рычаги: универсальной картинки техники нет, а выгодная та, что подходит твоим пропорциям.',
    topics: [
      {
        id: 'anthropometry',
        title: 'Пропорции, не копия',
        lecture: [
          'Длина рук, бёдер, голеней, торса и ширина таза меняют рычаги в каждом упражнении, и идеального тела для всего нет.',
          'Один набор пропорций выигрывает в одном подъёме, другой — в другом. Это механика, не мотивация и не «неправильный характер».',
          'Принципы общие: контроль, устойчивость, безопасная траектория, а реализация у всех разная. Якорь: чужая техника всегда строится на чужих рычагах.',
          'Как длина сегмента ломает конкретный подъём — на картах ниже. Лекция не пересказывает присед, жим и тягу построчно.',
        ],
        definition:
          'Антропометрия задаёт рычаги, и правильная техника — выгодная твоим пропорциям, а не копия чемпиона.',
        pattern: 'правильная техника = выгодная твоим пропорциям',
        bullets: [
          'Нет одной картинки техники на всех',
          'Копировать чужие пропорции — типичная ошибка; разбор подъёмов на картах ниже',
        ],
        caseStudy: {
          title: 'Техника с видео чемпиона',
          body: 'Красивый ролик с чужими рычагами: стойка, хват и наклон копируются один в один. Вес «не идёт» не потому что мало старания, а потому что рычаги чужие.',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли копировать технику чемпиона, чтобы механика «заработала»?',
      answer:
        'Нет — чужая техника всегда строится на чужих рычагах: выгодная подходит твоим пропорциям, не чужому видео.',
    },
  },
];

/**
 * Chapter 09 lecture — order of strength factors. StrengthFormulaSection stays the interactive;
 * do not re-lecture pyramid chips, wave weeks, warmup, or science cards.
 */
export const STRENGTH_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'system-not-pile',
    step: '9.1',
    title: 'Система, не куча',
    lede: 'Сила растёт, когда тяжёлая работа в целевом упражнении идёт регулярно, а усталость не успевает накопиться.',
    topics: [
      {
        id: 'five-terms',
        title: 'Пять членов, один минус',
        lecture: [
          'Силу не собирают «ещё подходами»: это система — что тренируешь, как часто тяжело касаешься, чем восстанавливаешься, насколько чисты повторения.',
          'Четыре плюса умножаются — специфичность, тяжёлые экспозиции, восстановление, качество повторений; пятый член, лишняя усталость, вычитается.',
          'Если один плюс выпал, произведение слабеет; если минус раздулся, пик силы падает даже при большом объёме.',
          'Качество повторения уже разобрано рычагами главы 08, здесь — порядок факторов, а не антропометрия приседа.',
        ],
        definition:
          'Сила растёт, когда тяжёлая специфичная практика идёт чаще, чем накапливается лишняя усталость; формула: четыре плюса ×, усталость −.',
        pattern: 'специфичность × тяжесть × восстановление × качество − усталость',
        bullets: [
          'Не «добавить ещё подходов», а удержать плюсы и урезать минус',
          'Подсказки каждого члена и чипы — на виджете ниже',
        ],
        chapterLink: {
          chapterId: 'mechanics',
          principle: 'качество повторов',
          context:
            'Рычаг и позиция уже в главе 08. Здесь они входят в формулу как качество, не как разбор приседа.',
        },
      },
    ],
    checkIn: {
      question: 'Достаточно ли набрать больше подходов, чтобы сила выросла?',
      answer:
        'Нет — это система: четыре плюса умножаются, усталость вычитается, и куча объёма при раздутом минусе пик не поднимает.',
    },
  },
  {
    id: 'specificity-first',
    step: '9.2',
    title: 'Сначала специфичность',
    lede: 'Сначала то упражнение, в котором хочешь стать сильнее, потом регулярные касания 80–90% без постоянного отказа.',
    topics: [
      {
        id: 'key-lifts',
        title: 'Основные движения',
        lecture: [
          'Перенос выше, когда совпадают паттерн, амплитуда и тип усилия. Качай то, что хочешь улучшить — не соседнее «похожее».',
          'На цикл хватает 1–2 основных упражнения с частотой 2–3 касания в неделю в зоне 80–90% 1ПМ, без постоянного отказа.',
          'Якорь: сначала специфичность, потом тяжесть, а не объём ради объёма. Пирамида ниже — полки S–F: что двигать первым, что позже, что не трогать в этом цикле.',
        ],
        definition:
          'Сила специфична: 1–2 основных упражнения на цикл и 2–3 касания в неделю в зоне 80–90% 1ПМ без постоянного отказа.',
        pattern: '1–2 движения · 2–3 касания/нед · 80–90% · не отказ каждый сет',
        bullets: [
          'Без специфичности остальное даёт мало отдачи',
          'Полная пирамида S–F — интерактив ниже',
        ],
        callout: {
          value: '80–90% · 2–3×/нед',
          caption: 'Рабочие касания основных упражнений. Не отказ в каждом подходе.',
        },
      },
    ],
    checkIn: {
      question: 'Можно ли качать «похожее» упражнение вместо того, в котором нужен результат?',
      answer:
        'Слабо — сначала специфичность, потом тяжесть: перенос выше, когда совпадают паттерн и усилие.',
    },
  },
  {
    id: 'wave-not-line',
    step: '9.3',
    title: 'Волна, не прямая',
    lede: 'Нагрузку ведут волной — накопление, интенсификация, откат, пик, а прямая вверх только копит усталость.',
    topics: [
      {
        id: 'four-phases',
        title: 'Четыре фазы',
        lecture: [
          'Логика цикла здесь такая: накопление, затем интенсификация, откат, пик. Это не «каждую неделю плюс два с половиной».',
          'Прямая без отката раздувает минус формулы: качество падает, отказ становится нормой, пик не приходит.',
          'Недели, схемы и стоп-правила стоят на волне виджета, и лекция не пересказывает каждую неделю.',
        ],
        definition:
          'Волна силы: накопление, интенсификация, откат и пик, а прямой рост без отката копит лишнюю усталость.',
        pattern: 'накопление → интенсификация → откат → пик',
        bullets: ['Откат — часть системы, не потеря', 'Схемы недель — на виджете'],
        caseStudy: {
          title: 'Гонка без отката',
          body: 'Каждую неделю только добавлять вес, и к середине цикла отказ становится нормой, а техника плывёт. Минус формулы вырос — пика нет, хотя «старались линейно».',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли растить вес каждую неделю без отката, чтобы волна «работала»?',
      answer:
        'Нет — волна это накопление, интенсификация, откат и пик, а прямая без отката копит усталость и крадёт пик.',
    },
  },
  {
    id: 'fatigue-subtracts',
    step: '9.4',
    title: 'Усталость вычитается',
    lede: 'Отказ в каждом подходе и короткий отдых съедают пиковую силу, а отдых от 5 минут сохраняет качество усилия.',
    topics: [
      {
        id: 'excess-fatigue',
        title: 'Минус формулы',
        lecture: [
          'Лишняя усталость — не «честная работа», а вычитание из силы. Отказ в каждом подходе, короткий отдых и лишние спецметоды крадут пик.',
          'Якорь: усталость вычитается; отказ в каждом подходе крадёт пик.',
          'Между тяжёлыми подходами пауза не короче пяти минут. Сон 7–9 часов держит качество; без него плюс «восстановление» в формуле пустой.',
          'Разминка и научные карточки остаются на виджете, а сессионные спецметоды разбирает глава 10, не эта.',
        ],
        definition:
          'Лишняя усталость вычитается из силы: отказ в каждом подходе и короткий отдых крадут пик. На 80–90% пауза 5+ минут, сон 7–9 часов.',
        pattern: 'отказ каждый сет / короткий отдых → усталость − → пик ниже',
        bullets: [
          'Сначала выдержать паузу 5+, потом верить тяжести подхода',
          'Разминка и science — на виджете ниже',
        ],
        callout: {
          value: 'усталость −',
          caption: 'Пятый член формулы. Его раздувают отказ и короткий отдых, не «мало подходов».',
        },
        caseStudy: {
          title: 'Отказ в каждом сете',
          body: 'Все рабочие подходы до отказа, паузы две минуты на 85%. На бумаге «тяжёлая работа», но по формуле минус съел плюсы: пика нет, только шум восстановления.',
        },
      },
    ],
    checkIn: {
      question: 'Нужен ли отказ в каждом сете, чтобы формула силы «считалась»?',
      answer:
        'Нет — отказ в каждом подходе крадёт пик, усталость вычитается, и на 80–90% нужна пауза 5+ минут.',
    },
  },
];

/**
 * Tendons chapter — isometric / static holds as the core adaptation stimulus.
 * Shape matches RevealTimeline: definition → pattern → practice bullets.
 */
export const TENDON_PROTOCOL_CONCEPTS = [
  {
    id: 'isometric-hold',
    title: 'Изометрическое удержание',
    definition:
      'Статическая работа: сустав почти не двигается; усилие удерживается в позиции пикового момента силы. Именно удержание на тяжёлой нагрузке даёт сухожилию рабочую деформацию для ремоделирования.',
    pattern: 'тяжёлый вес → пик момента → удержание 3–6 с → качество, не отказ',
    bullets: [
      'Цель — жёсткость и прочность сухожилия, а не «добить» мышцы до отказа',
      'Держи 3–6 секунд в самой тяжёлой точке амплитуды, где момент максимален',
      'Если техника плывёт или позиция не стабильна — вес завышен',
    ],
  },
  {
    id: 'intensity',
    title: 'Высокая интенсивность',
    definition:
      'Для входа в зону адаптации сухожилия нужна высокая интенсивность: тяжёлые веса при полном контроле каждого повторения.',
    pattern: '85–90% 1ПМ · ориентир входа >70% 1ПМ',
    bullets: [
      'Ниже порога тяжёлой работы стимул для сухожилия обычно недостаточен',
      'Выбирай вес, который ещё можно удержать статически без читинга',
      'Контроль, а не рекорд: нестабильная изометрия не считается качественным стимулом',
    ],
  },
  {
    id: 'volume',
    title: 'Низкий объём',
    definition:
      'Сухожильный протокол — низкий объём и высокое качество: мало повторений в подходе, достаточно подходов для дозы удержаний.',
    pattern: '5×4 · много подходов × мало повторений',
    bullets: [
      'Каждое повторение заканчивается удержанием 3–6 с в пике момента',
      'Не разгоняй объём многоповторкой — она растит мышцу, но слабо грузит сухожилие',
      'Если качество удержания падает — сократи число подходов, а не «добивай»',
    ],
  },
  {
    id: 'tut',
    title: 'Время под нагрузкой',
    definition:
      'Рабочий ориентир — время под нагрузкой (TUT) в изометрии: суммарная длительность удержаний в пике момента, а не число отказных повторений.',
    pattern: 'удержание 3–6 с × каждое качественное повторение',
    bullets: [
      'Короче около 3 с — малое накопление стимула на удержание',
      'Дольше около 6 с на том же весе часто ломает контроль и технику',
      'Считай успешным повторение с честным удержанием, а не с дрожащим «почти»',
    ],
  },
  {
    id: 'frequency',
    title: 'Частота',
    definition:
      'Сухожильная ткань адаптируется медленнее мышцы: нужна регулярная доза тяжёлых удержаний и паузы на восстановление.',
    pattern: '≈3 раза в неделю · сессия → восстановление → сессия',
    bullets: [
      'Три сессии в неделю — рабочий ориентир дозы без ежедневной перегрузки',
      'Боль в сухожилии или падение контроля — сигнал снизить объём или частоту',
      'Не копируй мышечный high-volume сплит один в один на сухожильный протокол',
    ],
  },
] as const;

/**
 * Chapter 06 lecture — why tendon tissue needs a strain window.
 * PullQuote + TENDON_PROTOCOL_CONCEPTS cards stay the interactive; do not re-lecture each card.
 */
export const TENDONS_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'two-tissues',
    step: '6.1',
    title: 'Две ткани',
    lede: 'Мышца набирает силу быстрее, чем сухожилие набирает жёсткость. Объём для одной ткани не чинит другую.',
    topics: [
      {
        id: 'muscle-ahead',
        title: 'Мышца обгоняет сухожилие',
        lecture: [
          'Силу легко нарастить многоповторкой: мышца отвечает на объём быстрее. Сухожилие — другая ткань и другой срок.',
          'Если сила ушла вперёд, а жёсткость каната отстаёт, нагрузка на связку растёт. Дисбаланс «сила больше жёсткости» повышает травматизм — не потому что «мало подходов», а потому что ткани не совпали.',
          'Якорь: мышца растёт быстрее сухожилия. Протокол ниже не качает объём мышцы — он держит сухожилие в рабочем окне.',
          'Карточки дозы не дублируются лекцией: здесь только зачем две ткани, не схема 5×4 построчно.',
        ],
        definition:
          'Мышца адаптируется быстрее сухожилия. Дисбаланс сила > жёсткость повышает риск травмы, даже если объём «для гипертрофии» выглядит достаточным.',
        pattern: 'сила мышцы впереди → жёсткость сухожилия отстаёт → риск',
        bullets: [
          'Объём для гипертрофии слабо укрепляет сухожилие',
          'Пять карт протокола ниже — доза, не второй конспект этой секции',
        ],
        caseStudy: {
          title: 'Только многоповторка',
          body: 'Недели по 12–15 повторений растят мышцу. Сухожилие почти не входит в окно деформации. Сила на грифе растёт, канат остаётся податливым — типичный разрыв темпов двух тканей.',
        },
      },
    ],
    checkIn: {
      question: 'Если мышца растёт на объёме, достаточно ли той же многоповторки сухожилию?',
      answer:
        'Нет. Мышца растёт быстрее сухожилия. Объём для гипертрофии слабо грузит сухожилие и оставляет жёсткость позади силы.',
    },
  },
  {
    id: 'strain-window',
    step: '6.2',
    title: 'Окно деформации',
    lede: 'Сухожилие ремоделируется в узкой полосе растяжения. Ниже — нет стимула, выше — зона травмы.',
    topics: [
      {
        id: 'three-strain-zones',
        title: 'Три зоны растяжения',
        lecture: [
          'При максимальном усилии сухожилие немного удлиняется. Это не «растяжка на коврике», а рабочая деформация ткани под нагрузкой.',
          'Ниже примерно 4,5% стимула для ремоделирования мало. Полоса 4,5–6,5% — рабочее окно. Около 9% и выше — зона травматизма, не «ещё жёстче».',
          'Если сухожилие податливое — порядка 10–12% деформации — старт не с тяжёлого процента. Ориентир входа — около 60% 1ПМ, затем выход к 85–90%.',
          'Якорь: окно 4,5–6,5%, не отказ. Крупная цифра окна — на фигуре ниже, не вторым абзацем той же подписи.',
        ],
        definition:
          'Зоны деформации: ниже 4,5% — слабый стимул, 4,5–6,5% — ремоделирование, около 9% и выше — риск травмы. Податливое сухожилие (10–12%) начинают с около 60% 1ПМ.',
        pattern: '<4,5% мало · 4,5–6,5% окно · ~9% травма',
        bullets: [
          'Фигура окна 4,5–6,5% ниже — интерактив, а не дубликат подписи',
          'Податливая ткань: ~60% → затем 85–90%, не сразу пик',
        ],
        callout: {
          value: '4,5–6,5%',
          caption: 'Рабочее окно ремоделирования. Не отказный повтор и не зона ~9%.',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли тянуть сухожилие сильнее 6,5%, чтобы «точно адаптировать»?',
      answer:
        'Нет. Окно 4,5–6,5%, не отказ. Около 9% и выше — зона травмы, не более полезный стимул.',
    },
  },
  {
    id: 'static-not-failure',
    step: '6.3',
    title: 'Статика, не отказ',
    lede: 'В окно входит тяжёлое удержание в пике момента. Многоповторка туда почти не попадает.',
    topics: [
      {
        id: 'isometric-window',
        title: 'Удержание в пике момента',
        lecture: [
          'Чтобы попасть в окно, нужен тяжёлый вес и пауза там, где момент силы максимален. Сустав почти не едет — держится позиция.',
          'Ориентир входа — выше 70% 1ПМ, рабочая полоса 85–90% при контроле. Ниже порога тяжёлой работы сухожилие часто не дотягивает до 4,5%.',
          'Отказной памп на средних весах растит мышцу и слабо грузит канат. Якорь: многоповторка слабо грузит сухожилие.',
          'Сколько секунд, подходов и сессий в неделю — на карточках протокола ниже. Здесь только зачем статика, не TUT построчно.',
          'Тяжёлый процент уже читается шкалой главы 05. Здесь его не пересчитывают — только держат в окне деформации.',
        ],
        definition:
          'Изометрия: удержание 3–6 с в пике момента на 85–90% 1ПМ (вход >70%). Цель — деформация сухожилия, не отказ мышцы.',
        pattern: 'тяжёлый вес → пик момента → удержание → окно, не отказ',
        bullets: [
          'Многоповторка не заменяет статику в окне',
          'Доза (схема, TUT, частота) — на картах ниже',
        ],
        callout: {
          value: '85–90% 1ПМ · 3–6 с',
          caption: 'Рабочий вход в окно при контроле. Не отказ и не лёгкая многоповторка.',
        },
        chapterLink: {
          chapterId: 'specs',
          principle: '% от 1ПМ',
          context: 'Тяжёлый процент для удержания уже задаётся шкалой главы 05, не новой формулой.',
        },
      },
    ],
    checkIn: {
      question: 'Можно ли «прокачать сухожилие» отказными подходами на 12–15 повторений?',
      answer:
        'Нет. Многоповторка слабо грузит сухожилие. В окно входит тяжёлая статика в пике момента, не отказ мышцы.',
    },
  },
  {
    id: 'not-muscle-volume',
    step: '6.4',
    title: 'Не копировать мышечный объём',
    lede: 'Сухожилие восстанавливается медленнее. Боль и потеря контроля — снизить дозу, а не добавить подходов «как на гипертрофию».',
    topics: [
      {
        id: 'slower-tissue',
        title: 'Медленнее мышцы',
        lecture: [
          'Та же неделя, что растит квадрицепс, часто слишком частая для сухожилия. Ткань просит регулярную дозу и паузу — не ежедневный high-volume.',
          'Боль в сухожилии или плывущая позиция — сигнал урезать объём или частоту, а не «добить ещё подход».',
          'Растяжка снижает жёсткость. В силовом тренинге это минус для каната, даже если кажется восстановлением.',
          'Как именно нарезаны подходы и дни — на пяти картах протокола ниже. Доза: вход выше 70% 1ПМ, удержание 3–6 с, 5×4, около 3 тренировок в неделю, TUT без отказа мышцы.',
        ],
        definition:
          'Сухожилие адаптируется медленнее мышцы. Боль или потеря контроля — снизить дозу. Растяжка снижает жёсткость и в силовом плане не «лечит» канат.',
        pattern: 'сессия → восстановление → сессия · не мышечный сплит 1:1',
        bullets: [
          'Не копировать high-volume сплит на сухожильный протокол',
          'Растяжка — лимит жёсткости, не отдельная глава stretching',
        ],
        caseStudy: {
          title: 'Растяжка «на восстановление»',
          body: 'После тяжёлых удержаний длинная растяжка целевого звена кажется заботой. Для сухожилия это минус жёсткости: окно держит статика, а не дополнительная податливость ткани.',
        },
      },
    ],
    checkIn: {
      question: 'Если сухожилие ноет, нужно ли добавить подходов, как при отстающей мышце?',
      answer:
        'Нет. Ткань медленнее мышцы. Боль — снизить дозу. Мышечный объём один в один на протокол не копируют.',
    },
  },
];

/**
 * Chapter 03 lecture — how to read the ranking. The pyramid (SUPPLEMENT_TIERS) stays the interactive.
 * Do not lecture-duplicate chip lists or Top-3 doses.
 */
export const TIER_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'why-rank',
    step: '3.1',
    title: 'Зачем рейтинг',
    lede: 'Буква от S до F показывает, насколько часто добавка помогает натуральному атлету: это фильтр, а не список покупок.',
    topics: [
      {
        id: 'filter-not-catalog',
        title: 'Фильтр, не каталог',
        lecture: [
          'Список добавок легко читать как витрину: чем длиннее — тем «полнее» аптечка, но рейтинг устроен иначе.',
          'Буква на полке говорит, как часто вещество даёт заметную отдачу натуральному атлету, а не «надо ли купить всё».',
          'S — часто работает у большинства, ниже — уже, ситуативно или почти не про спорт, а F — обычно маркетинг.',
          'Якорь: tier — фильтр: S работает часто, A поддерживает сессию, E — при дефиците, F — обычно маркетинг.',
        ],
        definition:
          'Tier-лист — приоритизация добавок по тому, как часто они дают отдачу натуральному, а не полный каталог покупок.',
        pattern: 'S часто → F редко или нет',
        bullets: [
          'Сначала верхние полки, не сбор всей пирамиды',
          'Длинный список на полке не значит «обязательно все»',
        ],
      },
    ],
    checkIn: {
      question: 'Нужно ли закрыть все полки S–F, чтобы рейтинг «работал»?',
      answer:
        'Нет — рейтинг это фильтр: верх даёт отдачу чаще, набирать корзину со всех полок не требуется.',
    },
  },
  {
    id: 'top-works',
    step: '3.2',
    title: 'Верх: часто работает',
    lede: 'S — универсальный минимум, A помогает на самой тренировке, а дозы — в главе 04.',
    topics: [
      {
        id: 's-class',
        title: 'Полка S',
        lecture: [
          'На верхней полке три класса, которые в этом справочнике дают реальный прирост силы и мышц у натуральных чаще остальных.',
          'Это кофеин, креатин и протеин: их имена здесь — класс полки, не протокол приёма.',
          'Их рекомендуют большинству тренирующихся не потому что «модно», а потому что эффект появляется чаще, чем на нижних полках.',
          'Якорь: S работает часто; если брать минимум, три выбора разбираются отдельно.',
        ],
        definition:
          'Tier S — самые доказанные и универсальные добавки: кофеин, креатин, протеин. Реальный прирост силы и мышц у натуральных атлетов.',
        pattern: 'кофеин · креатин · протеин = полка S',
        bullets: ['Это класс полки, не схема граммов на день', 'Минимум из трёх — в главе 04'],
        callout: {
          value: 'кофеин · креатин · протеин',
          caption: 'Три класса полки S. Дозы и ограничения — если выбирать минимум, в Топ-3.',
        },
        chapterLink: {
          chapterId: 'top3',
          principle: 'три выбора',
          context: 'Если брать минимум с полки S и магний при дефиците — разбор в главе 04.',
        },
      },
      {
        id: 'a-class',
        title: 'Полка A',
        lecture: [
          'Следующая полка уже не «универсальный минимум», а поддержка самой тренировки: выносливость, памп, энергия в сессии.',
          'Исследований много, эффект заметный — но это не замена полки S, а слой поверх, если сессия это просит.',
          'Чипы на пирамиде ниже называют вещества; здесь достаточно правила: A берут под задачу сессии, а не «на всякий случай».',
        ],
        definition:
          'Tier A — сильная поддержка исследований: выносливость, памп и энергия во время тренировки; значительное улучшение производительности, но не замена S.',
        pattern: 'S минимум → A под сессию',
        bullets: ['Не закрывает полку S «ещё пятью банками»', 'Состав полки — на пирамиде'],
      },
    ],
    checkIn: {
      question: 'Достаточно ли полки A, если с полки S ничего не закрыто?',
      answer:
        'Обычно нет — S это универсальный минимум, а A поддерживает сессию: не заменяет креатин, кофеин и белок как класс.',
    },
  },
  {
    id: 'middle',
    step: '3.3',
    title: 'Середина: уже и ситуативно',
    lede: 'B даёт заметный, но более узкий эффект, а C — для отдельных случаев: помогает не всем и не заменяет верх списка.',
    topics: [
      {
        id: 'b-and-c',
        title: 'Полки B и C',
        lecture: [
          'Ниже A эффект не пропадает — он становится уже: рост, восстановление или узкая задача, а не «всем и всегда».',
          'Полка B полезна, база хорошая, но прирост уже, чем у S и A; такова честная ширина эффекта.',
          'Полка C ещё уже: стресс, слабое восстановление, отдельные гормональные ситуации, эффект умеренный и не у всех.',
          'Их не ставят вместо верха: сначала фильтр сверху, потом ниша, если задача совпала.',
        ],
        definition:
          'Tier B — хороший заметный эффект, уже чем у верха. Tier C — нишевые добавки: могут помочь в конкретной ситуации, эффект умеренный и не у всех.',
        pattern: 'сначала верх → B уже → C только под задачу',
        bullets: ['B не закрывает дыру, если S пустой', 'C не обязан «сработать у всех»'],
      },
    ],
    checkIn: {
      question: 'Если на полке C много названий, это обязательный набор?',
      answer:
        'Нет — C это ниша: много чипов значит «есть ситуации», а не «купить всё», сначала верх фильтра.',
    },
  },
  {
    id: 'bottom',
    step: '3.4',
    title: 'Низ: не спорт / дефицит / маркетинг',
    lede: 'D почти не связана со спортом, E работает только при подтверждённом дефиците, а F — чаще всего маркетинг.',
    topics: [
      {
        id: 'd-and-e',
        title: 'Полки D и E',
        lecture: [
          'Нижние полки легко спутать со «здоровьем вообще», для силового эффекта это разные вопросы.',
          'Полка D чаще про суставы, сердце, антиоксиданты; доказательства неоднозначные, спортивный эффект минимален.',
          'Полка E — базовое здоровье только при дефиците по анализам; при нормальном питании спортивный эффект минимальный или нулевой.',
          'Исключение в note пирамиды: магний при высокой активности — потребность выше обычной нормы. Это не повод глотать всю полку E без анализов.',
        ],
        definition:
          'Tier D — слабые или косвенные эффекты, спортивный вклад минимален; Tier E — базовое здоровье только при подтверждённом дефиците.',
        pattern: 'D не спорт · E только при дефиците',
        bullets: [
          'Анализы решают полку E, не витрина',
          'Магний выделяют при высокой активности, не всю полку сразу',
        ],
        callout: {
          value: '+20% магний',
          caption:
            'При высокой активности потребность в магнии в этом справочнике выше нормы. Не вся полка E.',
        },
        caseStudy: {
          title: 'Полка E без дефицита',
          body: 'Закрывать йод, D3, железо и остальную полку «на всякий случай» не делает рейтинг сильнее. E даёт отдачу, когда дефицит подтверждён; иначе это не спортивная полка.',
        },
      },
      {
        id: 'f-marketing',
        title: 'Полка F',
        lecture: [
          'Самая нижняя полка выглядит как «секретный буст», в справочнике это наоборот: эффект минимальный или его нет.',
          'Доказательства слабые или отрицательные; часто это маркетинг вокруг тестостерона, «натуральных стероидов», сжигателей.',
          'Для большинства тренирующихся это деньги, выброшенные на ветер — даже если банка дорогая и обещает много.',
          'Якорь: F — деньги на ветер; фильтр для того и нужен, чтобы сюда не спускаться первым.',
        ],
        definition:
          'Tier F — минимальный или отсутствующий эффект; часто маркетинг, доказательства слабые или отрицательные.',
        pattern: 'реклама → полка F → слабый или нулевой эффект',
        bullets: [
          'Цена банки не поднимает букву полки',
          'Сначала фильтр сверху, не «секрет» снизу',
        ],
        caseStudy: {
          title: 'Закупка F по рекламе',
          body: 'Трибулус или туркестерон в рекламе обещают гормональный скачок, а в этом рейтинге они на полке F: слабые или отрицательные данные. Деньги уходят вниз фильтра, а не в S.',
        },
      },
    ],
    checkIn: {
      question: 'Можно ли заменить полку S добавками с полок E и F?',
      answer:
        'Нет — E при дефиците, F чаще маркетинг, S работает часто. Якорь: полка F — деньги на ветер для большинства тренирующихся.',
    },
  },
];

export const SUPPLEMENT_TIERS = [
  {
    tier: 'S',
    color: '#ffb020',
    textColor: '#000',
    label: 'Максимальный эффект',
    items: ['Кофеин', 'Креатин', 'Протеин'],
    note: 'Самые доказанные и универсальные добавки. Реальный прирост силы и мышц у натуральных атлетов. Рекомендуются большинству тренирующихся.',
  },
  {
    tier: 'A',
    color: '#ffc94d',
    textColor: '#000',
    label: 'Значительное улучшение производительности',
    items: [
      'Изотоники',
      'L-Цитруллин',
      'Нитраты',
      'Углеводы (мальтодекстрин, амилопектин)',
      'Бета-аланин',
    ],
    note: 'Очень сильная поддержка исследований. Значительно улучшают выносливость, памп и энергию во время тренировки.',
  },
  {
    tier: 'B',
    color: '#5ba4ff',
    textColor: '#000',
    label: 'Хороший заметный эффект',
    items: ['Таурин', 'HMB', 'EAA (незаменимые аминокислоты)', 'Бетаин', 'Омега-3'],
    note: 'Полезны для роста, восстановления или нишевых задач. Хорошая доказательная база, но эффект уже.',
  },
  {
    tier: 'C',
    color: '#3affb8',
    textColor: '#000',
    label: 'Нишевые добавки',
    items: [
      'Тонгкат али',
      'BCAA',
      'L-Аргинин',
      'Лейцин',
      'L-Карнитин',
      'Ашваганда',
      'Родиола розовая',
    ],
    note: 'Могут помочь в конкретных ситуациях: стресс, низкий тестостерон, слабое восстановление. Эффект умеренный и не у всех.',
  },
  {
    tier: 'D',
    color: '#bb86fc',
    textColor: '#000',
    label: 'Слабые или косвенные эффекты',
    items: ['CoQ10', 'Хондроитин + глюкозамин', 'Пептиды коллагена', 'SAMe', 'MSM', 'Кверцетин'],
    note: 'Чаще для суставов, сердца, антиоксидантной защиты. Доказательства неоднозначные, спортивный эффект минимален.',
  },
  {
    tier: 'E',
    color: '#9e9e9e',
    textColor: '#fff',
    label: 'Базовое здоровье (только при дефиците)',
    items: [
      'Йод',
      'Витамин D3',
      'Железо',
      'Цинк',
      'Магний (бисглицинат)',
      'Селен',
      'Витамин E',
      'Витамины группы B',
      'Калий',
      'Кальций',
    ],
    note: 'Полезны только при подтверждённом дефиците по результатам анализов. У здоровых с нормальным питанием — минимальный или нулевой спортивный эффект. Магний — особо важен при высокой активности (потребность на 20% выше нормы).',
  },
  {
    tier: 'F',
    color: '#ff4d4d',
    textColor: '#fff',
    label: 'Минимальный или отсутствующий эффект',
    items: ['CLA', 'Туркестерон', 'Аспарагиновая кислота', 'Экдистерон', 'Трибулус'],
    note: 'Часто маркетинг. Доказательства слабые или отрицательные. Для большинства тренирующихся деньги, выброшенные на ветер.',
  },
];

/**
 * Chapter 04 lecture — how to fill three slots. Dose cards stay on Top3Podium / TOP_THREE_SUPPLEMENTS.
 */
export const TOP3_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'why-three',
    step: '4.1',
    title: 'Зачем тройка',
    lede: 'После отбора в главе 03 остаются три добавки: две из уровня S и одна из E.',
    topics: [
      {
        id: 'three-slots',
        title: 'Три слота, не витрина',
        lecture: [
          'Рейтинг в главе 03 отвечает, как часто добавка даёт отдачу. Эта глава — что поставить, если брать короткий набор.',
          'Три слота: ежедневный строитель, стимул к сессии и минерал при дефиците; это не три одинаковых «спортивных S».',
          'Креатин и кофеин — с полки S, магний — с полки E. Протеин остаётся на S в пирамиде, сюда его не ставят третьим спортивным бустером.',
          'Якорь: три слота, не витрина; дозы — на карточках ниже, не на слух.',
        ],
        definition:
          'Топ-3 — короткий набор из фильтра главы 03: два вещества с полки S, одно с полки E.',
        pattern: 'два из S + один из E = три слота',
        bullets: [
          'Протеин остаётся на полке S пирамиды, не четвёртой банкой этой тройки',
          'Не собирать три S-спорта вместо магния «для роста»',
        ],
        chapterLink: {
          chapterId: 'tiers',
          principle: 'фильтр полок',
          context: 'Откуда взялась тройка: буква S–F, а не список покупок.',
        },
      },
    ],
    checkIn: {
      question: 'Правда ли, что тройка — три добавки с полки S?',
      answer: 'Нет — два из S и один из E. Якорь: два из S, один из E — не три S.',
    },
  },
  {
    id: 'daily-slot',
    step: '4.2',
    title: 'Слот ежедневно',
    lede: 'Креатин принимают каждый день, а не только в дни тренировок; дозировка — на карточке ниже.',
    topics: [
      {
        id: 'creatine-slot',
        title: 'Креатин в слоте',
        lecture: [
          'Первый слот — то, что накапливается: креатин пьют каждый день, а не только когда есть тренировка.',
          'Ориентир в справочнике — 3–5 г в сутки, насыщение обычно занимает 2–4 недели; загрузка 20 г в сутки 5–7 дней необязательна.',
          'Вода в мышцах при насыщении — ожидаемый эффект, не «лишний жир». Циклы «месяц пью / месяц нет» для эффекта не нужны.',
          'Механизм и форма моногидрата — на карточке подиума; здесь слот: ежедневно, не по настроению сессии.',
        ],
        definition:
          'Креатин в тройке — ежедневный слот с полки S. Доза 3–5 г в сутки; пить каждый день, включая дни без тренировки.',
        pattern: 'каждый день 3–5 г → накопление 2–4 нед',
        bullets: [
          'Загрузка опциональна, не обязательный ритуал',
          'Точные граммы и оговорки — на карточке ниже',
        ],
        callout: {
          value: '3–5 г/сут',
          caption: 'Ежедневный ориентир креатина в этом справочнике. Не только в дни тренировок.',
        },
        caseStudy: {
          title: 'Месяц on / месяц off',
          body: 'Циклы «месяц пью — месяц нет» для эффекта не обязательны. Слот ежедневный: пауза сбрасывает накопление, а не «даёт отдых рецепторам».',
        },
      },
    ],
    checkIn: {
      question: 'Можно ли пить креатин только в дни тренировок?',
      answer:
        'Нет — слот ежедневный, 3–5 г каждый день, иначе накопление не держится; доза на карточке, не на слух.',
    },
  },
  {
    id: 'session-slot',
    step: '4.3',
    title: 'Слот к сессии',
    lede: 'Кофеин помогает на тренировке, но не строит мышцы; сон приносит больше пользы, чем любой энергетик.',
    topics: [
      {
        id: 'caffeine-slot',
        title: 'Кофеин в слоте',
        lecture: [
          'Второй слот не копирует креатин: кофеин нужен к сессии, меньше ощущение усталости, выше готовность к интенсивной работе.',
          'Типичный ориентир — около 200 мг; в карточке также 3–6 мг на кг или 150–300 мг за 30–60 минут до подхода.',
          'Если банка ломает сон, сдвигают приём раньше или снижают дозу: без сна доза не работает. Толерантность растёт — тогда пауза по дозе на несколько дней.',
          'Это не ежедневный «строитель мышцы»: путать слоты — пить кофеин как креатин «просто каждый день без сессии».',
        ],
        definition:
          'Кофеин в тройке — слот к сессии с полки S. Ориентир около 200 мг до тренировки; сон и восстановление приносят больше, чем стимул.',
        pattern: '~200 мг · за 30–60 мин до сессии',
        bullets: [
          'Точная доза — от веса и переносимости, на карточке ниже',
          'Не заменяет ежедневный слот креатина',
        ],
        callout: {
          value: 'около 200 мг',
          caption: 'Типичная рабочая доза кофеина к сессии. Не ежедневный строитель как креатин.',
        },
        caseStudy: {
          title: 'Кофеин, который ломает сон',
          body: 'Поздний приём даёт сессию «на драйве» и ночь без восстановления. Тогда сдвигают раньше или снижают дозу: слот к сессии не должен съедать сон.',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли пить кофеин каждый день, как креатин?',
      answer:
        'Нет — это слот к сессии, не ежедневный строитель; если ломает сон, раньше или меньше, доза на карточке, не на слух.',
    },
  },
  {
    id: 'deficit-slot',
    step: '4.4',
    title: 'Слот при дефиците',
    lede: 'Магний — уровень E, а не S: он закрывает дефицит, а не ускоряет рост мышц.',
    topics: [
      {
        id: 'magnesium-slot',
        title: 'Магний в слоте',
        lecture: [
          'Третий слот легко принять за ещё один спортивный бустер. В рейтинге магний — полка E: без дефицита спортивный эффект минимален.',
          'Бисглицинат в справочнике — форма с обычно хорошей переносимостью. Считают элементарный магний, не вес соли; ориентир около 200–400 мг элементарного в сутки.',
          'При высокой нагрузке потребность часто выше примерно на 20% к базовой норме. Это поддержка восстановления и нервно-мышечной работы, не замена креатина.',
          'Имеет смысл при симптомах, анализах или скудном рационе — не «на всякий случай» всем. Якорь: два из S, один из E — не три S.',
        ],
        definition:
          'Магний бисглицинат в тройке — слот с полки E. Ориентир около 200–400 мг элементарного; приоритет при дефиците или высокой нагрузке, не бустер роста.',
        pattern: 'дефицит или высокая нагрузка → элементарный Mg, не «всем»',
        bullets: [
          'Не закрывает слот креатина «ещё одним минералом для роста»',
          'Граммы соли ≠ элементарный магний — см. карточку',
        ],
        chapterLink: {
          chapterId: 'tiers',
          principle: 'полка E',
          context: 'E работает при дефиците. Вся полка витаминов — не эта тройка.',
        },
      },
    ],
    checkIn: {
      question: 'Магний в тройке — это просто третий спортивный S?',
      answer:
        'Нет — это полка E: при дефиците или высокой нагрузке, не бустер гипертрофии и не замена креатина.',
    },
  },
];

/**
 * Chapter 04 «Топ-3» — three evidence-backed picks from SUPPLEMENT_TIERS.
 * Unit shape matches RevealTimeline: definition → pattern → bullets.
 * Sources in-app: S-tier note (креатин, кофеин); E-tier note (магний при дефиците).
 */
export const TOP_THREE_SUPPLEMENTS = [
  {
    id: 'creatine',
    num: '01',
    rank: 1 as const,
    color: '#ffc94d',
    name: 'Креатин моногидрат',
    dose: '3–5 г/сут',
    definition:
      'Креатин — соединение, из которого в мышцах образуется фосфокреатин (PCr). PCr быстро восстанавливает ATP при коротких мощных усилиях (1–10 с), моногидрат — базовая и наиболее изученная форма.',
    pattern: 'ежедневно 3–5 г · накопление 2–4 нед · опционально загрузка 20 г/сут × 5–7 дн',
    bullets: [
      'Tier S в справочнике проекта: доказанный прирост силы и мощности у натуральных атлетов',
      'Задержка воды в мышцах — ожидаемый эффект насыщения, не «лишний жир»',
      'Принимать можно в любой момент дня; нужна ежедневная доза, не «только в тренировочные дни»',
      'Циклы «месяц on / месяц off» для эффекта не обязательны',
    ],
  },
  {
    id: 'caffeine',
    num: '02',
    rank: 2 as const,
    color: '#5ba4ff',
    name: 'Кофеин',
    dose: '~200 мг до тренировки',
    definition:
      'Кофеин — стимулятор ЦНС, антагонист аденозиновых рецепторов; снижает ощущение усталости, повышает бдительность и готовность к интенсивной работе.',
    pattern: '~3–6 мг/кг массы · или 150–300 мг · за 30–60 мин до сессии',
    bullets: [
      'Tier S: улучшает мощность, выносливость и концентрацию в тренировке',
      'Ориентир около 200 мг — типичная рабочая доза для многих; точная — от веса и переносимости',
      'Если нарушает сон — сдвинуть приём раньше или снизить дозу: на кону восстановление, а не стимуляция',
      'Толерантность растёт: при притуплении эффекта снизить дозу на несколько дней',
    ],
  },
  {
    id: 'magnesium',
    num: '03',
    rank: 3 as const,
    color: '#a78bfa',
    name: 'Магний бисглицинат',
    dose: '~200–400 мг элементарного',
    definition:
      'Магний — эссенциальный минерал (нервно-мышечная передача, сон, восстановление), бисглицинат — хелатная форма с обычно хорошей ЖКТ-переносимостью. В дозе считают элементарный Mg, не вес соли.',
    pattern: '~200–400 мг элементарного Mg/сут · приоритет при дефиците или высокой нагрузке',
    bullets: [
      'Tier E: у здоровых с достаточным питанием спортивный эффект минимален без дефицита',
      'При интенсивных тренировках потребность часто выше, примерно на 20% к базовой норме',
      'Это поддержка восстановления и статуса минерала, не бустер гипертрофии',
      'Имеет смысл при симптомах/анализах дефицита или скудном рационе — не «на всякий случай» всем',
    ],
  },
] as const;

/**
 * Chapter 05 lecture — how to read %1RM and RPE together. Rows stay on SpecsTables.
 */
export const SPECS_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'two-scales',
    step: '5.1',
    title: 'Две шкалы',
    lede: 'Две шкалы работают в паре: % от 1ПМ заранее задаёт вес, RPE показывает, насколько тяжело он дался. Что такое 1ПМ — в главе 01.',
    topics: [
      {
        id: 'plan-and-check',
        title: '% планирует, RPE проверяет',
        lecture: [
          'Вес на грифе можно поставить по проценту от 1ПМ: план говорит, какая зона сегодня.',
          'План не знает, как ты спал и сколько отдыхал между подходами. Для этого вторая шкала — насколько тяжёл был сам подход.',
          'Её называют RPE: это запас повторений до отказа, а не «настроение». Якорь: процент 1ПМ планирует вес, RPE проверяет реальную тяжесть.',
          '1ПМ уже измерен в главе 01 — формулу здесь не пересчитывают. Две шкалы работают поверх честной оценки 1ПМ.',
        ],
        definition:
          'Две шкалы главы: % от 1ПМ задаёт плановый вес, RPE проверяет фактическую тяжесть подхода.',
        pattern: '% от 1ПМ → план · RPE → проверка',
        bullets: [
          'Без честного 1ПМ процент гадает — это глава 01',
          'Строки таблиц ниже не дублируются лекцией',
        ],
        chapterLink: {
          chapterId: 'basics',
          principle: '1ПМ — основа',
          context: 'Проценты имеют смысл, только если 1ПМ уже оценён.',
        },
      },
    ],
    checkIn: {
      question: 'Достаточно ли одной шкалы % от 1ПМ, чтобы знать, тяжёл ли подход?',
      answer:
        'Нет. Шкала % планирует вес, а RPE проверяет, насколько тяжело он дался на самом деле. Якорь: процент 1ПМ планирует вес, RPE проверяет реальную тяжесть.',
    },
  },
  {
    id: 'percent-zones',
    step: '5.2',
    title: '% от 1ПМ',
    lede: 'Три зоны — сила, гипертрофия, выносливость, а точные диапазоны стоят в таблице ниже.',
    topics: [
      {
        id: 'three-zones',
        title: 'Три зоны',
        lecture: [
          'Процент от 1ПМ ставит работу в конкретную зону, а не «просто потяжелее». Зон три: сила, рост, выносливость.',
          'Силовая зона примерно 80–100% 1ПМ и мало повторений, гипертрофия примерно 67–80% и 8–12, выносливость ниже 65% и 15+.',
          'Таблица ниже режет те же зоны на полосы: 100%, 90–95, 80–89, 70–79 и дальше. Их не нужно зубрить абзацем — они на шкале.',
          'Для натурального атлета в этом справочнике приоритетна силовая зона: высокая интенсивность при умеренном объёме. Охота за 100% каждую неделю — это шум, а не план.',
        ],
        definition:
          'Три зоны по % от 1ПМ: сила (80–100%, 1–6 повт), гипертрофия (67–80%, 8–12), выносливость (ниже 65%, 15+), полосы таблицы уточняют сетку.',
        pattern: 'сила 80–100% · гипертрофия 67–80% · выносливость <65%',
        bullets: [
          'Мелкие полосы (90–95, 80–89, 70–79…) — на таблице',
          'Приоритет натурального — силовая зона, не бесконечная многоповторка',
        ],
        callout: {
          value: '80–89% · 6–8',
          caption: 'Силовая полоса таблицы: не максимум на 1–3 и не зона 15–20.',
        },
        caseStudy: {
          title: 'Охота за 100% каждую неделю',
          body: 'Полоса 100% — это 1–3 повторения, зона максимума. Если ставить её каждую сессию, оценка 1ПМ прыгает. Тогда рабочие проценты из таблицы перестают быть планом.',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли держать все полосы процентов в голове, не заглядывая в таблицу?',
      answer:
        'Нет — сводка это три зоны, а полосы от максимума до ниже 60% стоят в таблице; лекция не заменяет шкалу.',
    },
  },
  {
    id: 'rpe-scale',
    step: '5.3',
    title: 'Шкала RPE',
    lede: 'Шкала запаса повторений — от отказа (10) до лёгкой работы. В рабочих подходах цикла до отказа не доходят.',
    topics: [
      {
        id: 'rpe-reserve',
        title: 'Запас, не отказ',
        lecture: [
          'RPE 10 — отказ с нулевым запасом, 9 — около одного повторения в запасе. 8 — ещё два, 7 — три, 6 — четыре, а ниже 6 — лёгкая нагрузка с запасом больше четырёх.',
          'В силовом цикле лёгкие недели идут на 4–5, средние на 6–7, тяжёлые на 8–9. Рабочие подходы не ставят на 10: отказ бьёт по ЦНС и восстановлению.',
          'Якорь: RPE 10 — не рабочий уровень; полная сетка ступеней во второй таблице ниже.',
        ],
        definition:
          'RPE от 10 до ниже 6 по запасу повторений: 10 = отказ, 9 ≈ 1, 8 ≈ 2, 7 ≈ 3, 6 ≈ 4. В рабочих подходах цикла шкала держится на 8–9, не на 10.',
        pattern: 'лёгкие 4–5 · средние 6–7 · тяжёлые 8–9 · не 10 в рабочих',
        bullets: [
          'Ступени таблицы (10 / 9 / 8 / 7 / 6 / <6) — интерактив ниже',
          'Мост из главы 01 сюда: полная шкала, не копия абзаца основ',
        ],
        callout: {
          value: 'RPE 8 ≈ 2 в запасе',
          caption: 'Тяжёлый рабочий ориентир. Не отказ и не «ещё пять».',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли доводить рабочие подходы до RPE 10, чтобы шкала «работала»?',
      answer:
        'Нет. В цикле рабочие подходы стоят на 8–9, а не на отказ. Так шкала бережёт ЦНС и восстановление.',
    },
  },
  {
    id: 'scales-diverge',
    step: '5.4',
    title: 'Когда шкалы спорят',
    lede: 'Короткий отдых поднимает RPE, и запланированный процент превращается в более тяжёлую неделю.',
    topics: [
      {
        id: 'rest-drift',
        title: 'Отдых сдвигает RPE',
        lecture: [
          'Можно стоять в верной полосе процентов и всё равно промахнуться по тяжести подхода. Частая причина — слишком короткая пауза.',
          'На 80–90% 1ПМ и выше отдых не меньше пяти минут. Если дать 2–3, утомление наложится, RPE сдвинется вверх на 1–2 пункта.',
          'Тогда средняя неделя по проценту читается как тяжёлая. Это путь к перетренированности, а не «экономия времени».',
          'На многоповторке 8–12 повторений пауза в 2–3 минуты остаётся допустимой. Якорь: короткий отдых поднимает RPE, а методы вроде RPE-stop — в главе 10, не здесь.',
        ],
        definition:
          'При 80–90% 1ПМ и выше пауза не меньше 5 минут. 2–3 минуты поднимают RPE на 1–2 и делают среднюю нагрузку тяжёлой. На 8–12 повторениях допустимы 2–3 минуты между подходами.',
        pattern: 'короткий отдых → RPE +1–2 → план % тяжелее',
        bullets: [
          'Сначала выдержать паузу, потом верить цифре RPE',
          'Сдвиг не чинят методами главы 10 — там для этого свои инструменты',
        ],
        caseStudy: {
          title: 'Средняя неделя стала тяжёлой',
          body: 'План 70–79% при паузах 2 минуты на тяжёлых весах. RPE уезжает на 1–2 пункта вверх: на бумаге средняя неделя, в зале — почти отказ. Шкалы спорят из-за отдыха, а не из-за слабого процента в плане.',
        },
      },
    ],
    checkIn: {
      question: 'Если % в плане верный, можно ли резать отдых до 2 минут на 85%?',
      answer:
        'Нет — на 80–90% и выше нужно минимум 5 минут, короткий отдых поднимает RPE, и план превращается в более тяжёлую неделю.',
    },
  },
];

/**
 * Chapter 10 lecture — nested timescales. Hierarchy pyramid, science cards, models,
 * and 14 methods stay the interactive; do not re-lecture week recipes or method patterns.
 */
export const PROGRESSION_LESSON_GROUPS: readonly LectureLessonGroup[] = [
  {
    id: 'floors-not-pile',
    step: '10.1',
    title: 'Этажи, не куча',
    lede: 'Периодизация — вложенные отрезки времени, и новый приём в тренировке не заменяет фазу длиной в месяцы.',
    topics: [
      {
        id: 'five-floors',
        title: 'Пять этажей',
        lecture: [
          'План силы живёт не одной таблицей на неделю: год или сезон задаёт цель, фаза на 3–12 недель держит одну задачу.',
          'Неделя балансирует тяжёлое и лёгкое, сессия длится 60–120 минут, а метод — один или несколько подходов внутри сессии.',
          'Якорь: метод — нижний этаж; замена RPE-stop на волну не создаёт новый мезоцикл.',
          'Пирамида ниже — те же пять этажей с длительностями.',
        ],
        definition:
          'Периодизация — иерархия отрезков: макроцикл (3–12 месяцев), мезоцикл (3–12 недель), микроцикл (≈ 1 неделя), сессия (60–120 мин), метод (подход или несколько).',
        pattern: 'макро → мезо → микро → сессия → метод',
        bullets: [
          'Нижний этаж не заменяет верхний',
          'Длительности и заметки полок — на пирамиде ниже',
        ],
      },
    ],
    checkIn: {
      question: 'Достаточно ли сменить приём в подходах, чтобы считать, что сменилась фаза цикла?',
      answer:
        'Нет — метод это нижний этаж, фаза живёт 3–12 недель, и смена приёма в сессии не заменяет мезоцикл.',
    },
  },
  {
    id: 'form-minus-fatigue',
    step: '10.2',
    title: 'Форма минус усталость',
    lede: 'Готовность — это насколько ты натренирован, минус насколько сейчас устал. Пик часто после разгрузки, не на пике объёма.',
    topics: [
      {
        id: 'fitness-fatigue',
        title: 'Два времени',
        lecture: [
          'Натренированность растёт медленно, неделями, а усталость уходит быстрее — за несколько дней.',
          'Поэтому на самой тяжёлой неделе сила часто «прячется».',
          'Якорь: форма = тренированность − усталость, пик чаще всплывает через 1–2 недели более лёгкой работы, а не в день максимального объёма.',
          'Разгрузка снимает усталость быстрее, чем теряется база, а карточки GAS, SAID и дозы за сессию — на ленте ниже.',
        ],
        definition:
          'Готовность = натренированность минус текущая усталость, а пик формы — после разгрузки, не на пике объёма. Ориентир всплытия пиковой формы: 1–2 недели более лёгкой работы.',
        pattern: 'тяжёлый блок → усталость прячет базу → разгрузка → форма всплывает',
        bullets: [
          'Не путать «нет сил на пике объёма» с «база не выросла»',
          'Пять научных карточек — интерактив ниже',
        ],
        callout: {
          value: 'форма = тренированность − усталость',
          caption: 'Пик чаще после разгрузки. Не в неделю максимального объёма.',
        },
        chapterLink: {
          chapterId: 'strength',
          principle: 'усталость вычитается',
          context:
            'В формуле силы усталость тоже минус. Здесь тот же минус объясняет, зачем волна и разгрузка в цикле.',
        },
      },
    ],
    checkIn: {
      question: 'Нужно ли ждать пика силы на самой объёмной неделе?',
      answer:
        'Нет — форма это тренированность минус усталость, на пике объёма усталость прячет базу, и пик приходит после разгрузки, через 1–2 недели.',
    },
  },
  {
    id: 'model-not-calendar',
    step: '10.3',
    title: 'Модель, не календарь',
    lede: 'Модель — способ менять вес и объём во времени. Не «каждую неделю плюс диск», пока календарь не кончится.',
    topics: [
      {
        id: 'four-models',
        title: 'Четыре схемы',
        lecture: [
          'Линейная ведёт вес вверх и объём вниз к одному пику.',
          'Блочная даёт фазам по 3–4 недели одну задачу: накопление, интенсификация, реализация, затем разгрузка.',
          'Волновая чередует тяжесть внутри цикла, чтобы не держать одно качество. Эмерджентная не рисует месяцы вперёд: следующая неделя растёт из текущего отклика; разгрузка, если оценка максимума падает две недели подряд.',
          'Якорь: модель меняет вес и объём во времени, а не календарь с дисками. Недели, проценты и RPE каждой схемы — на карточках ниже, не для зубрёжки абзацем.',
        ],
        definition:
          'Модель периодизации — это порядок смены веса и объёма во времени. Четыре схемы: линейная, блочная (фазы 3–4 недели), волновая, эмерджентная (разгрузка, если оценка максимума падает 2 недели подряд).',
        pattern: 'линейная · блочная · волновая · эмерджентная',
        bullets: [
          'Календарь без модели — гонка, пока не упрёшься',
          'Схемы недель — на ленте «четыре модели», не здесь',
        ],
        caseStudy: {
          title: 'Гонка без разгрузки',
          body: 'Каждую неделю только добавлять вес по календарю, без смены модели и без разгрузки. К середине цикла отказ становится нормой, и усталость прячет базу — пика нет, хотя «шли по датам».',
        },
      },
    ],
    checkIn: {
      question: 'Достаточно ли растить вес каждую неделю по календарю, без смены модели?',
      answer:
        'Нет — модель меняет вес во времени, прямая без разгрузки копит усталость, а четыре схемы — на карточках ниже.',
    },
  },
  {
    id: 'method-is-floor',
    step: '10.4',
    title: 'Метод — нижний этаж',
    lede: 'Приём внутри тренировки дозирует подходы, но не заменяет мезоцикл и не отменяет контроль усилия.',
    topics: [
      {
        id: 'session-methods',
        title: 'Приём, не программа',
        lecture: [
          'Метод отвечает на вопрос «как сегодня разложить подходы».',
          'Стоп по усилию, кластеры, одиночки, волна внутри сессии, разгрузка движением — это нижний этаж, не годовая цель.',
          'Сменить приём, когда «застрял», и оставить ту же фазу — частая ошибка. Сначала решают задачу мезоцикла, потом выбирают приём.',
          'Четырнадцать карточек ниже — конкретные схемы веса, повторений и усилия, а лекция не пересказывает каждую.',
        ],
        definition:
          'Метод — приём внутри сессии (один или несколько подходов), нижний этаж периодизации. Каталог приёмов — на ленте ниже, не в лекции.',
        pattern: 'мезоцикл задаёт задачу → сессия → метод дозирует подходы',
        bullets: [
          'Не подменять фазу сменой приёма',
          'Шкала усилия и зоны % — глава 05; доза за сессию — глава 01',
        ],
        callout: {
          value: 'метод — нижний этаж',
          caption: 'Приём в подходах не заменяет мезоцикл на 3–12 недель.',
        },
        caseStudy: {
          title: 'Смена приёма вместо фазы',
          body: 'Мезоцикл накопления не идёт: вместо смены задачи фазы — каждую неделю новый приём, то стоп по усилию, то кластеры, то одиночки. Нижний этаж крутится, верхний стоит, а прогресса фазы нет.',
        },
      },
    ],
    checkIn: {
      question: 'Можно ли вылечить застрявший мезоцикл, только меняя приём в подходах?',
      answer:
        'Нет — метод это нижний этаж: сначала задача фазы на 3–12 недель, потом приём, а каталог приёмов — на карточках ниже.',
    },
  },
];

// ─────────────────────────────────────────────────────────────────
// Глава 10 «Прогрессия 2.0» — материал из «Новой школы периодизации».
// Не дублируем уже покрытое: формула Эпли (гл. 01) и полная RPE-таблица
// (гл. 05) только упоминаются текстом.
// ─────────────────────────────────────────────────────────────────

export type PeriodizationTier = 'macro' | 'meso' | 'micro' | 'session' | 'method';
export type RpeZone = 'recovery' | 'moderate' | 'heavy' | 'peak' | 'reactive';

export const PERIODIZATION_HIERARCHY = [
  {
    tier: 'macro',
    label: 'Макроцикл',
    duration: '3–12 месяцев',
    note: 'Сезон или цель: подготовка к турниру, цикл рекомпозиции, годовой план силовой работы.',
  },
  {
    tier: 'meso',
    label: 'Мезоцикл',
    duration: '3–12 недель',
    note: 'Фаза с одной доминирующей задачей: накопление объёма, рост интенсивности, реализация пика, разгрузка.',
  },
  {
    tier: 'micro',
    label: 'Микроцикл',
    duration: '≈ 1 неделя',
    note: 'Баланс нагрузки и восстановления внутри недели: тяжёлая → средняя → лёгкая сессия.',
  },
  {
    tier: 'session',
    label: 'Сессия',
    duration: '60–120 минут',
    note: 'Конкретная тренировка: разминка, рабочие подходы, дополнительная и аккомпанементная работа.',
  },
  {
    tier: 'method',
    label: 'Метод',
    duration: 'один или несколько подходов',
    note: 'Приём внутри сессии: rpe-stop, кластеры, top-singles, волновая загрузка и т. п. — нижний этаж периодизации.',
  },
] as const;

/**
 * Periodization science cards — textbook shape (RevealTimeline).
 * Why: equal bento tiles truncated long muted prose; vertical cards scan top→bottom.
 */
export const PERIODIZATION_SCIENCE = [
  {
    id: 'fitness-fatigue',
    title: 'Fitness–Fatigue',
    definition:
      'Готовность к тренировке — это то, насколько ты «натренирован», минус то, насколько ты сейчас устал. Натренированность растёт медленно, неделями, а усталость уходит быстрее — за несколько дней.',
    pattern: 'пик формы — после разгрузки, не на пике объёма',
    bullets: [
      'После самой тяжёлой недели форма часто «всплывает» через 1–2 недели отдыха/разгрузки',
      'На пике объёма усталость прячет прогресс — кажется, что силы нет, хотя база уже выросла',
      'Разгрузка снимает усталость быстрее, чем теряется натренированность',
    ],
  },
  {
    id: 'gas',
    title: 'GAS — стресс / восстановление / истощение',
    definition:
      'Селье: организм проходит три фазы реакции на нагрузку — тревога, резистентность, истощение.',
    pattern: 'менять нагрузку → оставаться в фазе резистентности',
    bullets: [
      'Без смены стимула адаптация уходит в плато или срыв',
      'Периодизация — способ управлять фазой резистентности, а не «просто больше»',
    ],
  },
  {
    id: 'said',
    title: 'SAID — специфичность',
    definition:
      'Specific Adaptation to Imposed Demands: тело адаптируется ровно к тому, что ты делаешь.',
    pattern: 'хочешь сильный присед — приседай в тех же диапазонах и амплитудах',
    bullets: [
      '1ПМ растёт от прямых (direct) упражнений целевой схемы',
      'Изоляция синергистов почти не прогнозирует силу в базе (Remmert et al., 2025)',
    ],
  },
  {
    id: 'overload',
    title: 'Прогрессивная перегрузка',
    definition:
      'Адаптация требует стимула выше порога, а если стимул не растёт, то растёт только усталость.',
    pattern: 'менять направление перегрузки: вес · объём · плотность',
    bullets: [
      'Периодизация ведёт прогресс без разового максимума каждую неделю',
      'Один и тот же рычаг перегрузки со временем перестаёт работать',
    ],
  },
  {
    id: 'session-volume',
    title: 'Доза за сессию (PUOS)',
    definition:
      'PUOS — ориентир убывающей отдачи по объёму за сессию (Remmert et al., 2025), не запрет и не «вредный потолок».',
    pattern: 'гипертрофия ~11 fractional / сессия · сила ~2 direct · неделя ~31 fractional',
    bullets: [
      'Выше этих значений прирост возможен, но уверенное превосходство падает',
      'Для поддержания формы часто достаточно около 1/3 объёма набора',
      'Недельный ориентир роста — около 31 fractional (Pelland et al.)',
    ],
  },
] as const;

/**
 * Per-session volume guide (Remmert et al., 2025).
 * Textbook order: definitions → overview → counting logic → practice → weekly dose.
 */
export const FRACTIONAL_VOLUME_GUIDE = {
  eyebrow: 'Объём за сессию',
  termsTitle: 'Определения',
  termsIntro:
    'Один и тот же подход нагружает мышцы не одинаково: главная мышца — полностью, помощники — частично. Direct — только целевое упражнение. Fractional — целевая мышца 1.0, синергист 0.5. PUOS — ориентир убывающей отдачи.',
  terms: [
    {
      id: 'puos',
      name: 'PUOS',
      value: 'Point of Undetectable Outcome Superiority',
      note: 'Объём, после которого дополнительная прибавка сетов редко даёт уверенное преимущество. Это ориентир убывающей отдачи, не запрет и не «вредный потолок».',
    },
    {
      id: 'direct',
      name: 'Direct-сет',
      value: 'Прямой подход',
      note: 'Считается только целевое упражнение — то, в котором измеряют силу (например, жим лёжа для жима). Синергисты в Direct не добавляют «очков» к результату этого движения.',
    },
    {
      id: 'fractional',
      name: 'Fractional-сет',
      value: 'Частичный подход',
      note: 'Для гипертрофии: целевая мышца получает 1.0 за сет, мышца-синергист — 0.5. Так учитывают, что помощник в базовом движении нагружен не полностью.',
    },
    {
      id: 'total',
      name: 'Total-сет',
      value: 'Полный учёт всем',
      note: 'Каждой мышце в движении пишут полный сет. Проще, но обычно завышает стимул синергистов.',
    },
    {
      id: 'synergist',
      name: 'Синергист',
      value: 'Мышца-помощник',
      note: 'Участвует в движении, но не главный движитель (в жиме лёжа — трицепс и передняя дельта относительно груди).',
    },
  ],
  overviewTitle: 'О чём речь',
  overview: [
    'Мета-регрессия Remmert et al. (2025) показала: объём за одну сессию (подходы на мышцу за тренировку) связан с приростом силы и гипертрофии.',
    'Чем больше подходов, тем больше адаптация — но каждый следующий сет даёт меньше, чем предыдущий. Чтобы «много работы» на бумаге не оказалось ложным, подходы считают корректно.',
    'Сила — Direct. Гипертрофия — Fractional. Total чаще переоценивает нагрузку на синергисты.',
  ],
  countingTitle: 'Что считается и почему',
  counting: [
    {
      id: 'why-half',
      title: 'Почему синергисту половина',
      body: 'В жиме лёжа главная работающая мышца — грудь. Трицепс и передняя дельта лишь помогают. Если записать им полный подход наравне с грудью, объём на руки получится завышенным. Fractional отражает реальный вклад: цели — 1,0, помощнику — 0,5.',
    },
    {
      id: 'why-direct',
      title: 'Почему для силы считают Direct',
      body: 'Сила в конкретном упражнении растёт в первую очередь от практики этого упражнения. Четыре тяжёлых жима сильнее двигают 1ПМ в жиме, чем четыре подхода изоляции на трицепс. Поэтому для силы в зачёт идут прямые подходы в целевом упражнении.',
    },
    {
      id: 'example-bench',
      title: 'Пример на жиме',
      body: '10 подходов жима лёжа. По Direct: 10 подходов на грудь, синергистам — 0. По Fractional: 10 на грудь и по 5 на трицепс и переднюю дельту. По Total: всем по 10. Для планирования роста мышц берут Fractional, для силы жима — Direct.',
    },
  ],
  practiceTitle: 'Как это применять',
  practice: [
    {
      id: 'fewer-lifts',
      title: 'Для силы — меньше движений, качественнее',
      body: 'Стоит держать узкий набор тяжёлых базовых упражнений и не размазывать интенсивность по десятку упражнений за день. Тяжёлых прямых подходов за сессию нужно немного: ориентир из обзора — около 2 direct-подходов. Остальной объём удобнее набирать back-off-подходами и работой полегче.',
    },
    {
      id: 'when-synergists',
      title: 'Когда подключать синергисты',
      body: 'Если жим заметно вырос, а руки или дельты отстают — время добавить целевую работу на них. Но помни: часть объёма синергисты уже получают из базы, часто с высокой интенсивностью. Четыре тяжёлых жима для трицепса — это примерно два Fractional-подхода, а не четыре полноценных.',
    },
    {
      id: 'periodization',
      title: 'Периодизация делает это выполнимым',
      body: 'Силу и большой fractional-объём не обязательно втискивать в один день. Бывают тяжёлые дни — мало прямых подходов, но с большим весом. И объёмные дни — больше Fractional-подходов на умеренной интенсивности. За неделю закрываются и навык упражнения, и объём на мышцы. Гонка «всё и сразу» в каждой сессии не нужна.',
    },
    {
      id: 'weekly-heavy',
      title: 'Недельный порог тяжёлых подходов',
      body: 'Тяжёлой работы за неделю тоже нужно немного: параллельный анализ недельного объёма показывает убывающую отдачу уже при малом числе подходов. Практически: 2–3 силовые сессии, в каждой 1–2 тяжёлых top-подхода в упражнении. Лишние «геройские» подходы за неделю чаще копят усталость, чем прибавляют силу.',
    },
  ],
  figure: '0.5',
  figureLabel: 'Доля синергиста в Fractional',
  title: 'Правило Fractional',
  lede: 'Целевая мышца получает полный подход, а синергист — половину. Так базовые упражнения переводятся в реальную нагрузку на мышцы-помощники.',
  tryTitle: 'Пример: жим лёжа · 10 подходов',
  tryIntro:
    'Одна сессия — две системы подсчёта. Для силы — Direct: только жим. Для роста мышц — Fractional: грудь 10, трицепс и передняя дельта по 5.',
  lenses: [
    {
      id: 'strength',
      label: 'Сила',
      headline: 'Считаем Direct — только целевое движение',
      workout: 'Жим лёжа · 10 подходов · тяжёлая работа',
      rows: [
        {muscle: 'Грудь', value: '10', unit: 'direct'},
        {muscle: 'Трицепс', value: '0', unit: 'в Direct не входит'},
        {muscle: 'Передняя дельта', value: '0', unit: 'в Direct не входит'},
      ],
      takeaway:
        'Для роста 1ПМ в жиме нужны прямые подходы в самом жиме. Изоляция рук силу жима не учитывает.',
    },
    {
      id: 'hypertrophy',
      label: 'Гипертрофия',
      headline: 'Считаем Fractional — цель 1.0, синергист 0.5',
      workout: 'Тот же жим лёжа · 10 подходов',
      rows: [
        {muscle: 'Грудь', value: '10', unit: 'fractional'},
        {muscle: 'Трицепс', value: '5', unit: '10 × 0.5'},
        {muscle: 'Передняя дельта', value: '5', unit: '10 × 0.5'},
      ],
      takeaway:
        'Руки уже получили объём из базы. Если считать их подходы «полными», не учитывая половину, объём легко перебрать.',
    },
  ],
  doseTitle: 'Ориентиры из обзора',
  dose: [
    {
      id: 'hypertrophy-session',
      value: 'около 11',
      unit: 'fractional / сессия',
      label: 'Гипертрофия',
      detail: 'PUOS на мышцу за одну тренировку.',
    },
    {
      id: 'strength-session',
      value: 'около 2',
      unit: 'direct / сессия',
      label: 'Сила',
      detail: 'Тяжёлые прямые сеты (≥~80% 1ПМ).',
    },
    {
      id: 'hypertrophy-week',
      value: 'около 31',
      unit: 'fractional / неделя',
      label: 'Неделя (рост)',
      detail: 'Ориентир параллельного анализа weekly volume.',
    },
    {
      id: 'strength-week',
      value: 'около 4–6',
      unit: 'direct / неделя',
      label: 'Неделя (сила)',
      detail: 'При 2–3 сессиях с малым числом тяжёлых top-сетов.',
    },
  ],
  caveat:
    'PUOS — не стена. Выше этих значений прирост всё ещё возможен, но уверенность в преимуществе падает. Данных на очень высоких объёмах за сессию мало — цифры осторожные.',
  source: {
    kind: 'Систематический обзор с мета-регрессией',
    citation: 'Remmert et al., 2025 · SportRχiv',
    title:
      'Is There Too Much of a Good Thing? Meta-Regressions of the Effect of Per-Session Volume on Hypertrophy and Strength',
    url: 'https://doi.org/10.51224/srxiv.537',
  },
} as const;

/**
 * Periodization models — textbook shape matching science / special methods.
 */
export const PERIODIZATION_MODELS = [
  {
    id: 'linear',
    title: 'Линейная',
    definition:
      'Классика по Матвееву: вес растёт каждую неделю, объём падает. Понятно и предсказуемо, до пика доходит и упирается в плато всё за один проход.',
    pattern: 'Нед 1: 65–75% × 4×8 → Нед 2–3: 80–90% × 4×5 → Нед 4: 50–60% разгрузка',
    bullets: [
      'Подходит новичкам и среднему уровню',
      'Минус: один пик, дальше плато без смены модели',
    ],
  },
  {
    id: 'block',
    title: 'Блочная',
    definition:
      'Три фазы по 3–4 недели: накопление, интенсификация, реализация, затем неделя разгрузки; каждый блок развивает одно качество.',
    pattern:
      'накопление RPE 7 (8–10) → интенсификация RPE 7.5–9 (5–8) → реализация RPE 8.5–10 (1–3) → разгрузка RPE 5',
    bullets: [
      'Подходит продвинутым и соревновательным атлетам',
      'Качество за блоком — не всё сразу в одной неделе',
    ],
  },
  {
    id: 'wave',
    title: 'Волновая',
    definition:
      'Интенсивность и объём чередуются волнами внутри сессии или между неделями, сохраняя несколько качеств одновременно.',
    pattern: '70% × 10 → 88% × 5 → 93% × 3 → откат',
    bullets: ['Дольше держит свежесть ЦНС', 'Хороша при долгих циклах без явного пика'],
  },
  {
    id: 'emergent',
    title: 'Эмерджентная',
    definition:
      'Подход Brendan Mannion: жёсткого плана на месяцы вперёд нет. Следующий микроцикл вырастает из e1RM и RPE текущей недели.',
    pattern: 'смотреть e1RM + RPE → строить неделю · разгрузка, если e1RM падает 2 недели подряд',
    bullets: [
      'Максимальная адаптивность при точных данных журнала',
      'Реактивная разгрузка по падению e1RM, а не по календарю',
    ],
  },
] as const;

export const SPECIAL_METHODS = [
  {
    id: 'active_recovery',
    title: 'Active recovery',
    rpeZone: 'recovery' as RpeZone,
    definition:
      'Активная разгрузка для удержания техники и психологического сброса без катаболизма.',
    pattern: '50% объёма, 20–50% веса, RPE 5–6',
    bullets: [
      'Используй после длинных тяжёлых блоков и перед соревновательной неделей',
      'Сохраняет нервно-мышечный паттерн, но не оставляет усталости',
      'Не путать с пропуском тренировки — упражнение должно остаться',
    ],
  },
  {
    id: 'pivot_block',
    title: 'Pivot block',
    rpeZone: 'recovery' as RpeZone,
    definition:
      'Короткий блок (1–2 недели) с заменой основных упражнений на родственные варианты ради ресенситизации.',
    pattern: '10–12 повт, RPE 5–6, новые движения (tempo bench, trap-bar walks, paused squat)',
    bullets: [
      'Вставляй, когда основной арсенал перестал давать прирост',
      'Снижает накопленный технический и психологический износ',
      'После блока возвращайся к привычным упражнениям с обновлённым откликом',
    ],
  },
  {
    id: 'rpe_stop',
    title: 'RPE-stop',
    rpeZone: 'moderate' as RpeZone,
    definition:
      'Авторегуляция: подход останавливается по достижению целевого RPE, а не на фиксированном числе повторений.',
    pattern: 'Целевой RPE 6–8, число повторов плавающее',
    bullets: [
      'Ставь, когда восстановление непредсказуемо (стресс, недосып, дефицит)',
      'Сохраняет качество техники в каждом подходе',
      'Главный инструмент натурального атлета без замеров на каждый подход',
    ],
  },
  {
    id: 'step_loading',
    title: 'Step loading',
    rpeZone: 'moderate' as RpeZone,
    definition:
      'Ступенчатая прогрессия: вес фиксирован, объём растёт по неделям, а можно зеркально — фиксировать объём и поднимать вес.',
    pattern: 'Нед 1: 3×5 · Нед 2: 4×5 · Нед 3: 5×5, всё на одной интенсивности RPE 6–8',
    bullets: [
      'Создаёт «ступеньку» перед более интенсивными блоками',
      'Подходит как объёмная, так и интенсивностная вариация — выбери по фазе',
      'Хорошо ложится в начало мезоцикла накопления',
    ],
  },
  {
    id: 'load_drop',
    title: 'Load drop / Top set + back-off',
    rpeZone: 'moderate' as RpeZone,
    definition:
      'Один тяжёлый top-set задаёт интенсивность, далее back-off подходы с пониженным весом добирают объём.',
    pattern: 'Top: 1×6 @ RPE 7 · Back-off: 3–4 × 6 на 5–10% ниже',
    bullets: [
      'Развивает рекрутирование волокон и морфологию через объём',
      'Балансирует силу и гипертрофию в одной сессии',
      'Удобно вписать в средний мезоцикл',
    ],
  },
  {
    id: 'total_reps',
    title: 'Total reps',
    rpeZone: 'moderate' as RpeZone,
    definition: 'Целевое количество повторений за тренировку, структура подходов свободная.',
    pattern: 'Например 40 повт @ RPE 7, разбивка как угодно (5×8 / 8×5 / drop-схемы)',
    bullets: [
      'Контролирует механическое напряжение, игнорируя количество подходов',
      'Полезно при работе со средними весами на гипертрофию',
      'Хорошо работает при ограниченном времени — закрываешь объём как удобно',
    ],
  },
  {
    id: 'wave_loading',
    title: 'Wave loading',
    rpeZone: 'heavy' as RpeZone,
    definition:
      'Внутрисессионное чередование веса и повторений волнами готовит ЦНС к самому тяжёлому подходу.',
    pattern: 'Волна 3-2-1: 5×3 · 5×2 · 5×1 на возрастающем весе, RPE 8–9',
    bullets: [
      'Психологически легче зайти в высокий вес после череды повторений',
      'Закрепляет ощущение тяжёлого подхода без выхода на максимум',
      'Используй в фазе интенсификации и подводки',
    ],
  },
  {
    id: 'bbm',
    title: 'BBM (top single + back-off)',
    rpeZone: 'heavy' as RpeZone,
    definition:
      'Подход Barbell Medicine: тяжёлая одиночка задаёт стимул, back-off подходы используют пост-активационную потенциацию.',
    pattern: '1×1 @ RPE 8 · затем 3–5 × 5 @ ~80% e1RM',
    bullets: [
      'Top-single «возбуждает» ЦНС, back-off ощущается легче ожидаемого',
      'Развивает силу и объём в одной сессии без выхода на максимум',
      'Строится вокруг динамического e1RM, а не разового тестового 1ПМ',
    ],
  },
  {
    id: 'rep_drop',
    title: 'Rep drop',
    rpeZone: 'heavy' as RpeZone,
    definition:
      'Высокая интенсивность с убывающим числом повторений в каждом подходе ради удержания RPE.',
    pattern: '6 / 5 / 4 / 3 на одном весе ≥85% 1ПМ, RPE ~9',
    bullets: [
      'Нервный акцент, минимум объёмной усталости',
      'Подходит, когда нужно поработать тяжело, но не сваливаться в отказ',
      'Не злоупотребляй — высокая стоимость для ЦНС',
    ],
  },
  {
    id: 'top_singles',
    title: 'Top singles',
    rpeZone: 'peak' as RpeZone,
    definition:
      'Череда одиночных повторений на 92–97% — практика локаута и психология стартового веса перед турниром.',
    pattern: '5–8 × 1 @ 92–97%, RPE 9–9.5, длинные паузы 3–5 мин',
    bullets: [
      'Максимальная специфичность к соревновательному упражнению',
      'Формирует уверенность в тяжёлом весе',
      'Используй в подводке, не в накоплении',
    ],
  },
  {
    id: 'rpt',
    title: 'RPT (reverse pyramid)',
    rpeZone: 'peak' as RpeZone,
    definition:
      'Reverse Pyramid Training: 1–2 максимально тяжёлых повторения, затем быстрый сброс веса на 10% и работа в остатках.',
    pattern: '1×2 @ RPE 9.5 · 1×4 @ −10% · 1×6 @ −20%',
    bullets: [
      'Минимальный объём, максимум интенсивности на топе',
      'Подходит при ограниченном времени и хорошем восстановлении',
      'Не подходит новичкам без техники',
    ],
  },
  {
    id: 'tapering',
    title: 'Tapering',
    rpeZone: 'peak' as RpeZone,
    definition:
      'Резкое снижение объёма при удержании высокой интенсивности — стратегический сброс перед пиком.',
    pattern: 'Объём −40…−60% за 1–2 недели, интенсивность держится RPE 9–10',
    bullets: [
      'Усталость уходит быстрее тренированности → форма «всплывает»',
      'Используется перед соревнованиями и тестовой неделей',
      'Длительность зависит от того, как долго ты держал тяжёлую работу',
    ],
  },
  {
    id: 'opener_practice',
    title: 'Opener practice',
    rpeZone: 'peak' as RpeZone,
    definition:
      'Тестовый подход на запланированный соревновательный «открыватель»: фиксирует e1RM и калибрует попытки.',
    pattern: '1–2 одиночки на запланированном открытом весе, RPE 8–9, за 1–2 недели до старта',
    bullets: [
      'Подтверждает реалистичность стартовой попытки',
      'Снимает тревогу перед соревнованием',
      'Делается на свежем теле, не в усталости',
    ],
  },
  {
    id: 'reactive_deload',
    title: 'Reactive deload',
    rpeZone: 'reactive' as RpeZone,
    definition:
      'Разгрузка по сигналу: запускается, когда e1RM падает две недели подряд или RPE на одном весе ползёт вверх.',
    pattern: '1 неделя на RPE 5, привычные движения, объём −40%',
    bullets: [
      'Главный инструмент эмерджентной модели',
      'Запускается данными, а не календарём',
      'Возвращайся к плану только после подтверждённого роста e1RM',
    ],
  },
] as const;

/**
 * Все группы лекций по главам — одна карта для валидации topicRef в learning-track.ts
 * и для L3-навигации «из тренировки в тему». Группы кардио — это сосудистые лекции
 * главы «Кардио и сосуды» (ANABOLIC_VESSELS); их UI-тексты лежат отдельно
 * (src/data/theory-cardio.ts).
 */
export const LECTURE_CHAPTER_GROUPS: Record<LectureChapterId, readonly LectureLessonGroup[]> = {
  basics: BASICS_LESSON_GROUPS,
  mtor: MTOR_LESSON_GROUPS,
  tiers: TIER_LESSON_GROUPS,
  top3: TOP3_LESSON_GROUPS,
  specs: SPECS_LESSON_GROUPS,
  tendons: TENDONS_LESSON_GROUPS,
  cardio: ANABOLIC_VESSELS_LESSON_GROUPS,
  mechanics: MECHANICS_LESSON_GROUPS,
  strength: STRENGTH_LESSON_GROUPS,
  progression: PROGRESSION_LESSON_GROUPS,
  'diabetes-habits': DIABETES_HABITS_LESSON_GROUPS,
  'late-dinner': LATE_DINNER_LESSON_GROUPS,
};
````

### `packages/shared/src/hooks/index.ts`
````
export * from './useCalculatorState.ts';
export * from './useBilling.ts';
export * from './useTrainingProgram.ts';
export * from './useTrainingProgramV3.ts';
export * from './useAuthSession.ts';
````

### `packages/shared/src/hooks/useAuthSession.ts`
````
import {useEffect, useMemo, useState} from 'react';
import type {UserData} from '../types/index.ts';
import type {TokenStorage} from '../types/auth.ts';
import {createApiClient} from '../utils/api.ts';
import {readDeviceSnapshot, readOutbox} from '../utils/offlineOutbox.ts';
import {passwordPolicyError, validatePassword} from '../utils/passwordValidation.ts';

export interface AuthSessionOptions {
  storage: TokenStorage;
  apiBaseUrl: string;
}

export function useAuthSession({storage, apiBaseUrl}: AuthSessionOptions) {
  // Stabilize the API client across renders so `loadUser` / `apiAuth`
  // are referentially equal until `apiBaseUrl` actually changes. This is
  // what lets us include them in the effect dependency array below
  // without re-fetching on every render.
  const {loadUser, apiAuth, apiLogout} = useMemo(() => createApiClient(apiBaseUrl), [apiBaseUrl]);

  const [token, setToken] = useState('');
  const [userName, setUserName] = useState('');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [sessionError, setSessionError] = useState('');

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [nameInput, setNameInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [pass2Input, setPass2Input] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    storage
      .load()
      .then(session => {
        if (cancelled) return;
        setToken(session.token);
        setUserName(session.userName);
      })
      .catch(() => {
        if (cancelled) return;
        setToken('');
        setUserName('');
      })
      .finally(() => {
        if (!cancelled) setSessionLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [storage]);

  useEffect(() => {
    let cancelled = false;

    if (sessionLoading || !userName || !token) {
      if (!sessionLoading) {
        // Defer the reset out of the synchronous effect body to satisfy
        // the `set-state-in-effect` rule. Behaviour is identical: we
        // only land in this branch when the session is no longer loading
        // and there is no active auth, so a microtask is enough to push
        // the setState past the current commit.
        queueMicrotask(() => {
          if (!cancelled) setUserData(null);
        });
      }
      return () => {
        cancelled = true;
      };
    }

    loadUser(userName, token)
      .then(async data => {
        if (cancelled) return;

        if (typeof localStorage !== 'undefined') {
          const pendingEdit = readOutbox(localStorage, userName);
          if (pendingEdit) {
            setSessionError('');
            setUserData(pendingEdit.data);
            return;
          }
        }

        if (data) {
          setSessionError('');
          setUserData(data);
          if (typeof localStorage !== 'undefined') {
            try {
              localStorage.setItem(`gym_user_data_${userName}`, JSON.stringify(data));
            } catch (e) {
              console.error('Failed to cache user data:', e);
            }
          }
          return;
        }

        await storage.clear();
        if (cancelled) return;

        setSessionError('');
        setToken('');
        setUserName('');
        setUserData(null);
      })
      .catch(error => {
        if (cancelled) return;

        if (typeof localStorage !== 'undefined') {
          try {
            const snapshot = readDeviceSnapshot(localStorage, userName);
            if (snapshot) {
              setSessionError('');
              setUserData(snapshot);
              console.info('Loaded user data from local snapshot (offline fallback)');
              return;
            }
          } catch (e) {
            console.error('Failed to read local user snapshot:', e);
          }
        }

        const isApiUnavailable = error instanceof Error && error.message === 'API_UNAVAILABLE';
        setSessionError(
          isApiUnavailable
            ? 'API недоступен. Запусти npm run dev — поднимет сервер на :3002 (порт 3001 часто занят).'
            : 'Не удалось загрузить данные. Проверь, что API-сервер запущен.',
        );
      });

    return () => {
      cancelled = true;
    };
  }, [loadUser, sessionLoading, storage, token, userName]);

  useEffect(() => {
    if (userData && userName && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(`gym_user_data_${userName}`, JSON.stringify(userData));
      } catch (e) {
        console.error('Failed to save user data to localStorage:', e);
      }
    }
  }, [userData, userName]);

  async function handleAuth() {
    const name = nameInput.trim();
    const pass = passInput;

    if (!name || !pass) {
      setAuthError('Заполни все поля');
      return;
    }

    if (authMode === 'register' && pass !== pass2Input) {
      setAuthError('Пароли не совпадают');
      return;
    }

    if (authMode === 'register') {
      const policyError = passwordPolicyError(pass);
      if (policyError) {
        setAuthError(policyError);
        return;
      }
      if (!validatePassword(pass).isValid) {
        setAuthError('Пароль не соответствует требованиям');
        return;
      }
    }

    setAuthLoading(true);
    setAuthError('');

    const result = await apiAuth(authMode, {name, password: pass});
    setAuthLoading(false);

    if (result.error) {
      setAuthError(result.error);
      return;
    }

    const nextToken = result.token ?? '';
    const nextName = result.name ?? name;

    await storage.save(nextToken, nextName);

    setToken(nextToken);
    setUserName(nextName);
    setNameInput('');
    setPassInput('');
    setPass2Input('');
  }

  async function handleLogout() {
    const activeToken = token;
    if (activeToken) {
      try {
        await apiLogout(activeToken);
      } catch {
        // Local clear still proceeds — revoke is best-effort if API is down.
      }
    }
    await storage.clear();
    setToken('');
    setUserName('');
    setUserData(null);
  }

  return {
    token,
    userName,
    userData,
    setUserData,
    sessionLoading,
    sessionError,
    authMode,
    setAuthMode,
    nameInput,
    setNameInput,
    passInput,
    setPassInput,
    pass2Input,
    setPass2Input,
    authError,
    setAuthError,
    authLoading,
    handleAuth,
    handleLogout,
  };
}
````

### `packages/shared/src/hooks/useBilling.ts`
````
import {useCallback, useEffect, useRef, useState} from 'react';
import type {BillingStatus, CheckoutResponse} from '../types/billing.ts';

export type BillingHookState =
  | {status: 'loading'}
  | {status: 'ready'; billing: BillingStatus}
  | {status: 'error'; message: string};

export interface UseBillingOptions {
  token: string;
  getBillingStatus: (token: string) => Promise<BillingStatus>;
  createCheckout: (token: string) => Promise<CheckoutResponse>;
  redirectToPayment?: (paymentUrl: string) => void;
  pollIntervalMs?: number;
  maxPollAttempts?: number;
}

const DEFAULT_POLL_INTERVAL_MS = 3000;
const DEFAULT_MAX_POLL_ATTEMPTS = 10;

export function useBilling({
  token,
  getBillingStatus,
  createCheckout,
  redirectToPayment,
  pollIntervalMs = DEFAULT_POLL_INTERVAL_MS,
  maxPollAttempts = DEFAULT_MAX_POLL_ATTEMPTS,
}: UseBillingOptions) {
  const [state, setState] = useState<BillingHookState>({status: 'loading'});
  const [isPolling, setIsPolling] = useState(false);
  const pollingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopPolling = useCallback(() => {
    if (pollingTimerRef.current) {
      clearTimeout(pollingTimerRef.current);
      pollingTimerRef.current = null;
    }
    setIsPolling(false);
  }, []);

  const refresh = useCallback(async (): Promise<BillingStatus | null> => {
    if (!token) {
      setState({status: 'error', message: 'Нет активной сессии'});
      return null;
    }

    try {
      const billing = await getBillingStatus(token);
      setState({status: 'ready', billing});
      return billing;
    } catch {
      setState({status: 'error', message: 'Не удалось получить статус оплаты'});
      return null;
    }
  }, [getBillingStatus, token]);

  const startPolling = useCallback(() => {
    stopPolling();
    setIsPolling(true);

    let attempts = 0;

    const poll = async () => {
      const billing = await refresh();
      if (billing?.premium) {
        stopPolling();
        return;
      }

      attempts += 1;
      if (attempts < maxPollAttempts && billing?.pendingPayment) {
        pollingTimerRef.current = setTimeout(() => {
          void poll();
        }, pollIntervalMs);
        return;
      }

      stopPolling();
    };

    void poll();
  }, [maxPollAttempts, pollIntervalMs, refresh, stopPolling]);

  const openCheckout = useCallback(async (): Promise<CheckoutResponse | null> => {
    if (!token) {
      setState({status: 'error', message: 'Нет активной сессии'});
      return null;
    }

    try {
      const checkout = await createCheckout(token);
      if (redirectToPayment) {
        redirectToPayment(checkout.paymentUrl);
      } else if (typeof window !== 'undefined') {
        window.location.assign(checkout.paymentUrl);
      }
      return checkout;
    } catch {
      setState({status: 'error', message: 'Не удалось создать платёж. Попробуй ещё раз.'});
      return null;
    }
  }, [createCheckout, redirectToPayment, token]);

  const handleReturnFromPayment = useCallback(
    (queryParam: string | null) => {
      if (queryParam === 'success') {
        startPolling();
        return;
      }
      void refresh();
    },
    [refresh, startPolling],
  );

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) void refresh();
    });
    return () => {
      cancelled = true;
      stopPolling();
    };
  }, [refresh, stopPolling]);

  return {
    state,
    isPolling,
    refresh,
    startPolling,
    stopPolling,
    openCheckout,
    handleReturnFromPayment,
  };
}
````

### `packages/shared/src/hooks/useCalculatorState.ts`
````
import {useCallback, useState} from 'react';
import {EXERCISES} from '../data/exercises.ts';
import type {SavedExercise, UserData} from '../types/index.ts';
import type {CalculationRequestPayload, CalculationSuccessResponse} from '../types/billing.ts';
import {isCalculationLimitError} from '../types/billing.ts';

export interface UseCalculatorStateOptions {
  token: string;
  userName: string;
  userData: UserData | null;
  setUserData: (value: UserData | null) => void;
  saveUser: (data: UserData, token: string) => Promise<{ok: boolean} | void> | void;
  calculate: (
    payload: CalculationRequestPayload,
    token: string,
  ) => Promise<CalculationSuccessResponse>;
  onLimitReached?: () => void;
  onCalculateSuccess?: () => void;
}

function createRequestId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function toSavedExercise(response: CalculationSuccessResponse): SavedExercise {
  return {
    exerciseKey: response.exerciseKey,
    testWeight: response.testWeight,
    testReps: response.testReps,
    oneRM: response.oneRM,
    date: response.date,
    ...(response.bodyWeight !== undefined ? {bodyWeight: response.bodyWeight} : {}),
  };
}

export function useCalculatorState({
  token,
  userName,
  userData,
  setUserData,
  saveUser,
  calculate,
  onLimitReached,
  onCalculateSuccess,
}: UseCalculatorStateOptions) {
  const [selectedExercise, setSelectedExercise] = useState('bench');
  const [testWeight, setTestWeight] = useState('');
  const [testBodyWeight, setTestBodyWeight] = useState('');
  const [testExtraWeight, setTestExtraWeight] = useState('');
  const [testReps, setTestReps] = useState('');
  const [activeResult, setActiveResult] = useState<SavedExercise | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculateError, setCalculateError] = useState<string | null>(null);
  const [isLimitReached, setIsLimitReached] = useState(false);
  const [pendingLockedResult, setPendingLockedResult] = useState(false);

  function resetInputs() {
    setTestWeight('');
    setTestReps('');
    setTestBodyWeight('');
    setTestExtraWeight('');
  }

  function resetCalculatorState() {
    setActiveResult(null);
    setSelectedExercise('bench');
    resetInputs();
    setCalculateError(null);
    setIsLimitReached(false);
    setPendingLockedResult(false);
  }

  function selectExercise(key: string) {
    setSelectedExercise(key);
    resetInputs();
    setCalculateError(null);
    setPendingLockedResult(false);
  }

  const handleCalculate = useCallback(async () => {
    if (!userData || !token) return;

    const config = EXERCISES[selectedExercise];
    if (!config) return;

    let payload: Omit<CalculationRequestPayload, 'requestId'>;

    if (config.usesBodyWeight || config.isPullup) {
      const bodyWeight = parseFloat(testBodyWeight);
      const extraWeight = parseFloat(testExtraWeight) || 0;
      if (!bodyWeight || bodyWeight < 1) return;

      payload = {
        exerciseKey: selectedExercise,
        testBodyWeight: bodyWeight,
        testExtraWeight: extraWeight,
        testReps: 0,
      };
    } else {
      const weight = parseFloat(testWeight);
      if (!weight || weight < 1) return;

      payload = {
        exerciseKey: selectedExercise,
        testWeight: weight,
        testReps: 0,
      };
    }

    const reps = parseInt(testReps, 10);
    if (!reps || reps < 1) return;
    payload.testReps = reps;

    setIsCalculating(true);
    setCalculateError(null);
    setIsLimitReached(false);
    setPendingLockedResult(false);

    const requestId = createRequestId();

    try {
      const response = await calculate({...payload, requestId}, token);
      const saved = toSavedExercise(response);

      const updated: UserData = {
        ...userData,
        name: userName,
        exercises: [
          ...userData.exercises.filter(exercise => exercise.exerciseKey !== selectedExercise),
          saved,
        ],
      };

      setUserData(updated);
      setActiveResult(saved);
      resetInputs();
      void saveUser(updated, token);
      onCalculateSuccess?.();
    } catch (error) {
      if (isCalculationLimitError(error)) {
        setIsLimitReached(true);
        setPendingLockedResult(true);
        onLimitReached?.();
        return;
      }

      setCalculateError(
        error instanceof Error ? error.message : 'Ошибка расчёта. Попробуй снова.',
      );
    } finally {
      setIsCalculating(false);
    }
  }, [
    calculate,
    onLimitReached,
    onCalculateSuccess,
    saveUser,
    selectedExercise,
    setUserData,
    testBodyWeight,
    testExtraWeight,
    testReps,
    testWeight,
    token,
    userData,
    userName,
  ]);

  function handleDelete(key: string) {
    if (!userData) return;

    const updated: UserData = {
      ...userData,
      exercises: userData.exercises.filter(exercise => exercise.exerciseKey !== key),
    };

    setUserData(updated);
    if (activeResult?.exerciseKey === key) setActiveResult(null);
    void saveUser(updated, token);
  }

  function handleSelectSaved(saved: SavedExercise) {
    setActiveResult(saved);
    setSelectedExercise(saved.exerciseKey);
    setPendingLockedResult(false);
    setCalculateError(null);
  }

  const clearPaywallLock = useCallback(() => {
    setPendingLockedResult(false);
    setIsLimitReached(false);
  }, []);

  return {
    selectedExercise,
    selectExercise,
    testWeight,
    setTestWeight,
    testBodyWeight,
    setTestBodyWeight,
    testExtraWeight,
    setTestExtraWeight,
    testReps,
    setTestReps,
    activeResult,
    isCalculating,
    calculateError,
    isLimitReached,
    pendingLockedResult,
    handleCalculate,
    handleDelete,
    handleSelectSaved,
    resetCalculatorState,
    clearPaywallLock,
  };
}
````

### `packages/shared/src/hooks/useJournal.ts`
````
import {useCallback, useMemo, useState} from 'react';
import type {JournalSession, JournalSet, UserData} from '../types/index.ts';
import {JOURNAL_LIMITS, todayLocalDate} from '../utils/journalLimits.ts';
import {buildPeakSeries, sessionPeak} from '../utils/journalMetrics.ts';

export interface UseJournalOptions {
  userData: UserData;
  exerciseKey: string;
  setUserData: (value: UserData) => void;
  saveUser: (data: UserData, token: string) => Promise<{ok: boolean; error?: string} | void>;
  token: string;
  onSaveError?: (message: string) => void;
}

export interface DraftSet {
  id: string;
  weight: string;
  reps: string;
  rpe: string;
  note: string;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const emptyDraft = (): DraftSet => ({id: generateId(), weight: '', reps: '', rpe: '', note: ''});

export function useJournal({
  userData,
  exerciseKey,
  setUserData,
  saveUser,
  token,
  onSaveError,
}: UseJournalOptions) {
  const today = todayLocalDate();
  const [draftSets, setDraftSets] = useState<DraftSet[]>([]);
  const [sessionNote, setSessionNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);

  const sessions = useMemo(
    () => (userData.journal ?? []).filter(session => session.exerciseKey === exerciseKey),
    [userData.journal, exerciseKey],
  );

  const todaySession = useMemo(
    () => sessions.find(session => session.date === today),
    [sessions, today],
  );

  const editingSession = useMemo(
    () => (editingSessionId ? sessions.find(session => session.id === editingSessionId) : null),
    [editingSessionId, sessions],
  );

  const chartPoints = useMemo(() => buildPeakSeries(sessions, 8), [sessions]);

  const history = useMemo(
    () => [...sessions].sort((a, b) => b.date.localeCompare(a.date)),
    [sessions],
  );

  const toDraftSets = useCallback(
    (sets: JournalSet[]): DraftSet[] =>
      sets.map(set => ({
        id: generateId(),
        weight: String(set.weight),
        reps: String(set.reps),
        rpe: set.rpe != null ? String(set.rpe) : '',
        note: set.note ?? '',
      })),
    [],
  );

  const loadTodayIntoDraft = useCallback(() => {
    if (todaySession) {
      setDraftSets(toDraftSets(todaySession.sets));
      setSessionNote(todaySession.sessionNote ?? '');
      return;
    }
    setDraftSets([]);
    setSessionNote('');
  }, [todaySession, toDraftSets]);

  const [prevExerciseKey, setPrevExerciseKey] = useState(exerciseKey);
  if (exerciseKey !== prevExerciseKey) {
    setPrevExerciseKey(exerciseKey);
    setEditingSessionId(null);
    if (todaySession) {
      setDraftSets(toDraftSets(todaySession.sets));
      setSessionNote(todaySession.sessionNote ?? '');
    } else {
      setDraftSets([]);
      setSessionNote('');
    }
  }

  const copyLastSession = useCallback(() => {
    const last = history.find(session => session.date !== today) ?? history[0];
    if (!last) return;
    setEditingSessionId(null);
    setDraftSets(toDraftSets(last.sets));
    setSessionNote(last.sessionNote ?? '');
  }, [history, today, toDraftSets]);

  const loadSessionIntoDraft = useCallback(
    (session: JournalSession) => {
      setEditingSessionId(session.id);
      setDraftSets(toDraftSets(session.sets));
      setSessionNote(session.sessionNote ?? '');
    },
    [toDraftSets],
  );

  const cancelEdit = useCallback(() => {
    setEditingSessionId(null);
    loadTodayIntoDraft();
  }, [loadTodayIntoDraft]);

  const addDraftRow = useCallback(() => {
    setDraftSets(current => {
      if (current.length >= JOURNAL_LIMITS.MAX_SETS_PER_SESSION) return current;
      return [...current, emptyDraft()];
    });
  }, []);

  const updateDraftSet = useCallback((index: number, patch: Partial<DraftSet>) => {
    setDraftSets(current =>
      current.map((set, setIndex) => (setIndex === index ? {...set, ...patch} : set)),
    );
  }, []);

  const removeDraftSet = useCallback((index: number) => {
    setDraftSets(current => current.filter((_, setIndex) => setIndex !== index));
  }, []);

  const persistJournal = useCallback(
    async (journal: JournalSession[]) => {
      const updated: UserData = {...userData, journal};
      setSaving(true);
      setUserData(updated);
      try {
        const result = await saveUser(updated, token);
        if (result && 'ok' in result && !result.ok) {
      const errMsg = 'error' in result && typeof result.error === 'string' ? result.error : 'Failed to save';
          throw new Error(errMsg);
        }
      } catch (e) {
        console.error('persistJournal error:', e);
        const isNetworkError = e instanceof Error && (
          e.message.toLowerCase().includes('fetch') ||
          e.message.toLowerCase().includes('network') ||
          e.message.toLowerCase().includes('load') ||
          e.message.toLowerCase().includes('http') ||
          e.message.toLowerCase().includes('status')
        );
        if (!isNetworkError) {
          onSaveError?.('Не удалось сохранить журнал. Попробуй снова.');
        } else {
          console.warn('Network error when saving journal (saved locally):', e);
        }
      } finally {
        setSaving(false);
      }
    },
    [onSaveError, saveUser, setUserData, token, userData],
  );

  const saveSession = useCallback(async () => {
    const sets = draftSets
      .map((set, index) => {
        const weight = parseFloat(set.weight);
        const reps = parseInt(set.reps, 10);
        if (!weight || weight <= 0 || !reps || reps < 1) return null;
        const normalized: JournalSet = {
          setIndex: index + 1,
          weight,
          reps,
        };
        const rpe = parseFloat(set.rpe);
        if (set.rpe.trim() && rpe >= 6 && rpe <= 10) normalized.rpe = rpe;
        if (set.note.trim()) {
          normalized.note = set.note.trim().slice(0, JOURNAL_LIMITS.MAX_SET_NOTE_LENGTH);
        }
        return normalized;
      })
      .filter((set): set is JournalSet => set !== null);

    if (sets.length === 0) {
      onSaveError?.('Добавь хотя бы один подход с весом и повторениями');
      return;
    }

    const now = new Date().toISOString();
    const targetSession = editingSession ?? todaySession;
    const sessionDate = editingSession?.date ?? today;

    const session: JournalSession = {
      id: targetSession?.id ?? crypto.randomUUID(),
      exerciseKey,
      date: sessionDate,
      sets,
      createdAt: targetSession?.createdAt ?? now,
      updatedAt: now,
      ...(sessionNote.trim()
        ? {sessionNote: sessionNote.trim().slice(0, JOURNAL_LIMITS.MAX_NOTE_LENGTH)}
        : {}),
    };

    const other = (userData.journal ?? []).filter(entry => entry.id !== session.id);
    await persistJournal([...other, session]);
    setEditingSessionId(null);
    if (session.date === today) {
      loadTodayIntoDraft();
    } else {
      setDraftSets([]);
      setSessionNote('');
    }
  }, [
    draftSets,
    editingSession,
    exerciseKey,
    loadTodayIntoDraft,
    onSaveError,
    persistJournal,
    sessionNote,
    today,
    todaySession,
    userData.journal,
  ]);

  const deleteSession = useCallback(
    async (id: string) => {
      const other = (userData.journal ?? []).filter(entry => entry.id !== id);
      await persistJournal(other);
      if (editingSessionId === id) {
        setEditingSessionId(null);
        loadTodayIntoDraft();
      }
    },
    [editingSessionId, loadTodayIntoDraft, persistJournal, userData.journal],
  );

  return {
    today,
    draftSets,
    sessionNote,
    setSessionNote,
    chartPoints,
    history,
    saving,
    editingSessionId,
    editingSession,
    peakLabel:
      draftSets.length > 0
        ? sessionPeak(
            draftSets.flatMap((set, index) => {
              const weight = parseFloat(set.weight);
              const reps = parseInt(set.reps, 10);
              if (!weight || !reps) return [];
              return [{setIndex: index + 1, weight, reps}];
            }),
          )
        : 0,
    loadTodayIntoDraft,
    copyLastSession,
    loadSessionIntoDraft,
    cancelEdit,
    addDraftRow,
    updateDraftSet,
    removeDraftSet,
    saveSession,
    deleteSession,
    emptyDraft,
  };
}
````

### `packages/shared/src/hooks/useJournalProgressChart.ts`
````
import {useMemo} from 'react';
import type {JournalSession} from '../types/index.ts';
import {
  sessionPeak,
  sessionHasWeights,
  sessionTopWeight,
  sessionTotalReps,
  sessionVolume,
} from '../utils/journalMetrics.ts';
import {sessionPeakWithReserve} from '../utils/reserve.ts';

const VIEW = {left: 56, right: 56, top: 28, bottom: 238, width: 800, barWidth: 40};
const DEFAULT_WEEK_COUNT = 8;
/** Horizontal Y-grid + left-axis labels — denser than 4, still readable (~35px gaps). */
const Y_GRID_COUNT = 7;
const Y_GRID_DIVISIONS = Y_GRID_COUNT - 1;
/** Extra SVG height under the plot for date + rest-gap labels. */
const VIEW_HEIGHT = 296;
const MS_PER_DAY = 86_400_000;

function calendarDaysBetween(prevDate: string, nextDate: string): number | null {
  const prev = Date.parse(`${prevDate}T12:00:00`);
  const next = Date.parse(`${nextDate}T12:00:00`);
  if (!Number.isFinite(prev) || !Number.isFinite(next)) return null;
  return Math.max(0, Math.round((next - prev) / MS_PER_DAY));
}

export interface JournalChartWeek {
  week: number;
  date: string | null;
  peak: number | null;
  peakAdjusted: number | null;
  rir: number | null;
  topWeight: number | null;
  totalReps: number | null;
  volume: number | null;
  setCount: number;
  hasData: boolean;
  /** Calendar days since the previous plotted session; null for the first. */
  restDaysSincePrev: number | null;
  x: number;
  y: number | null;
  yAdjusted: number | null;
  barX: number;
  barY: number | null;
  barHeight: number | null;
}

export interface JournalProgressChartModel {
  weekCount: number;
  journalWeeks: JournalChartWeek[];
  journalLinePath: string;
  journalAdjustedLinePath: string;
  viewBox: string;
  grid: number[];
  weightTicks: {y: number; value: number}[];
  latestPeak: number | null;
}

function linePath(points: {x: number; y: number}[]): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ');
}

function mapSessionsToWeeks(
  sessions: JournalSession[],
  weekCount: number,
): Map<number, JournalSession> {
  const sorted = [...sessions]
    .filter(sessionHasWeights)
    .sort((a, b) => a.date.localeCompare(b.date));
  const recent = sorted.slice(-weekCount);
  const map = new Map<number, JournalSession>();
  recent.forEach((session, index) => {
    map.set(index + 1, session);
  });
  return map;
}

export function buildJournalProgressChartModel(
  sessions: JournalSession[],
  weekCount: number = DEFAULT_WEEK_COUNT,
): JournalProgressChartModel {
  const slots = Math.max(weekCount, 1);
  const chartWidth = VIEW.width - VIEW.left - VIEW.right;
  const stepX = chartWidth / Math.max(1, slots - 1);
  const chartHeight = VIEW.bottom - VIEW.top;
  const sessionByWeek = mapSessionsToWeeks(sessions, slots);

  const journalPeaks = [...sessionByWeek.values()].map(session => sessionPeak(session.sets));
  const journalAdjustedPeaks = [...sessionByWeek.values()].map(session => sessionPeakWithReserve(session.sets)?.adjusted ?? null);
  const journalVolumes = [...sessionByWeek.values()].map(session => sessionVolume(session.sets));
  const maxJournalVolume = Math.max(...journalVolumes, 1);

  const allWeightValues = [...journalPeaks, ...journalAdjustedPeaks].filter(
    (value): value is number => Number.isFinite(value) && (value ?? 0) > 0,
  );
  const minWeight = allWeightValues.length ? Math.min(...allWeightValues) : 0;
  const maxWeight = allWeightValues.length ? Math.max(...allWeightValues) : 1;
  const weightSpan = Math.max(maxWeight - minWeight, 1);
  const weightTicks = Array.from({length: Y_GRID_COUNT}, (_, index) => {
    const ratio = 1 - index / Y_GRID_DIVISIONS;
    return {
      y: VIEW.top + index * (chartHeight / Y_GRID_DIVISIONS),
      value: Math.round((minWeight + weightSpan * ratio) * 10) / 10,
    };
  });

  const journalWeeks: JournalChartWeek[] = Array.from({length: slots}, (_, index) => {
    const week = index + 1;
    const session = sessionByWeek.get(week);
    const x = VIEW.left + stepX * index;
    const prevSession = index > 0 ? sessionByWeek.get(week - 1) : undefined;
    const restDaysSincePrev =
      session && prevSession
        ? calendarDaysBetween(prevSession.date, session.date)
        : null;

    if (!session) {
      return {
        week,
        date: null,
        peak: null,
        peakAdjusted: null,
        rir: null,
        topWeight: null,
        totalReps: null,
        volume: null,
        setCount: 0,
        hasData: false,
        restDaysSincePrev: null,
        x,
        y: null,
        yAdjusted: null,
        barX: x - VIEW.barWidth / 2,
        barY: null,
        barHeight: null,
      };
    }

    const peak = sessionPeak(session.sets);
    const reserve = sessionPeakWithReserve(session.sets);
    const peakAdjusted = reserve?.adjusted ?? null;
    const rir = reserve?.rir ?? null;
    const totalReps = sessionTotalReps(session.sets);
    const volume = sessionVolume(session.sets);
    const barHeight = (volume / maxJournalVolume) * chartHeight;

    return {
      week,
      date: session.date,
      peak,
      peakAdjusted,
      rir,
      topWeight: sessionTopWeight(session.sets),
      totalReps,
      volume,
      setCount: session.sets.length,
      hasData: true,
      restDaysSincePrev,
      x,
      y: VIEW.bottom - ((peak - minWeight) / weightSpan) * chartHeight,
      yAdjusted:
        peakAdjusted != null
          ? VIEW.bottom - ((peakAdjusted - minWeight) / weightSpan) * chartHeight
          : null,
      barX: x - VIEW.barWidth / 2,
      barY: VIEW.bottom - barHeight,
      barHeight,
    };
  });

  const journalPoints = journalWeeks
    .filter(week => week.hasData && week.y != null)
    .map(week => ({x: week.x, y: week.y!}));

  const journalAdjustedPoints = journalWeeks
    .filter(week => week.hasData && week.yAdjusted != null)
    .map(week => ({x: week.x, y: week.yAdjusted!}));

  const latestWithData = [...journalWeeks]
    .reverse()
    .find(week => week.hasData && week.peak != null);

  return {
    weekCount: slots,
    journalWeeks,
    journalLinePath: linePath(journalPoints),
    journalAdjustedLinePath: linePath(journalAdjustedPoints),
    viewBox: `0 0 ${VIEW.width} ${VIEW_HEIGHT}`,
    grid: Array.from(
      {length: Y_GRID_COUNT},
      (_, i) => VIEW.top + i * (chartHeight / Y_GRID_DIVISIONS),
    ),
    weightTicks,
    latestPeak: latestWithData?.peak ?? null,
  };
}

export function useJournalProgressChart(sessions: JournalSession[]) {
  return useMemo(() => buildJournalProgressChartModel(sessions), [sessions]);
}
````

### `packages/shared/src/hooks/useSplitConstructor.ts`
````
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {CATALOG_EXERCISES} from '../data/exercises.ts';
import {getSplitPreset, createSplitFromPreset} from '../data/split-presets.ts';
import {withDayScheme, withoutDayScheme} from '../data/split-schemes.ts';
import {withBlockSetMode} from '../data/split-blocks.ts';
import {withExercisePair, withoutExercisePair} from '../data/split-pairs.ts';
import type {
  CustomSplit,
  SavedExercise,
  SplitCalculation,
  SplitDayNumber,
  TrainingProfile,
  UserData,
  WeekScheme,
} from '../types/index.ts';
import type {TrainingDayDef} from '../types/index.ts';
import {
  getProfileExercises,
  upsertProfileExercise,
  removeProfileExercises,
} from '../utils/profile-exercises.ts';
import {
  areCalculationWeightsReady,
  copyExercisesForSplitKeys,
  missingExerciseKeys,
  splitExerciseKeys,
} from '../utils/split-weight-readiness.ts';

import {
  buildDayPreview,
  createDefaultSplit,
  mergeToTwoDays,
  validateSplit,
  migrateToCustomExercises,
} from '../utils/split-constructor.ts';
import {
  applyToggleCompletedDay,
  applyToggleCompletedWeek,
  isWeekEffectivelyDone,
} from '../utils/split-progress.ts';
import {resolveDeepLinkSplit, resolveSavedSplitSelection} from '../utils/split-selection.ts';
import {
  DEFAULT_PROFILE_ID,
  DEFAULT_PROFILE_NAME,
  ensureTrainingProfiles,
  profileNameOrFallback,
  upsertSplit,
  withEnsuredProfiles,
} from '../utils/training-profiles.ts';

export interface UseSplitConstructorOptions {
  userData: UserData;
  setUserData: (value: UserData) => void;
  saveUser: (data: UserData, token: string) => Promise<{ok: boolean; error?: string} | void>;
  token: string;
  initialSplitId?: string | null;
  onSplitIdChange?: (id: string | null) => void;
  onSaveError?: (message: string) => void;
}

function cloneSplit(split: CustomSplit): CustomSplit {
  return migrateToCustomExercises({
    ...split,
    days: split.days.map(day => ({...day, muscles: [...day.muscles]})),
  });
}

export function useSplitConstructor({
  userData,
  setUserData,
  saveUser,
  token,
  initialSplitId,
  onSplitIdChange,
  onSaveError,
}: UseSplitConstructorOptions) {
  const userDataRef = useRef(userData);
  useEffect(() => {
    userDataRef.current = userData;
  }, [userData]);

  const profileBundle = useMemo(() => ensureTrainingProfiles(userData), [userData]);
  const virtualProfile = useMemo<TrainingProfile>(
    () => ({
      id: DEFAULT_PROFILE_ID,
      name: DEFAULT_PROFILE_NAME,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }),
    [],
  );
  const profiles = useMemo(
    () => (profileBundle.profiles.length > 0 ? profileBundle.profiles : [virtualProfile]),
    [profileBundle.profiles, virtualProfile],
  );
  const activeProfileId = profileBundle.activeProfileId ?? profiles[0]?.id ?? DEFAULT_PROFILE_ID;
  const allSplits = profileBundle.splits;
  const activeSplitId = userData.activeSplitId ?? null;
  const savedSplits = useMemo(
    () => allSplits.filter(split => split.profileId === activeProfileId),
    [activeProfileId, allSplits],
  );
  const allCalculations = useMemo(() => {
    if (profileBundle.splitCalculations.length > 0) return profileBundle.splitCalculations;

    const legacySplit = allSplits.find(split => split.id === activeSplitId) ?? allSplits[0];
    const hasLegacyProgress =
      (legacySplit?.completedWeeks?.length ?? 0) > 0 ||
      (legacySplit?.completedDays?.length ?? 0) > 0;
    if (!legacySplit || !hasLegacyProgress) return [];

    return [
      {
        id: `legacy-${legacySplit.id}`,
        splitId: legacySplit.id,
        calculatedAt: legacySplit.updatedAt,
        split: cloneSplit(legacySplit),
        exercises: getProfileExercises(userData, activeProfileId).map(exercise => ({...exercise})),
      },
    ];
  }, [activeProfileId, activeSplitId, allSplits, profileBundle.splitCalculations, userData]);
  const calculations = useMemo(
    () =>
      allCalculations
        .filter(entry => entry.split.profileId === activeProfileId)
        .map(entry => ({...entry, splitId: entry.splitId ?? entry.split.id})),
    [activeProfileId, allCalculations],
  );
  const profileExercises = useMemo(
    () => getProfileExercises(userData, activeProfileId),
    [activeProfileId, userData],
  );
  const selectedSplitId = useMemo(() => {
    if (activeSplitId && savedSplits.some(split => split.id === activeSplitId))
      return activeSplitId;
    return null;
  }, [activeSplitId, savedSplits]);
  const calculationsForSelectedSplit = useMemo(() => {
    if (!selectedSplitId) return [];
    return calculations.filter(entry => (entry.splitId ?? entry.split.id) === selectedSplitId);
  }, [calculations, selectedSplitId]);
  const activeProfile = profiles.find(profile => profile.id === activeProfileId) ?? profiles[0];
  const [profileName, setProfileName] = useState(activeProfile?.name ?? DEFAULT_PROFILE_NAME);
  const [profileFocusKey, setProfileFocusKey] = useState(0);
  const profileNameDirty = useRef(false);
  const [prevProfileId, setPrevProfileId] = useState(activeProfileId);

  // Switching profiles resets the name field (adjust-state-during-render pattern).
  if (prevProfileId !== activeProfileId) {
    setPrevProfileId(activeProfileId);
    setProfileName(activeProfile?.name ?? DEFAULT_PROFILE_NAME);
  }

  useEffect(() => {
    profileNameDirty.current = false;
  }, [activeProfileId]);

  useEffect(() => {
    if (profileNameDirty.current) return;
    setProfileName(activeProfile?.name ?? DEFAULT_PROFILE_NAME);
  }, [activeProfile?.name, activeProfileId]);
  const [isDraftingNewSplit, setIsDraftingNewSplit] = useState(false);
  const [isDraftingNewCalculation, setIsDraftingNewCalculation] = useState(false);
  const [splitEditorOpen, setSplitEditorOpen] = useState(false);
  const [weightBaseOpen, setWeightBaseOpen] = useState(false);
  const [calculationExercises, setCalculationExercises] = useState<SavedExercise[] | null>(null);
  const autoCalcHashRef = useRef<string>('');
  const activeCalculation = isDraftingNewSplit
    ? undefined
    : isDraftingNewCalculation
      ? undefined
      : (calculationsForSelectedSplit.find(
          entry => entry.id === userData.activeSplitCalculationId,
        ) ??
        calculationsForSelectedSplit[0] ??
        calculations.find(entry => entry.id === userData.activeSplitCalculationId));
  const isEditingCalculation =
    activeCalculation !== undefined && activeCalculation.id === userData.activeSplitCalculationId;

  const resolveSavedSplit = useCallback(
    (preferredId?: string | null): CustomSplit | undefined =>
      resolveSavedSplitSelection(savedSplits, preferredId, activeSplitId),
    [activeSplitId, savedSplits],
  );

  const [draft, setDraft] = useState<CustomSplit>(() => {
    const fromUrl = resolveDeepLinkSplit(allSplits, initialSplitId);
    if (fromUrl) return cloneSplit(fromUrl);
    const existing = resolveSavedSplit(initialSplitId);
    if (existing) return cloneSplit(existing);
    const fallback = resolveSavedSplitSelection(savedSplits, null, activeSplitId);
    if (fallback) return cloneSplit(fallback);
    const fresh = migrateToCustomExercises(createDefaultSplit());
    fresh.profileId = activeProfileId;
    return fresh;
  });
  const [previewWeek, setPreviewWeek] = useState(0);
  const hydratedUrlIdRef = useRef<string | null>(null);

  useEffect(() => {
    const found = resolveSavedSplit(initialSplitId);
    if (!found) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setDraft(current => {
        const isUnsavedDraft = !savedSplits.some(split => split.id === current.id);
        if (isUnsavedDraft && current.id !== found.id) return current;
        if (current.id !== found.id) return cloneSplit(found);
        // Prefer newer saved snapshot (login reload / concurrent persist) without
        // clobbering in-progress local edits that share the same updatedAt.
        if (found.updatedAt > current.updatedAt) return cloneSplit(found);
        return current;
      });
    });
    return () => {
      cancelled = true;
    };
  }, [initialSplitId, resolveSavedSplit, savedSplits]);

  useEffect(() => {
    if (!initialSplitId) {
      hydratedUrlIdRef.current = null;
      return;
    }
    const found = resolveDeepLinkSplit(allSplits, initialSplitId);
    if (!found) return;
    const current = userDataRef.current;
    const profileId = found.profileId ?? current.activeProfileId ?? activeProfileId;
    const alreadyActive =
      current.activeSplitId === found.id &&
      (current.activeProfileId ?? activeProfileId) === profileId;
    if (alreadyActive && hydratedUrlIdRef.current === initialSplitId) return;
    hydratedUrlIdRef.current = initialSplitId;
    const forSplit = allCalculations.filter(
      entry => (entry.splitId ?? entry.split.id) === found.id,
    );
    setIsDraftingNewSplit(false);
    setIsDraftingNewCalculation(false);
    setCalculationExercises(null);
    setDraft(cloneSplit(found));
    if (alreadyActive) return;
    const updated: UserData = {
      ...withEnsuredProfiles(current),
      activeProfileId: profileId,
      splits: allSplits,
      activeSplitId: found.id,
      splitCalculations: allCalculations,
      activeSplitCalculationId: forSplit[0]?.id,
    };
    userDataRef.current = updated;
    setUserData(updated);
    onSplitIdChange?.(found.id);
    void saveUser(updated, token);
  }, [
    activeProfileId,
    allCalculations,
    allSplits,
    initialSplitId,
    onSplitIdChange,
    saveUser,
    setUserData,
    token,
  ]);

  const validationError = useMemo(() => validateSplit(draft), [draft]);

  const previewSplit =
    isEditingCalculation || isDraftingNewCalculation ? draft : (activeCalculation?.split ?? draft);
  const previewExercises = calculationExercises ?? activeCalculation?.exercises ?? profileExercises;
  const weightReadinessKeys = useMemo(() => {
    const split = selectedSplitId
      ? (savedSplits.find(entry => entry.id === selectedSplitId) ?? previewSplit)
      : previewSplit;
    return splitExerciseKeys(split);
  }, [previewSplit, savedSplits, selectedSplitId]);
  const weightsReady = useMemo(
    () => areCalculationWeightsReady(weightReadinessKeys, previewExercises),
    [previewExercises, weightReadinessKeys],
  );
  const missingWeightKeys = useMemo(
    () => missingExerciseKeys(weightReadinessKeys, previewExercises),
    [previewExercises, weightReadinessKeys],
  );

  const dayPreviews = useMemo(() => {
    return previewSplit.days.map(day => {
      const exercises = buildDayPreview({
        split: previewSplit,
        dayNumber: day.dayNumber,
        weekIndex: previewWeek,
        savedExercises: previewExercises,
      });
      const dayDef: TrainingDayDef = {
        dayNumber: day.dayNumber,
        name: day.label ?? `День ${day.dayNumber}`,
        exerciseKeys: exercises.map(row => row.key),
      };
      return {day, dayDef, exercises};
    });
  }, [previewExercises, previewSplit, previewWeek]);

  const updateDraft = useCallback((patch: Partial<CustomSplit>) => {
    setDraft(current => ({...current, ...patch, updatedAt: new Date().toISOString()}));
  }, []);


  const setDaysPerWeek = useCallback((daysPerWeek: 2 | 3 | 4) => {
    setDraft(current => {
      const customExercises = {...(current.customExercisesByDay ?? {})};

      if (daysPerWeek === 2) {
        const day2List = customExercises[2] ?? [];
        const day3List = customExercises[3] ?? [];
        const day4List = customExercises[4] ?? [];
        const merged = [...day2List];
        for (const key of [...day3List, ...day4List]) {
          if (!merged.includes(key)) merged.push(key);
        }
        customExercises[2] = merged;
        delete customExercises[3];
        delete customExercises[4];
      } else if (daysPerWeek === 3) {
        if (!customExercises[3]) customExercises[3] = [];
        const day4List = customExercises[4] ?? [];
        const day3List = [...(customExercises[3] ?? [])];
        for (const key of day4List) {
          if (!day3List.includes(key)) day3List.push(key);
        }
        customExercises[3] = day3List;
        delete customExercises[4];
      } else {
        if (!customExercises[3]) customExercises[3] = [];
        if (!customExercises[4]) customExercises[4] = [];
      }

      const days = Array.from({length: daysPerWeek}, (_, i) => ({
        dayNumber: (i + 1) as SplitDayNumber,
        muscles: [] as CustomSplit['days'][number]['muscles'],
      }));

      return {
        ...current,
        daysPerWeek,
        days,
        customExercisesByDay: customExercises,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const namedProfiles = useCallback((): TrainingProfile[] => {
    const name = profileNameOrFallback(profileName, activeProfileId);
    const now = new Date().toISOString();
    return profiles.map(profile =>
      profile.id === activeProfileId ? {...profile, name, updatedAt: now} : profile,
    );
  }, [activeProfileId, profileName, profiles]);

  const makeSplitOwn = useCallback(async () => {
    const stamped = {...draft, sourcePresetId: undefined, updatedAt: new Date().toISOString()};
    setDraft(stamped);
    const updated: UserData = {
      ...withEnsuredProfiles(userData),
      profiles: namedProfiles(),
      activeProfileId,
      splits: allSplits.map(split => (split.id === stamped.id ? stamped : split)),
      activeSplitId: stamped.id,
      splitCalculations: allCalculations,
      activeSplitCalculationId: userData.activeSplitCalculationId,
    };
    setUserData(updated);
    try {
      await saveUser(updated, token);
    } catch (e) {
      console.error('makeSplitOwn error:', e);
      onSaveError?.('Не удалось сохранить изменения');
    }
  }, [activeProfileId, allCalculations, allSplits, draft, namedProfiles, onSaveError, saveUser, setUserData, token, userData]);


  const saveSplit = useCallback(async () => {
    const error = validateSplit(draft);
    if (error) {
      onSaveError?.(error);
      return;
    }

    const stamped = {...draft, profileId: activeProfileId, updatedAt: new Date().toISOString()};
    const nextProfiles = namedProfiles();
    const updated: UserData = {
      ...withEnsuredProfiles(userData),
      profiles: nextProfiles,
      activeProfileId,
      splits: upsertSplit(allSplits, stamped),
      activeSplitId: stamped.id,
    };

    setIsDraftingNewSplit(false);
    setSplitEditorOpen(false);
    setUserData(updated);
    onSplitIdChange?.(draft.id);

    try {
      const result = await saveUser(updated, token);
      if (result && 'ok' in result && !result.ok) {
        const errMsg =
          'error' in result && typeof result.error === 'string' ? result.error : 'Failed to save';
        throw new Error(errMsg);
      }
    } catch (e) {
      console.error('saveSplit error:', e);
      const isNetworkError =
        e instanceof Error &&
        (e.message.toLowerCase().includes('fetch') ||
          e.message.toLowerCase().includes('network') ||
          e.message.toLowerCase().includes('load') ||
          e.message.toLowerCase().includes('http') ||
          e.message.toLowerCase().includes('status') ||
          e.message.toLowerCase().includes('сесси') ||
          e.message.toLowerCase().includes('соедине'));
      if (!isNetworkError) {
        onSaveError?.(
          e instanceof Error && e.message && e.message !== 'Failed to save'
            ? `Не удалось сохранить сплит: ${e.message}`
            : 'Не удалось сохранить сплит',
        );
      } else {
        console.warn('Network error during saveSplit (changes saved locally):', e);
      }
    }
  }, [
    activeProfileId,
    allSplits,
    draft,
    namedProfiles,
    onSaveError,
    onSplitIdChange,
    saveUser,
    setUserData,
    token,
    userData,
  ]);

  const calculateSplit = useCallback(async (): Promise<string | null> => {
    const splitSource = draft;
    const error = validateSplit(splitSource);
    if (error) {
      onSaveError?.(error);
      return null;
    }

    const calculatedAt = new Date().toISOString();
    const savedDraft = cloneSplit({
      ...splitSource,
      profileId: activeProfileId,
      updatedAt: calculatedAt,
    });
    const snapshot = cloneSplit({
      ...savedDraft,
      completedWeeks: undefined,
      completedDays: undefined,
    });
    const isUpdatingCalculation =
      !isDraftingNewSplit &&
      activeCalculation !== undefined &&
      activeCalculation.id === userData.activeSplitCalculationId;
    const exerciseSnapshot = (calculationExercises ?? previewExercises).map(exercise => ({
      ...exercise,
    }));
    const calculation: SplitCalculation = {
      id: isUpdatingCalculation ? activeCalculation.id : crypto.randomUUID(),
      splitId: savedDraft.id,
      calculatedAt,
      split: snapshot,
      exercises: exerciseSnapshot,
    };
    const updated: UserData = {
      ...withEnsuredProfiles(userData),
      profiles: namedProfiles(),
      activeProfileId,
      splits: upsertSplit(allSplits, savedDraft),
      activeSplitId: savedDraft.id,
      splitCalculations: [
        calculation,
        ...allCalculations.filter(entry => entry.id !== calculation.id),
      ].slice(0, 50),
      activeSplitCalculationId: calculation.id,
    };

    setIsDraftingNewSplit(false);
    setIsDraftingNewCalculation(false);
    setCalculationExercises(null);
    setDraft(savedDraft);
    setPreviewWeek(0);
    setUserData(updated);
    onSplitIdChange?.(savedDraft.id);

    try {
      const result = await saveUser(updated, token);
      if (result && 'ok' in result && !result.ok) {
        throw new Error(
          'error' in result && typeof result.error === 'string' ? result.error : 'Failed to save',
        );
      }
      return calculation.id;
    } catch (error_) {
      onSaveError?.(
        error_ instanceof Error && error_.message !== 'Failed to save'
          ? `Не удалось сохранить расчёт: ${error_.message}`
          : 'Не удалось сохранить расчёт',
      );
      return null;
    }
  }, [
    activeCalculation,
    activeProfileId,
    allCalculations,
    allSplits,
    draft,
    namedProfiles,
    onSaveError,
    onSplitIdChange,
    saveUser,
    setUserData,
    token,
    userData,
    isDraftingNewSplit,
    calculationExercises,
    previewExercises,
  ]);

  const selectCalculation = useCallback(
    (id: string) => {
      const calculation = calculations.find(entry => entry.id === id);
      if (!calculation) return;

      setIsDraftingNewSplit(false);
      const nextWeek = Array.from({length: 8}, (_, index) => index).find(
        week => !isWeekEffectivelyDone(calculation.split, week),
      );
      const updated: UserData = {
        ...withEnsuredProfiles(userData),
        profiles: namedProfiles(),
        activeProfileId,
        splits: allSplits,
        activeSplitId: calculation.split.id,
        splitCalculations: allCalculations,
        activeSplitCalculationId: calculation.id,
      };

      setIsDraftingNewCalculation(false);
      setCalculationExercises(null);
      setDraft(cloneSplit(calculation.split));
      setPreviewWeek(nextWeek ?? 7);
      setUserData(updated);
      onSplitIdChange?.(calculation.split.id);
      void saveUser(updated, token);
    },
    [
      activeProfileId,
      allCalculations,
      allSplits,
      calculations,
      namedProfiles,
      onSplitIdChange,
      saveUser,
      setUserData,
      token,
      userData,
    ],
  );

  const deleteCalculation = useCallback(
    async (id: string) => {
      const calculation = calculations.find(entry => entry.id === id);
      if (!calculation) return;

      const isLegacy = id.startsWith('legacy-');
      const storedCalculations = userData.splitCalculations ?? [];
      const hasStoredCalculations = storedCalculations.length > 0;

      const nextCalculations = allCalculations.filter(entry => entry.id !== id);
      const nextInProfile = nextCalculations.find(
        entry => entry.split.profileId === activeProfileId,
      );

      const wasActive =
        userData.activeSplitCalculationId === id ||
        activeCalculation?.id === id ||
        (!userData.activeSplitCalculationId && calculations[0]?.id === id);

      let nextSplits = allSplits;
      if (isLegacy || !hasStoredCalculations) {
        const legacySplitId = isLegacy ? id.slice('legacy-'.length) : calculation.split.id;
        nextSplits = allSplits.map(split =>
          split.id === legacySplitId
            ? {
                ...split,
                completedWeeks: undefined,
                completedDays: undefined,
                updatedAt: new Date().toISOString(),
              }
            : split,
        );
      }

      let nextActiveCalculationId = userData.activeSplitCalculationId;
      let nextActiveSplitId = userData.activeSplitId;

      if (wasActive) {
        if (nextInProfile) {
          nextActiveCalculationId = nextInProfile.id;
          nextActiveSplitId = nextInProfile.split.id;
          setDraft(cloneSplit(nextInProfile.split));
          const nextWeek = Array.from({length: 8}, (_, index) => index).find(
            week => !isWeekEffectivelyDone(nextInProfile.split, week),
          );
          setPreviewWeek(nextWeek ?? 7);
          onSplitIdChange?.(nextInProfile.split.id);
        } else {
          nextActiveCalculationId = undefined;
          setPreviewWeek(0);
        }
      }

      const updated: UserData = {
        ...withEnsuredProfiles(userData),
        profiles: namedProfiles(),
        activeProfileId,
        splits: nextSplits,
        splitCalculations: nextCalculations,
        activeSplitCalculationId: nextActiveCalculationId,
        activeSplitId: nextActiveSplitId,
      };

      setUserData(updated);

      try {
        const result = await saveUser(updated, token);
        if (result && 'ok' in result && !result.ok) {
          throw new Error(
            'error' in result && typeof result.error === 'string' ? result.error : 'Failed to save',
          );
        }
      } catch (error_) {
        onSaveError?.(
          error_ instanceof Error && error_.message !== 'Failed to save'
            ? `Не удалось удалить расчёт: ${error_.message}`
            : 'Не удалось удалить расчёт',
        );
      }
    },
    [
      activeCalculation?.id,
      activeProfileId,
      allCalculations,
      allSplits,
      calculations,
      namedProfiles,
      onSaveError,
      onSplitIdChange,
      saveUser,
      setUserData,
      token,
      userData,
    ],
  );

  const createNewSplit = useCallback(() => {
    // «+ Новый» применяется к названию, введённому в тулбаре: имя обязано
    // сохраниться. Сбрасываем на «Сплит N» только когда драфт зеркалит
    // сохранённый сплит без правок имени.
    const selectedSaved = isDraftingNewSplit
      ? undefined
      : savedSplits.find(entry => entry.id === draft.id);
    const typedName = draft.name.trim();
    const keptName =
      isDraftingNewSplit || !selectedSaved
        ? typedName
        : selectedSaved.name === draft.name
          ? ''
          : typedName;
    const split = migrateToCustomExercises(
      createDefaultSplit(keptName.length > 0 ? keptName : `Сплит ${savedSplits.length + 1}`),
    );
    split.profileId = activeProfileId;
    setIsDraftingNewSplit(true);
    setSplitEditorOpen(true);
    setIsDraftingNewCalculation(false);
    setCalculationExercises(null);
    setDraft(split);
    onSplitIdChange?.(null);
  }, [activeProfileId, draft, isDraftingNewSplit, onSplitIdChange, savedSplits]);

  // «+ Новый сплит» из тулбара: создаёт сплит и сразу сохраняет его,
  // затем сразу открываем его для редактирования как обычный сохранённый сплит.
  const createSavedSplit = useCallback(
    (options?: {name?: string; daysPerWeek?: 2 | 3 | 4; presetId?: string}) => {
      const explicitName = options?.name?.trim();
      const selectedSaved = isDraftingNewSplit
        ? undefined
        : savedSplits.find(entry => entry.id === draft.id);
      const typedName = draft.name.trim();
      const keptName =
        isDraftingNewSplit || !selectedSaved
          ? typedName
          : selectedSaved.name === draft.name
            ? ''
            : typedName;
      const splitName =
        explicitName && explicitName.length > 0
          ? explicitName
          : keptName.length > 0
            ? keptName
            : `Сплит ${savedSplits.length + 1}`;
      const preset = options?.presetId ? getSplitPreset(options.presetId) : undefined;
      const split = preset
        ? createSplitFromPreset(preset, {name: splitName})
        : migrateToCustomExercises(createDefaultSplit(splitName));
      split.profileId = activeProfileId;
      if (!preset && options?.daysPerWeek && options.daysPerWeek !== split.daysPerWeek) {
        split.daysPerWeek = options.daysPerWeek;
        const customExercises = {...(split.customExercisesByDay ?? {})};
        if (options.daysPerWeek === 2) {
          const merged = [...(customExercises[2] ?? [])];
          for (const key of [...(customExercises[3] ?? []), ...(customExercises[4] ?? [])]) {
            if (!merged.includes(key)) merged.push(key);
          }
          customExercises[2] = merged;
          delete customExercises[3];
          delete customExercises[4];
          split.days = mergeToTwoDays(split.days);
        } else {
          customExercises[3] = customExercises[3] ?? [];
          customExercises[4] = customExercises[4] ?? [];
          split.days = [...split.days, {dayNumber: 4, muscles: []}];
        }
        split.customExercisesByDay = customExercises;
      }
      const stamped: CustomSplit = {
        ...split,
        profileId: activeProfileId,
        updatedAt: new Date().toISOString(),
      };

      setIsDraftingNewSplit(false);
      setSplitEditorOpen(false);
      setIsDraftingNewCalculation(false);
      setCalculationExercises(null);
      setDraft(cloneSplit(stamped));

      const updated: UserData = {
        ...withEnsuredProfiles(userData),
        profiles: namedProfiles(),
        activeProfileId,
        splits: upsertSplit(allSplits, stamped),
        activeSplitId: stamped.id,
        // У нового сплита расчётов нет — не наследуем расчёт предыдущего
        // сплита, иначе редактор откроется с чужими упражнениями.
        activeSplitCalculationId: undefined,
      };
      setUserData(updated);
      onSplitIdChange?.(stamped.id);
      void saveUser(updated, token);
    },
    [
      activeProfileId,
      allSplits,
      draft,
      isDraftingNewSplit,
      namedProfiles,
      onSplitIdChange,
      saveUser,
      savedSplits,
      setUserData,
      token,
      userData,
    ],
  );

  const duplicateLast = useCallback(() => {
    const last = savedSplits[0];
    if (!last) return;
    const copy: CustomSplit = migrateToCustomExercises({
      ...last,
      id: crypto.randomUUID(),
      profileId: activeProfileId,
      name: `${last.name} (копия)`,
      sourcePresetId: undefined,
      days: last.days.map(day => ({...day, muscles: []})),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setIsDraftingNewSplit(true);
    setDraft(copy);
    onSplitIdChange?.(copy.id);
  }, [activeProfileId, onSplitIdChange, savedSplits]);

  const selectSplit = useCallback(
    (id: string) => {
      const found = savedSplits.find(split => split.id === id);
      if (!found) return;
      setIsDraftingNewSplit(false);
      setSplitEditorOpen(false);
      setIsDraftingNewCalculation(false);
      setCalculationExercises(null);
      setDraft(cloneSplit(found));
      const forSplit = calculations.filter(entry => (entry.splitId ?? entry.split.id) === id);
      const nextCalcId = forSplit[0]?.id;
      const updated: UserData = {
        ...withEnsuredProfiles(userData),
        profiles: namedProfiles(),
        activeProfileId,
        splits: allSplits,
        activeSplitId: id,
        splitCalculations: allCalculations,
        activeSplitCalculationId: nextCalcId,
      };
      setUserData(updated);
      onSplitIdChange?.(id);
      void saveUser(updated, token);
    },
    [
      activeProfileId,
      allCalculations,
      allSplits,
      calculations,
      namedProfiles,
      onSplitIdChange,
      savedSplits,
      saveUser,
      setUserData,
      token,
      userData,
    ],
  );

  const moveExercise = useCallback(
    (exerciseKey: string, fromDay: SplitDayNumber, toDay: SplitDayNumber) => {
      if (!CATALOG_EXERCISES[exerciseKey]) return;
      setDraft(current => {
        const customExercises = {...(current.customExercisesByDay ?? {})};

        const fromList = customExercises[fromDay] ?? [];
        customExercises[fromDay] = fromList.filter(key => key !== exerciseKey);

        const toList = [...(customExercises[toDay] ?? [])];
        if (!toList.includes(exerciseKey)) {
          toList.push(exerciseKey);
        }
        customExercises[toDay] = toList;

        return {
          ...current,
          customExercisesByDay: customExercises,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [],
  );

  const addExerciseToDay = useCallback((exerciseKey: string, targetDay: SplitDayNumber) => {
    if (!CATALOG_EXERCISES[exerciseKey]) return;
    setDraft(current => {
      const customExercises = {...(current.customExercisesByDay ?? {})};
      const dayList = [...(customExercises[targetDay] ?? [])];
      if (!dayList.includes(exerciseKey)) {
        dayList.push(exerciseKey);
      }
      customExercises[targetDay] = dayList;

      return {
        ...current,
        customExercisesByDay: customExercises,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  /** Copy exercise to another day without removing it from the source day. */
  const duplicateExerciseToDay = useCallback(
    (exerciseKey: string, targetDay: SplitDayNumber) => {
      addExerciseToDay(exerciseKey, targetDay);
    },
    [addExerciseToDay],
  );

  const removeExercise = useCallback((exerciseKey: string, dayNumber: SplitDayNumber) => {
    setDraft(current => {
      const customExercises = {...(current.customExercisesByDay ?? {})};
      const dayList = customExercises[dayNumber] ?? [];
      customExercises[dayNumber] = dayList.filter(key => key !== exerciseKey);

      return {
        ...current,
        customExercisesByDay: customExercises,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  /**
   * Схема подходов упражнения в дне (S1): null = вернуть схему программы.
   */
  const setDayScheme = useCallback(
    (exerciseKey: string, dayNumber: SplitDayNumber, scheme: WeekScheme | null) => {
      setDraft(current =>
        scheme
          ? withDayScheme({split: current, dayNumber, exerciseKey, scheme})
          : withoutDayScheme({split: current, dayNumber, exerciseKey}),
      );
    },
    [],
  );

  /** Связка упражнений дня (S3): null = разорвать связь. */
  const setExercisePair = useCallback(
    (exerciseKey: string, dayNumber: SplitDayNumber, partnerKey: string | null) => {
      setDraft(current =>
        partnerKey
          ? withExercisePair({
              split: current,
              dayNumber,
              a: exerciseKey,
              b: partnerKey,
            })
          : withoutExercisePair({split: current, dayNumber, exerciseKey}),
      );
    },
    [],
  );

  /** Запись setMode/cluster в блок дня (Фаза 8.2/9.1). */
  const setBlockSetMode = useCallback(
    (
      dayNumber: SplitDayNumber,
      blockId: string,
      setMode: 'linear' | 'pyramid' | 'cluster',
      cluster?: {miniReps: number; intraRestSec: number},
    ) => {
      setDraft(current => withBlockSetMode(current, dayNumber, blockId, setMode, cluster));
    },
    [],
  );
  const setExerciseOneRM = useCallback(
    (
      exerciseKey: string,
      oneRM: number,
      testWeight?: number,
      testReps?: number,
      bodyWeight?: number,
    ) => {
      if (!CATALOG_EXERCISES[exerciseKey] || !Number.isFinite(oneRM) || oneRM <= 0) return;

      const existing = getProfileExercises(userData, activeProfileId).find(
        exercise => exercise.exerciseKey === exerciseKey,
      );
      const saved: SavedExercise = existing
        ? {
            ...existing,
            oneRM,
            testWeight: testWeight ?? existing.testWeight,
            testReps: testReps ?? existing.testReps,
            bodyWeight: bodyWeight ?? existing.bodyWeight,
            date: new Date().toLocaleDateString('ru-RU'),
          }
        : {
            exerciseKey,
            testWeight: testWeight ?? oneRM,
            testReps: testReps ?? 1,
            oneRM,
            bodyWeight,
            date: new Date().toLocaleDateString('ru-RU'),
          };

      const ensured = withEnsuredProfiles(userData);
      const withProfile = upsertProfileExercise(ensured, activeProfileId, saved);
      const updated: UserData = {
        ...withProfile,
        exercises: [
          ...userData.exercises.filter(exercise => exercise.exerciseKey !== exerciseKey),
          saved,
        ],
      };

      setUserData(updated);

      void saveUser(updated, token)
        .then(result => {
          if (result && 'ok' in result && !result.ok) {
            const errMsg =
              'error' in result && typeof result.error === 'string' ? result.error : '';
            const isNetworkError =
              errMsg.toLowerCase().includes('fetch') ||
              errMsg.toLowerCase().includes('network') ||
              errMsg.toLowerCase().includes('load') ||
              errMsg.toLowerCase().includes('http') ||
              errMsg.toLowerCase().includes('status');
            if (!isNetworkError) {
              onSaveError?.('Не удалось сохранить силовые показатели');
            } else {
              console.warn('Network error when saving 1RM (saved locally):', errMsg);
            }
          }
        })
        .catch(e => {
          console.error('setExerciseOneRM error:', e);
        });
    },
    [activeProfileId, onSaveError, saveUser, setUserData, token, userData],
  );

  const setCalculationExerciseOneRM = useCallback(
    (
      exerciseKey: string,
      oneRM: number,
      testWeight?: number,
      testReps?: number,
      bodyWeight?: number,
    ) => {
      if (!CATALOG_EXERCISES[exerciseKey] || !Number.isFinite(oneRM) || oneRM <= 0) return;
      setCalculationExercises(current => {
        const base = current ?? previewExercises;
        const existing = base.find(exercise => exercise.exerciseKey === exerciseKey);
        const saved: SavedExercise = existing
          ? {
              ...existing,
              oneRM,
              testWeight: testWeight ?? existing.testWeight,
              testReps: testReps ?? existing.testReps,
              bodyWeight: bodyWeight ?? existing.bodyWeight,
              date: new Date().toLocaleDateString('ru-RU'),
            }
          : {
              exerciseKey,
              testWeight: testWeight ?? oneRM,
              testReps: testReps ?? 1,
              oneRM,
              bodyWeight,
              date: new Date().toLocaleDateString('ru-RU'),
            };
        return [...base.filter(exercise => exercise.exerciseKey !== exerciseKey), saved];
      });
    },
    [previewExercises],
  );

  const resolveCalculations = useCallback((data: UserData): SplitCalculation[] => {
    const ensured = ensureTrainingProfiles(data);
    const stored = ensured.splitCalculations;
    if (stored.length > 0) return stored;

    const splits = ensured.splits;
    const legacySplit =
      splits.find(split => split.id === (data.activeSplitId ?? null)) ?? splits[0];
    const hasLegacyProgress =
      (legacySplit?.completedWeeks?.length ?? 0) > 0 ||
      (legacySplit?.completedDays?.length ?? 0) > 0;
    if (!legacySplit || !hasLegacyProgress) return [];

    return [
      {
        id: `legacy-${legacySplit.id}`,
        calculatedAt: legacySplit.updatedAt,
        split: cloneSplit(legacySplit),
        exercises: data.exercises.map(exercise => ({...exercise})),
      },
    ];
  }, []);

  const persistCalculationProgress = useCallback(
    (nextSplit: CustomSplit) => {
      const latest = userDataRef.current;
      const latestCalculations = resolveCalculations(latest);
      const calculationId =
        latest.activeSplitCalculationId ?? activeCalculation?.id ?? latestCalculations[0]?.id;
      if (!calculationId) return;

      const nextCalculations = latestCalculations.map(entry =>
        entry.id === calculationId ? {...entry, split: nextSplit} : entry,
      );
      // Ensure the active calculation exists even when we started from a legacy synthetic entry.
      if (!nextCalculations.some(entry => entry.id === calculationId) && activeCalculation) {
        nextCalculations.unshift({...activeCalculation, split: nextSplit});
      }

      const ensured = withEnsuredProfiles(latest);
      const updated: UserData = {
        ...ensured,
        profiles: ensured.profiles ?? namedProfiles(),
        activeProfileId: ensured.activeProfileId ?? activeProfileId,
        splits: ensured.splits ?? allSplits,
        splitCalculations: nextCalculations.slice(0, 50),
        activeSplitId: nextSplit.id,
        activeSplitCalculationId: calculationId,
      };
      userDataRef.current = updated;
      setUserData(updated);
      onSplitIdChange?.(nextSplit.id);
      void saveUser(updated, token)
        .then(result => {
          if (result && 'ok' in result && !result.ok) {
            const errMsg =
              'error' in result && typeof result.error === 'string' ? result.error : '';
            console.error('persistCalculationProgress failed:', errMsg || result);
            onSaveError?.(
              errMsg
                ? `Не удалось сохранить прогресс расчёта: ${errMsg}`
                : 'Не удалось сохранить прогресс расчёта на сервер',
            );
          }
        })
        .catch(error => {
          console.error('persistCalculationProgress error:', error);
          onSaveError?.('Не удалось сохранить прогресс расчёта на сервер');
        });
    },
    [
      activeCalculation,
      activeProfileId,
      allSplits,
      namedProfiles,
      onSaveError,
      onSplitIdChange,
      resolveCalculations,
      saveUser,
      setUserData,
      token,
    ],
  );

  const setFixedWeight = useCallback(
    (exerciseKey: string, weekIndex: number, weight: number) => {
      const source = activeCalculation?.split ?? draft;
      const existing = source.fixedWeights?.[exerciseKey] ?? Array(8).fill(0);
      const weeks = [...existing];
      weeks[weekIndex] = weight;
      const next = {
        ...source,
        weightMode: 'fixed' as const,
        fixedWeights: {...source.fixedWeights, [exerciseKey]: weeks},
        updatedAt: new Date().toISOString(),
      };
      if (activeCalculation) {
        persistCalculationProgress(next);
      } else {
        setDraft(next);
      }
    },
    [activeCalculation, draft, persistCalculationProgress],
  );

  const toggleCompletedWeek = useCallback(
    (weekIndex: number) => {
      if (!activeCalculation || !Number.isInteger(weekIndex) || weekIndex < 0 || weekIndex > 7) {
        return;
      }
      // Read latest snapshot so rapid day/week taps cannot clobber each other.
      const latest = userDataRef.current;
      const latestCalculations = resolveCalculations(latest);
      const calculationId =
        latest.activeSplitCalculationId ?? activeCalculation.id ?? latestCalculations[0]?.id;
      const current =
        latestCalculations.find(entry => entry.id === calculationId) ?? activeCalculation;
      persistCalculationProgress(applyToggleCompletedWeek(current.split, weekIndex));
    },
    [activeCalculation, persistCalculationProgress, resolveCalculations],
  );

  const toggleCompletedDay = useCallback(
    (weekIndex: number, day: SplitDayNumber) => {
      if (!activeCalculation || !Number.isInteger(weekIndex) || weekIndex < 0 || weekIndex > 7) {
        return;
      }
      const latest = userDataRef.current;
      const latestCalculations = resolveCalculations(latest);
      const calculationId =
        latest.activeSplitCalculationId ?? activeCalculation.id ?? latestCalculations[0]?.id;
      const current =
        latestCalculations.find(entry => entry.id === calculationId) ?? activeCalculation;
      persistCalculationProgress(applyToggleCompletedDay(current.split, weekIndex, day));
    },
    [activeCalculation, persistCalculationProgress, resolveCalculations],
  );

  const renameProfile = useCallback((name: string) => {
    profileNameDirty.current = true;
    setProfileName(name.slice(0, 40));
  }, []);

  const commitProfileName = useCallback(() => {
    const nextProfiles = namedProfiles();
    profileNameDirty.current = false;
    const committed = nextProfiles.find(profile => profile.id === activeProfileId);
    if (committed) setProfileName(committed.name);
    const updated: UserData = {
      ...withEnsuredProfiles(userData),
      profiles: nextProfiles,
      activeProfileId,
      splits: allSplits,
    };
    userDataRef.current = updated;
    setUserData(updated);
    void saveUser(updated, token);
  }, [activeProfileId, allSplits, namedProfiles, saveUser, setUserData, token, userData]);

  const selectProfile = useCallback(
    (id: string) => {
      if (!profiles.some(profile => profile.id === id)) return;
      if (id === activeProfileId) {
        const nextProfiles = namedProfiles();
        profileNameDirty.current = false;
        const committed = nextProfiles.find(profile => profile.id === id);
        if (committed) setProfileName(committed.name);
        const updated: UserData = {
          ...withEnsuredProfiles(userData),
          profiles: nextProfiles,
          activeProfileId,
          splits: allSplits,
        };
        userDataRef.current = updated;
        setUserData(updated);
        void saveUser(updated, token);
        return;
      }
      const nextProfiles = namedProfiles();
      profileNameDirty.current = false;
      const nextName =
        nextProfiles.find(profile => profile.id === id)?.name ?? DEFAULT_PROFILE_NAME;
      setProfileName(nextName);
      const profileSplits = allSplits.filter(split => split.profileId === id);
      const preferred =
        profileSplits.find(split => split.id === userData.activeSplitId) ?? profileSplits[0];
      const updated: UserData = {
        ...withEnsuredProfiles(userData),
        profiles: nextProfiles,
        activeProfileId: id,
        splits: allSplits,
        activeSplitId: preferred?.id ?? userData.activeSplitId,
      };
      if (preferred) {
        setIsDraftingNewSplit(false);
        setDraft(cloneSplit(preferred));
        onSplitIdChange?.(preferred.id);
      } else {
        const fresh = migrateToCustomExercises(createDefaultSplit('Сплит 1'));
        fresh.profileId = id;
        setIsDraftingNewSplit(true);
        setDraft(fresh);
        onSplitIdChange?.(null);
      }
      userDataRef.current = updated;
      setUserData(updated);
      void saveUser(updated, token);
    },
    [
      activeProfileId,
      allSplits,
      namedProfiles,
      onSplitIdChange,
      profiles,
      saveUser,
      setUserData,
      token,
      userData,
    ],
  );

  const createCalculationFromBase = useCallback(() => {
    if (!selectedSplitId) return;
    const split = savedSplits.find(entry => entry.id === selectedSplitId);
    if (!split) return;
    const keys = splitExerciseKeys(split);
    setIsDraftingNewCalculation(true);
    setCalculationExercises(copyExercisesForSplitKeys(keys, profileExercises));
    const updated: UserData = {
      ...withEnsuredProfiles(userData),
      profiles: namedProfiles(),
      activeProfileId,
      splits: allSplits,
      activeSplitId: selectedSplitId,
      splitCalculations: allCalculations,
      activeSplitCalculationId: undefined,
    };
    setUserData(updated);
    void saveUser(updated, token);
  }, [
    activeProfileId,
    allCalculations,
    allSplits,
    namedProfiles,
    profileExercises,
    saveUser,
    savedSplits,
    selectedSplitId,
    setUserData,
    token,
    userData,
  ]);

  const openSplitEditor = useCallback(
    (id?: string) => {
      const targetId = id ?? selectedSplitId;
      if (!targetId) return;
      const found = savedSplits.find(split => split.id === targetId);
      if (!found) return;
      setDraft(cloneSplit(found));
      setSplitEditorOpen(true);
    },
    [savedSplits, selectedSplitId],
  );

  const closeSplitEditor = useCallback(() => {
    setSplitEditorOpen(false);
    if (selectedSplitId) {
      const found = savedSplits.find(split => split.id === selectedSplitId);
      if (found) setDraft(cloneSplit(found));
    }
  }, [savedSplits, selectedSplitId]);

  const deleteSplitById = useCallback(
    async (id: string) => {
      const nextSplits = allSplits.filter(split => split.id !== id);
      const nextCalculations = allCalculations.filter(
        entry => (entry.splitId ?? entry.split.id) !== id,
      );
      const wasActive = userData.activeSplitId === id;
      const nextActiveSplitId = wasActive
        ? (nextSplits.find(split => split.profileId === activeProfileId)?.id ?? null)
        : userData.activeSplitId;
      const updated: UserData = {
        ...withEnsuredProfiles(userData),
        profiles: namedProfiles(),
        activeProfileId,
        splits: nextSplits,
        splitCalculations: nextCalculations,
        activeSplitId: nextActiveSplitId ?? undefined,
        activeSplitCalculationId: wasActive ? undefined : userData.activeSplitCalculationId,
      };
      setSplitEditorOpen(false);
      setIsDraftingNewCalculation(false);
      setCalculationExercises(null);
      if (nextActiveSplitId) {
        const found = nextSplits.find(split => split.id === nextActiveSplitId);
        if (found) setDraft(cloneSplit(found));
      }
      setUserData(updated);
      onSplitIdChange?.(nextActiveSplitId ?? null);
      try {
        await saveUser(updated, token);
      } catch {
        onSaveError?.('Не удалось удалить сплит');
      }
    },
    [
      activeProfileId,
      allCalculations,
      allSplits,
      namedProfiles,
      onSaveError,
      onSplitIdChange,
      saveUser,
      setUserData,
      token,
      userData,
    ],
  );

  const deleteProfileById = useCallback(
    async (id: string) => {
      if (profiles.length <= 1) {
        onSaveError?.('Нельзя удалить последний профиль');
        return;
      }
      const nextProfiles = namedProfiles().filter(profile => profile.id !== id);
      const nextSplits = allSplits.filter(split => split.profileId !== id);
      const nextCalculations = allCalculations.filter(entry => entry.split.profileId !== id);
      const nextUser = removeProfileExercises(userData, id);
      const fallbackProfile = nextProfiles[0]?.id ?? DEFAULT_PROFILE_ID;
      const updated: UserData = {
        ...withEnsuredProfiles(nextUser),
        profiles: nextProfiles,
        activeProfileId: activeProfileId === id ? fallbackProfile : activeProfileId,
        splits: nextSplits,
        splitCalculations: nextCalculations,
        activeSplitId:
          activeProfileId === id
            ? nextSplits.find(split => split.profileId === fallbackProfile)?.id
            : userData.activeSplitId,
        activeSplitCalculationId:
          activeProfileId === id ? undefined : userData.activeSplitCalculationId,
      };
      setSplitEditorOpen(false);
      setWeightBaseOpen(false);
      setUserData(updated);
      void saveUser(updated, token);
    },
    [
      activeProfileId,
      allCalculations,
      allSplits,
      namedProfiles,
      onSaveError,
      profiles.length,
      saveUser,
      setUserData,
      token,
      userData,
    ],
  );

  useEffect(() => {
    if (!selectedSplitId || !weightsReady) return;
    if (!isDraftingNewCalculation && !calculationExercises && !activeCalculation) return;
    const hash = JSON.stringify({
      splitId: selectedSplitId,
      keys: weightReadinessKeys,
      exercises: previewExercises.map(entry => [
        entry.exerciseKey,
        entry.testWeight,
        entry.testReps,
        entry.oneRM,
      ]),
    });
    if (hash === autoCalcHashRef.current) return;
    const timer = window.setTimeout(() => {
      autoCalcHashRef.current = hash;
      void calculateSplit();
    }, 450);
    return () => window.clearTimeout(timer);
  }, [
    activeCalculation,
    calculateSplit,
    calculationExercises,
    isDraftingNewCalculation,
    previewExercises,
    selectedSplitId,
    weightReadinessKeys,
    weightsReady,
  ]);

  const createProfile = useCallback(() => {
    const now = new Date().toISOString();
    const profile: TrainingProfile = {
      id: crypto.randomUUID(),
      name: 'Новый профиль',
      createdAt: now,
      updatedAt: now,
    };
    const nextProfiles = [...namedProfiles(), profile];
    profileNameDirty.current = false;
    setProfileName(profile.name);
    setProfileFocusKey(key => key + 1);
    const fresh = migrateToCustomExercises(createDefaultSplit('Сплит 1'));
    fresh.profileId = profile.id;
    setIsDraftingNewSplit(true);
    setDraft(fresh);
    onSplitIdChange?.(null);
    const updated: UserData = {
      ...withEnsuredProfiles(userData),
      profiles: nextProfiles,
      activeProfileId: profile.id,
      splits: allSplits,
    };
    userDataRef.current = updated;
    setUserData(updated);
    void saveUser(updated, token);
  }, [allSplits, namedProfiles, onSplitIdChange, saveUser, setUserData, token, userData]);

  return {
    draft,
    savedSplits,
    profiles,
    activeProfileId,
    profileName,
    profileFocusKey,
    profileExercises,
    renameProfile,
    commitProfileName,
    selectProfile,
    createProfile,
    deleteProfileById,
    calculations,
    calculationsForSelectedSplit,
    selectedSplitId,
    activeCalculation,
    isEditingCalculation,
    isDraftingNewCalculation,
    isDraftingNewSplit,
    splitEditorOpen,
    setSplitEditorOpen,
    weightBaseOpen,
    setWeightBaseOpen,
    previewSplit,
    previewExercises,
    previewWeek,
    setPreviewWeek,
    dayPreviews,
    validationError,
    weightsReady,
    missingWeightKeys,
    weightReadinessKeys,
    updateDraft,
    setDaysPerWeek,
    saveSplit,
    calculateSplit,
    selectCalculation,
    deleteCalculation,
    createNewSplit,
    createSavedSplit,
    duplicateLast,
    makeSplitOwn,
    selectSplit,
    createCalculationFromBase,
    openSplitEditor,
    closeSplitEditor,
    deleteSplitById,
    setFixedWeight,
    moveExercise,
    removeExercise,
    setDayScheme,
    setExercisePair,
    setBlockSetMode,
    addExerciseToDay,
    duplicateExerciseToDay,
    setExerciseOneRM,
    setCalculationExerciseOneRM,
    toggleCompletedWeek,
    toggleCompletedDay,
  };
}
````

### `packages/shared/src/hooks/useTrainingProgram.ts`
````
import {useCallback, useMemo, useState} from 'react';
import {EXERCISES} from '../data/exercises.ts';
import {resolveProgramSettings} from '../program/resolveProgramSettings.ts';
import type {TrainingPreferences, UserData} from '../types/index.ts';
import {DEFAULT_TRAINING_PREFERENCES, getTrainingExercises} from '../utils/training.ts';

export interface UseTrainingProgramOptions {
  token: string;
  userData: UserData | null;
  setUserData: (value: UserData | null) => void;
  saveUser: (data: UserData, token: string) => Promise<{ok: boolean} | void> | void;
}

export function useTrainingProgram({
  token,
  userData,
  setUserData,
  saveUser,
}: UseTrainingProgramOptions) {
  const [restDismissed, setRestDismissed] = useState(false);

  const savedExerciseKeys = useMemo(
    () => new Set(userData?.exercises.map(exercise => exercise.exerciseKey) ?? []),
    [userData?.exercises],
  );

  const allSaved = userData
    ? Object.keys(EXERCISES).every(key => savedExerciseKeys.has(key))
    : false;

  const completedSessions = userData?.trainingProgress?.completedSessions ?? 0;
  const programSettings = resolveProgramSettings(userData, '2.0');
  const daysPerWeek = programSettings.daysPerWeek;
  const totalSessions = 8 * daysPerWeek;

  const currentDayIdx = completedSessions % daysPerWeek;
  const currentWeekIdx = Math.floor(completedSessions / daysPerWeek);
  const programDone = completedSessions >= totalSessions;
  const nextSessions = completedSessions + 1;
  const nextDayIdx = nextSessions % daysPerWeek;
  const nextWeekIdx = Math.floor(nextSessions / daysPerWeek);

  const isMicrocycleBreak =
    completedSessions > 0 &&
    completedSessions % daysPerWeek === 0 &&
    !programDone &&
    !restDismissed;
  const completedMicrocycle = Math.ceil(completedSessions / daysPerWeek);

  const missingExercises = useMemo(
    () =>
      Object.entries(EXERCISES)
        .filter(([key]) => !savedExerciseKeys.has(key))
        .map(([, exercise]) => exercise.name),
    [savedExerciseKeys],
  );

  const trainingPreferences = userData?.trainingPreferences ?? DEFAULT_TRAINING_PREFERENCES;

  const currentTrainingExercises = useMemo(
    () =>
      getTrainingExercises(
        currentDayIdx,
        currentWeekIdx,
        userData?.exercises ?? [],
        trainingPreferences,
        programSettings,
      ),
    [currentDayIdx, currentWeekIdx, userData?.exercises, trainingPreferences, programSettings],
  );

  const nextTrainingExercises = useMemo(
    () =>
      getTrainingExercises(
        nextDayIdx,
        nextWeekIdx,
        userData?.exercises ?? [],
        trainingPreferences,
        programSettings,
      ),
    [nextDayIdx, nextWeekIdx, userData?.exercises, trainingPreferences, programSettings],
  );

  const updateProgramSettings = useCallback(
    (patch: Partial<typeof programSettings>) => {
      if (!userData) return;

      const updated: UserData = {
        ...userData,
        programSettings: {
          ...programSettings,
          ...patch,
        },
      };

      setUserData(updated);
      void saveUser(updated, token);
    },
    [userData, programSettings, setUserData, saveUser, token],
  );

  const updateTrainingPreferences = useCallback(
    (patch: Partial<TrainingPreferences>) => {
      if (!userData) return;

      const updated: UserData = {
        ...userData,
        trainingPreferences: {
          ...trainingPreferences,
          ...patch,
        },
      };

      setUserData(updated);
      void saveUser(updated, token);
    },
    [userData, trainingPreferences, setUserData, saveUser, token],
  );

  function updateTrainingProgress(completed: number) {
    if (!userData) return;

    const updated: UserData = {
      ...userData,
      trainingProgress: {completedSessions: completed},
    };

    setUserData(updated);
    void saveUser(updated, token);
  }

  function handleComplete() {
    if (!userData || programDone) return;
    updateTrainingProgress(completedSessions + 1);
    setRestDismissed(false);
  }

  function handleReset() {
    if (!userData) return;
    updateTrainingProgress(0);
    setRestDismissed(false);
  }

  function resetTrainingState() {
    setRestDismissed(false);
  }

  return {
    allSaved,
    missingExercises,
    completedSessions,
    currentDayIdx,
    currentWeekIdx,
    programDone,
    nextSessions,
    nextDayIdx,
    nextWeekIdx,
    isMicrocycleBreak,
    completedMicrocycle,
    currentTrainingExercises,
    nextTrainingExercises,
    trainingPreferences,
    programSettings,
    updateTrainingPreferences,
    updateProgramSettings,
    handleComplete,
    handleReset,
    setRestDismissed,
    resetTrainingState,
    totalSessions,
  };
}
````

### `packages/shared/src/hooks/useTrainingProgramV3.ts`
````
import {useCallback, useMemo, useState} from 'react';
import {WEEKS_V3} from '../program/v3/constants.ts';
import {EX_COUNT_V3, EXERCISE_KEYS_V3} from '../program/v3/exercises.ts';
import {getTrainingExercisesV3} from '../program/v3/trainingV3.ts';
import {resolveProgramSettings} from '../program/resolveProgramSettings.ts';
import type {ActiveProgram, UserData} from '../types/index.ts';
import {DEFAULT_TRAINING_PREFERENCES} from '../utils/training.ts';

export interface UseTrainingProgramV3Options {
  token: string;
  userData: UserData | null;
  setUserData: (value: UserData | null) => void;
  saveUser: (data: UserData, token: string) => Promise<{ok: boolean} | void> | void;
}

function getV3CompletedSessions(userData: UserData | null): number {
  return userData?.trainingProgressByProgram?.['3.0']?.completedSessions ?? 0;
}

export function useTrainingProgramV3({
  token,
  userData,
  setUserData,
  saveUser,
}: UseTrainingProgramV3Options) {
  const [restDismissed, setRestDismissed] = useState(false);

  const completedSessions = getV3CompletedSessions(userData);
  const trainingPreferences = userData?.trainingPreferences ?? DEFAULT_TRAINING_PREFERENCES;
  const programSettings = resolveProgramSettings(userData, '3.0');
  const daysPerWeek = programSettings.daysPerWeek;
  const totalSessions = WEEKS_V3 * daysPerWeek;
  const testResults = userData?.testResults;

  const currentDayIdx = completedSessions % daysPerWeek;
  const currentWeekIdx = Math.floor(completedSessions / daysPerWeek);
  const programDone = completedSessions >= totalSessions;
  const nextSessions = completedSessions + 1;
  const nextDayIdx = nextSessions % daysPerWeek;
  const nextWeekIdx = Math.floor(nextSessions / daysPerWeek);

  const isMicrocycleBreak =
    completedSessions > 0 && completedSessions % WEEKS_V3 === 0 && !programDone && !restDismissed;
  const completedMicrocycle = Math.floor(completedSessions / WEEKS_V3);

  const currentTrainingExercises = useMemo(
    () =>
      getTrainingExercisesV3(
        currentDayIdx,
        currentWeekIdx,
        userData?.exercises ?? [],
        testResults,
        trainingPreferences,
        programSettings,
      ),
    [
      currentDayIdx,
      currentWeekIdx,
      userData?.exercises,
      testResults,
      trainingPreferences,
      programSettings,
    ],
  );

  const nextTrainingExercises = useMemo(
    () =>
      getTrainingExercisesV3(
        nextDayIdx,
        nextWeekIdx,
        userData?.exercises ?? [],
        testResults,
        trainingPreferences,
        programSettings,
      ),
    [
      nextDayIdx,
      nextWeekIdx,
      userData?.exercises,
      testResults,
      trainingPreferences,
      programSettings,
    ],
  );

  const updateProgramSettings = useCallback(
    (patch: Partial<typeof programSettings>) => {
      if (!userData) return;

      const updated: UserData = {
        ...userData,
        programSettings: {
          ...programSettings,
          ...patch,
        },
      };

      setUserData(updated);
      void saveUser(updated, token);
    },
    [userData, programSettings, setUserData, saveUser, token],
  );

  const updateTrainingPreferences = useCallback(
    (patch: Partial<typeof trainingPreferences>) => {
      if (!userData) return;

      const updated: UserData = {
        ...userData,
        trainingPreferences: {
          ...trainingPreferences,
          ...patch,
        },
      };

      setUserData(updated);
      void saveUser(updated, token);
    },
    [userData, trainingPreferences, setUserData, saveUser, token],
  );

  function updateTrainingProgress(completed: number) {
    if (!userData) return;

    const program: ActiveProgram = '3.0';
    const updated: UserData = {
      ...userData,
      activeProgram: program,
      trainingProgressByProgram: {
        ...userData.trainingProgressByProgram,
        [program]: {completedSessions: completed},
      },
    };

    setUserData(updated);
    void saveUser(updated, token);
  }

  function handleComplete() {
    if (!userData || programDone) return;
    updateTrainingProgress(completedSessions + 1);
    setRestDismissed(false);
  }

  function handleReset() {
    if (!userData) return;
    updateTrainingProgress(0);
    setRestDismissed(false);
  }

  function resetTrainingState() {
    setRestDismissed(false);
  }

  return {
    allSaved: true,
    missingExercises: [] as string[],
    savedCount: EX_COUNT_V3,
    completedSessions,
    currentDayIdx,
    currentWeekIdx,
    programDone,
    nextSessions,
    nextDayIdx,
    nextWeekIdx,
    isMicrocycleBreak,
    completedMicrocycle,
    currentTrainingExercises,
    nextTrainingExercises,
    trainingPreferences,
    programSettings,
    updateTrainingPreferences,
    updateProgramSettings,
    handleComplete,
    handleReset,
    setRestDismissed,
    resetTrainingState,
    totalSessions,
    exerciseKeys: EXERCISE_KEYS_V3,
  };
}
````

### `packages/shared/src/index.ts`
````
export * from './types/index.ts'
export * from './hooks/index.ts'
export * from './utils/api.ts'
````

### `packages/shared/src/program/progressionPresets.ts`
````
import type {ActiveProgram, ProgressionPreset, ProgramSettings} from '../../types/index.ts';
import {DEFAULT_PROGRAM_SETTINGS, PROGRAM_DAYS_PER_WEEK} from '../../types/index.ts';

export type {ProgressionPreset};

export interface ProgressionPresetMeta {
  label: string;
  description: string;
  programLabel: string;
}

export const PROGRESSION_PRESET_ORDER: ProgressionPreset[] = ['general'];

export const PROGRESSION_PRESET_META: Record<ProgressionPreset, ProgressionPresetMeta> = {
  general: {
    label: 'Оптимальная',
    description: '8-недельная волна % по упражнениям',
    programLabel: 'Оптимальная',
  },
};

const LEGACY_PRESET_VALUES = new Set(['average', 'heavier', 'more_power', 'strength', 'general']);

/** Migrate stored preset ids to the single optimal track. */
export function normalizeProgressionPreset(value: unknown): ProgressionPreset {
  if (typeof value === 'string' && LEGACY_PRESET_VALUES.has(value)) {
    return 'general';
  }
  return 'general';
}

export function getActiveProgramForPreset(_preset: ProgressionPreset = 'general'): ActiveProgram {
  void _preset;
  return '2.0';
}

export function getPresetForActiveProgram(_program: ActiveProgram = '2.0'): ProgressionPreset {
  void _program;
  return 'general';
}

export function getDefaultDaysForPreset(
  _preset: ProgressionPreset = 'general',
): typeof PROGRAM_DAYS_PER_WEEK {
  void _preset;
  return PROGRAM_DAYS_PER_WEEK;
}

export interface ProgramSettingsChangeResult {
  programSettings: ProgramSettings;
  activeProgram: ActiveProgram;
}

function canonicalProgramSettings(): ProgramSettings {
  return {
    progressionPreset: 'general',
    daysPerWeek: PROGRAM_DAYS_PER_WEEK,
  };
}

/** Always resolves to optimal track · 2 days · Program 2.0. */
export function applyProgramSettingsPatch(
  _current: ProgramSettings,
  _patch: Partial<ProgramSettings>,
): ProgramSettingsChangeResult {
  void _current;
  void _patch;
  return {
    programSettings: canonicalProgramSettings(),
    activeProgram: '2.0',
  };
}

/** Resolve settings from stored user data, migrating legacy strength / 3–4 day configs. */
export function resolveProgramSettingsFromUser(
  userData: {programSettings?: ProgramSettings; activeProgram?: ActiveProgram} | null | undefined,
): ProgramSettingsChangeResult {
  void userData;
  return {
    programSettings: canonicalProgramSettings(),
    activeProgram: '2.0',
  };
}

/** Program 2.0: base exercise % is unchanged (no heuristic offsets). */
export function applyProgressionPresetToPercent(
  basePercent: number,
  _preset: ProgressionPreset = 'general',
): number {
  void _preset;
  return basePercent;
}

/** Program 2.0: base sets×reps unchanged. */
export function applyProgressionPresetToScheme(
  sets: number,
  reps: number,
  _preset: ProgressionPreset = 'general',
): {sets: number; reps: number} {
  void _preset;
  return {sets, reps};
}

export {DEFAULT_PROGRAM_SETTINGS};
````

### `packages/shared/src/program/progressionPreview.ts`
````
import {EXERCISES} from '../data/exercises.ts';
import type {ProgressionPreset, ProgramSettings} from '../types/index.ts';
import {PROGRAM_DAYS_PER_WEEK} from '../types/index.ts';
import {calcWorkingWeight} from '../utils/calc.ts';

export const DEMO_SQUAT_ONE_RM = 100;
export const DEMO_SQUAT_EXERCISE_KEY = 'squat';

export interface ProgressionPreviewWeek {
  week: number;
  weight: number | null;
  pct: number | null;
  sets: number;
  reps: number;
  totalReps: number;
  phase: string;
  loadLabel?: string;
  isDeload?: boolean;
  isTestWeek?: boolean;
  isPrepWeek?: boolean;
  weightDisplay?: string;
  repsDisplay?: string;
  schemeDisplay?: string;
}

export function buildGeneralPreviewWeeks(oneRM = DEMO_SQUAT_ONE_RM): ProgressionPreviewWeek[] {
  const config = EXERCISES[DEMO_SQUAT_EXERCISE_KEY];
  if (!config) return [];

  return config.percentages.map((pct, index) => {
    const scheme = config.weekSchemes[index];
    return {
      week: index + 1,
      weight: calcWorkingWeight(oneRM, pct, config),
      pct,
      sets: scheme.sets,
      reps: scheme.reps,
      totalReps: scheme.sets * scheme.reps,
      phase:
        index < 4 ? 'Накопление' : index === 4 ? 'Разгрузка' : index < 7 ? 'Интенсификация' : 'Пик',
      isDeload: index === 4,
    };
  });
}

/** @deprecated Use buildGeneralPreviewWeeks — strength track removed. */
export const buildStrengthPreviewWeeks = buildGeneralPreviewWeeks;

export function filterChartPreviewWeeks(
  weeks: ProgressionPreviewWeek[],
  _preset: ProgressionPreset = 'general',
): ProgressionPreviewWeek[] {
  void _preset;
  return weeks.filter(week => !week.isTestWeek && !week.isPrepWeek);
}

export function getTestWeekExplanation(_preset: ProgressionPreset = 'general'): string {
  void _preset;
  return 'Веса считаются от исходного 1ПМ по фиксированным %. На 5-й неделе — разгрузка (ниже объём и интенсивность). Тестовых недель нет.';
}

export function buildProgressionPreviewWeeks(
  _preset: ProgressionPreset = 'general',
  oneRM = DEMO_SQUAT_ONE_RM,
): ProgressionPreviewWeek[] {
  void _preset;
  return buildGeneralPreviewWeeks(oneRM);
}

const GENERAL_PHASE_DISPLAY: Record<string, string> = {
  Накопление: 'Объем',
  Разгрузка: 'Разгрузка',
  Интенсификация: 'Сила',
  Пик: 'Пик',
};

/** Meso working-week slots (Program 3.0 internal chart). */
const V3_MESO_PHASES = ['Объем', 'Сила', 'Гипертрофия'] as const;
const V3_MESO_WEEKS: readonly (readonly number[])[] = [
  [5, 6, 7],
  [9, 10, 11],
  [13, 14, 15],
];

export function getPhaseDisplayLabel(
  week: Pick<ProgressionPreviewWeek, 'week' | 'phase' | 'sets' | 'reps'>,
  _preset: ProgressionPreset = 'general',
): string {
  void _preset;
  if (GENERAL_PHASE_DISPLAY[week.phase]) {
    return GENERAL_PHASE_DISPLAY[week.phase] ?? week.phase;
  }

  if (week.phase === 'Тест') {
    return 'Тест';
  }

  for (const meso of V3_MESO_WEEKS) {
    const index = meso.indexOf(week.week);
    if (index >= 0) {
      return V3_MESO_PHASES[index] ?? 'Объем';
    }
  }

  return week.phase.startsWith('Мезоцикл') ? 'Объем' : week.phase;
}

export function getProgressionPreviewMeta(_settings: ProgramSettings): {
  title: string;
  subtitle: string;
  weekCount: number;
} {
  void _settings;
  const weeks = buildProgressionPreviewWeeks('general');
  return {
    title: `Присед · 1ПМ ${DEMO_SQUAT_ONE_RM} кг`,
    subtitle: `Оптимальная · 8 нед · ${PROGRAM_DAYS_PER_WEEK} дня/нед`,
    weekCount: weeks.length,
  };
}
````

### `packages/shared/src/program/resolveProgramSettings.ts`
````
import type {ActiveProgram, ProgramSettings} from '../../types/index.ts';
import {resolveProgramSettingsFromUser} from './progressionPresets.ts';

export function resolveProgramSettings(
  userData: {programSettings?: ProgramSettings; activeProgram?: ActiveProgram} | null | undefined,
  activeProgram: ActiveProgram = '2.0',
): ProgramSettings {
  const resolved = resolveProgramSettingsFromUser(
    userData ? {...userData, activeProgram: userData.activeProgram ?? activeProgram} : null,
  );
  return resolved.programSettings;
}
````

### `packages/shared/src/program/v3/chartProgress.ts`
````
import type {ProgressionPreset, TestResult, TestWeekNumber} from '../../types/index.ts';
import {calc1RM, ceilToStep} from '../../utils/calc.ts';
import {getPhaseDisplayLabel} from '../progressionPreview.ts';
import {getWeekScheduleV3, type WeekLoadKind} from './weekSchedule.ts';
import {EXERCISES_V3} from './exercises.ts';
import {calcWorkingWeightV3, getPrescription, type PrescriptionStatus} from './prescription.ts';
import {getTestAnchorWeek, getTestResultForExercise} from './testWeeks.ts';

export interface ProgramV3DraftInput {
  weight: number;
  reps: number;
}

export interface ProgramV3ChartRow {
  week: number;
  phase: string;
  scheme: string;
  loadLabel?: string;
  weight: number | null;
  status: PrescriptionStatus;
  sets: number;
  reps: number;
  totalReps: number;
  isPrepWeek: boolean;
  isTestWeek: boolean;
  /** Shown in list when kg is unknown (test weeks) */
  weightDisplay?: string;
  /** True when weight is estimated from draft 1RM / simulated anchors */
  isPreviewWeight: boolean;
  phaseLabel: string;
}

const PREP_LOAD_KINDS = new Set<WeekLoadKind>(['rm12', 'rm10']);

function isPrepLoadKind(loadKind: WeekLoadKind): boolean {
  return PREP_LOAD_KINDS.has(loadKind);
}

function loadLabelForKind(loadKind: WeekLoadKind): string | undefined {
  if (loadKind === 'rm12') return '12ПМ';
  if (loadKind === 'rm10') return '10ПМ';
  if (loadKind === 'test') return 'Тест';
  return undefined;
}

function calcTestWeekPreviewWeight(oneRM: number, percent: number, step: number): number {
  return ceilToStep(oneRM * percent, step);
}

/** Simulated anchor test when user has not logged a real result yet. */
function getSimulatedAnchorTest(
  anchorWeek: number,
  draft: ProgramV3DraftInput | null,
  draftOneRM: number | null,
  step: number,
): {weight: number; reps: number} | null {
  if (anchorWeek === 4 && draft) {
    return {weight: draft.weight, reps: draft.reps};
  }

  const row = getWeekScheduleV3().find(r => r.week === anchorWeek);
  if (row?.loadKind === 'test' && row.percent != null && draftOneRM != null) {
    return {
      weight: calcTestWeekPreviewWeight(draftOneRM, row.percent, step),
      reps: row.reps,
    };
  }

  return null;
}

function resolveAnchorTest(
  exerciseKey: string,
  anchorWeek: TestWeekNumber,
  testResults: TestResult[] | undefined,
  draft: ProgramV3DraftInput | null,
  draftOneRM: number | null,
  step: number,
): {weight: number; reps: number; isPreview: boolean} | null {
  const real = getTestResultForExercise(exerciseKey, anchorWeek, testResults);
  if (real) {
    return {weight: real.weight, reps: real.reps, isPreview: false};
  }

  const simulated = getSimulatedAnchorTest(anchorWeek, draft, draftOneRM, step);
  if (simulated) {
    return {...simulated, isPreview: true};
  }

  return null;
}

export interface BuildProgramV3ChartRowsOptions {
  exerciseKey: string;
  testResults?: TestResult[];
  draft?: ProgramV3DraftInput | null;
  progressionPreset?: ProgressionPreset;
}

/** All 16 program weeks with display fields for list + chart (chart filters prep upstream). */
export function buildProgramV3ChartRows(
  options: BuildProgramV3ChartRowsOptions,
): ProgramV3ChartRow[] {
  const {exerciseKey, testResults, draft, progressionPreset = 'general'} = options;
  const config = EXERCISES_V3[exerciseKey];
  const schedule = getWeekScheduleV3();

  const draftOneRM =
    draft && draft.weight > 0 && draft.reps >= 1
      ? Math.round(calc1RM(draft.weight, draft.reps, 'brzycki') * 10) / 10
      : null;

  return schedule.map(row => {
    const prescription = getPrescription(exerciseKey, row.week, {
      testResults,
      progressionPreset,
    });
    const loadLabel = loadLabelForKind(row.loadKind);
    const isPrepWeek = isPrepLoadKind(row.loadKind) || row.phase === 'Подготовка';
    const isTestWeek = row.loadKind === 'test';
    const scheme = prescription.schemeDisplay ?? `${prescription.sets}×${prescription.reps}`;
    const sets = row.sets;
    const reps = row.reps;
    const totalReps = sets * reps;

    let weight: number | null = prescription.weight;
    let status: PrescriptionStatus = prescription.status;
    let weightDisplay: string | undefined;
    let isPreviewWeight = false;

    if (isPrepWeek) {
      return {
        week: row.week,
        phase: row.phase,
        scheme,
        loadLabel,
        weight: null,
        status: 'manual',
        sets,
        reps,
        totalReps,
        isPrepWeek: true,
        isTestWeek: false,
        isPreviewWeight: false,
        phaseLabel: row.phase,
      };
    }

    if (isTestWeek) {
      weightDisplay = '?';
      weight = null;
      if (row.week === 4) {
        status = 'test_week';
      } else if (row.percent != null && draftOneRM != null && config) {
        weight = calcTestWeekPreviewWeight(draftOneRM, row.percent, config.step);
        isPreviewWeight = true;
        status = 'test_week';
      } else {
        status = 'test_week';
      }

      return {
        week: row.week,
        phase: row.phase,
        scheme,
        loadLabel,
        weight,
        status,
        sets,
        reps,
        totalReps,
        isPrepWeek: false,
        isTestWeek: true,
        weightDisplay,
        isPreviewWeight,
        phaseLabel: 'Тест',
      };
    }

    const anchorWeek = getTestAnchorWeek(row.week);
    if (anchorWeek && row.percent != null && config) {
      const anchor = resolveAnchorTest(
        exerciseKey,
        anchorWeek,
        testResults,
        draft ?? null,
        draftOneRM,
        config.step,
      );

      if (anchor) {
        weight = calcWorkingWeightV3({
          testWeight: anchor.weight,
          testReps: anchor.reps,
          targetPercent: row.percent,
          step: config.step,
          repsPlusOne: row.repsPlusOne,
        });
        status = 'ok';
        isPreviewWeight = anchor.isPreview;
      } else {
        weight = null;
        status = 'missing_test';
      }
    }

    const previewWeek = {
      week: row.week,
      phase: row.phase,
      sets,
      reps,
    };

    return {
      week: row.week,
      phase: row.phase,
      scheme,
      loadLabel,
      weight,
      status,
      sets,
      reps,
      totalReps,
      isPrepWeek: false,
      isTestWeek: false,
      weightDisplay,
      isPreviewWeight,
      phaseLabel: getPhaseDisplayLabel(previewWeek, 'general'),
    };
  });
}

/** Strength track: hide prep weeks from chart geometry (same as ProgressionPreviewChart). */
export function filterProgramV3ChartWeeks(rows: ProgramV3ChartRow[]): ProgramV3ChartRow[] {
  return rows.filter(row => !row.isPrepWeek);
}
````

### `packages/shared/src/program/v3/constants.ts`
````
export const PROGRAM_VERSION_V3 = '3.0' as const;
export const WEEKS_V3 = 16;
export const DAYS_PER_WEEK_V3 = 4;
export const TOTAL_SESSIONS_V3 = 64;
export const TEST_WEEKS_V3 = [4, 8, 12, 16] as const;
````

### `packages/shared/src/program/v3/exercises.ts`
````
import type {SplitMuscleId, TrainingDayDef} from '../../types/index.ts';

export type ExerciseCategoryV3 = 'barbell' | 'dumbbell' | 'bodyweight' | 'machine';

export interface ExerciseConfigV3 {
  name: string;
  alternativeName?: string;
  category: ExerciseCategoryV3;
  step: number;
  primaryMuscle: SplitMuscleId;
  isPullup?: boolean;
}

export const EXERCISES_V3: Record<string, ExerciseConfigV3> = {
  bench: {
    name: 'Жим штанги лежа',
    alternativeName: 'Жим в хаммере',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'chest',
  },
  barbellCurl: {
    name: 'Подъём штанги на бицепс',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'biceps',
  },
  inclineDbPress: {
    name: 'Жим гантелей на наклонной 30–40°',
    category: 'dumbbell',
    step: 2.0,
    primaryMuscle: 'chest',
  },
  scottCurl: {
    name: 'Сгибания на скамье Скотта',
    category: 'dumbbell',
    step: 2.0,
    primaryMuscle: 'biceps',
  },
  crunch: {
    name: 'Скручивания для пресса',
    category: 'bodyweight',
    step: 0,
    primaryMuscle: 'chest',
  },
  squat: {
    name: 'Приседания со штангой',
    alternativeName: 'Приседания в гакке',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'legs',
  },
  lateralRaise: {
    name: 'Махи гантелей в стороны',
    category: 'dumbbell',
    step: 2.0,
    primaryMuscle: 'shoulders',
  },
  lunge: {
    name: 'Выпады с гантелями',
    category: 'dumbbell',
    step: 2.0,
    primaryMuscle: 'legs',
  },
  facePull: {
    name: 'Лицевая тяга блока',
    alternativeName: 'Махи в наклоне / Пек-Дек',
    category: 'machine',
    step: 2.0,
    primaryMuscle: 'shoulders',
  },
  legExt: {
    name: 'Разгибания ног сидя',
    category: 'machine',
    step: 2.0,
    primaryMuscle: 'legs',
  },
  ohp: {
    name: 'Армейский жим',
    alternativeName: 'Жим гантелей сидя',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'shoulders',
  },
  pullUp: {
    name: 'Подтягивания',
    alternativeName: 'Гравитрон / тяга верт. блока',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'back',
    isPullup: true,
  },
  closeGripBench: {
    name: 'Жим узким хватом',
    alternativeName: 'Отжимания на брусьях',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'triceps',
  },
  cableRow: {
    name: 'Тяга горизонтального блока',
    alternativeName: 'Тяга гантели в наклоне',
    category: 'machine',
    step: 2.0,
    primaryMuscle: 'back',
  },
  tricepsPushdown: {
    name: 'Разгибания на блоке',
    category: 'machine',
    step: 2.0,
    primaryMuscle: 'triceps',
  },
  deadlift: {
    name: 'Становая тяга',
    alternativeName: 'Мёртвая тяга',
    category: 'barbell',
    step: 2.5,
    // Primary: glutes + hamstrings; erectors assist — classify as legs.
    primaryMuscle: 'legs',
  },
  legPress: {
    name: 'Жим платформы ногами',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'legs',
  },
  bentOverRow: {
    name: 'Тяга штанги в наклоне',
    alternativeName: 'Тяга в хаммере',
    category: 'barbell',
    step: 2.5,
    primaryMuscle: 'back',
  },
  legCurl: {
    name: 'Сгибания ног в тренажёре',
    category: 'machine',
    step: 2.0,
    primaryMuscle: 'legs',
  },
  calfRaise: {
    name: 'Подъёмы на носки',
    category: 'machine',
    step: 2.0,
    primaryMuscle: 'legs',
  },
};

export const TRAINING_DAYS_V3: TrainingDayDef[] = [
  {
    dayNumber: 1,
    name: 'Грудь + бицепс + пресс',
    exerciseKeys: ['bench', 'barbellCurl', 'inclineDbPress', 'scottCurl', 'crunch'],
  },
  {
    dayNumber: 2,
    name: 'Ноги + плечи',
    exerciseKeys: ['squat', 'lateralRaise', 'lunge', 'facePull', 'legExt'],
  },
  {
    dayNumber: 3,
    name: 'Плечи + спина + трицепс',
    exerciseKeys: ['ohp', 'pullUp', 'closeGripBench', 'cableRow', 'tricepsPushdown'],
  },
  {
    dayNumber: 4,
    name: 'Спина + ноги',
    exerciseKeys: ['deadlift', 'legPress', 'bentOverRow', 'legCurl', 'calfRaise'],
  },
];

export const CATEGORY_LABELS_V3: Record<ExerciseCategoryV3, string> = {
  barbell: 'Штанга',
  dumbbell: 'Гантели',
  bodyweight: 'Собственный вес',
  machine: 'Тренажёр',
};

export const CATEGORY_COLORS_V3: Record<ExerciseCategoryV3, string> = {
  barbell: '#ffb020',
  dumbbell: '#5ba4ff',
  bodyweight: '#c4a1ff',
  machine: '#3affb8',
};

export const EXERCISE_ORDER_V3 = [...new Set(TRAINING_DAYS_V3.flatMap(day => day.exerciseKeys))];

export const EXERCISE_KEYS_V3 = Object.keys(EXERCISES_V3);
export const EX_COUNT_V3 = EXERCISE_KEYS_V3.length;

export function isV3ExerciseKey(key: string): boolean {
  return key in EXERCISES_V3;
}
````

### `packages/shared/src/program/v3/index.ts`
````
export * from './chartProgress.ts';
export * from './constants.ts';
export * from './exercises.ts';
export * from './prescription.ts';
export * from './testWeeks.ts';
export {getTrainingDaysV3, getTrainingExercisesV3} from './trainingV3.ts';
export * from './weekSchedule.ts';
````

### `packages/shared/src/program/v3/prescription.ts`
````
import type {TestResult, ProgressionPreset} from '../../types/index.ts';
import {calc1RM, ceilToStep} from '../../utils/calc.ts';
import {getWeekScheduleV3} from './weekSchedule.ts';
import {EXERCISES_V3} from './exercises.ts';
import {getTestAnchorWeek, getTestResultForExercise} from './testWeeks.ts';
import {type WeekLoadKind, formatWeekScheme} from './weekSchedule.ts';

export type PrescriptionStatus = 'ok' | 'manual' | 'test_week' | 'missing_test';

export interface Prescription {
  weight: number | null;
  sets: number;
  reps: number;
  status: PrescriptionStatus;
  loadLabel?: string;
  message?: string;
  anchorWeek?: number;
  schemeDisplay?: string;
}

export interface PrescriptionContext {
  testResults?: TestResult[];
  bodyWeight?: number;
  progressionPreset?: ProgressionPreset;
}

export function calcWorkingWeightV3(options: {
  testWeight: number;
  testReps: number;
  targetPercent: number;
  step: number;
  repsPlusOne?: boolean;
}): number {
  const reps = options.repsPlusOne ? options.testReps + 1 : options.testReps;
  const oneRM = calc1RM(options.testWeight, reps, 'brzycki');
  const raw = oneRM * options.targetPercent;
  if (options.step <= 0) return Math.round(raw * 10) / 10;
  return ceilToStep(raw, options.step);
}

function loadLabelForKind(loadKind: WeekLoadKind): string | undefined {
  if (loadKind === 'rm12') return '12ПМ';
  if (loadKind === 'rm10') return '10ПМ';
  if (loadKind === 'test') return 'Тест';
  return undefined;
}

export function getPrescription(
  exerciseKey: string,
  programWeek: number,
  ctx: PrescriptionContext = {},
): Prescription {
  const config = EXERCISES_V3[exerciseKey];
  const weekRow = getWeekScheduleV3().find(row => row.week === programWeek);

  if (!config || !weekRow) {
    return {weight: null, sets: 0, reps: 0, status: 'manual'};
  }

  const base = {
    sets: weekRow.sets,
    reps: weekRow.reps,
    loadLabel: loadLabelForKind(weekRow.loadKind),
    schemeDisplay: formatWeekScheme(weekRow),
  };

  if (weekRow.loadKind === 'rm12' || weekRow.loadKind === 'rm10') {
    return {
      ...base,
      weight: null,
      status: 'manual',
      message: `Тренируйтесь по ${base.loadLabel}`,
    };
  }

  if (weekRow.loadKind === 'test') {
    return {
      ...base,
      weight: null,
      status: 'test_week',
      message: 'Тестовая неделя — введите результат после подхода',
    };
  }

  const anchorWeek = getTestAnchorWeek(programWeek);
  if (!anchorWeek) {
    return {...base, weight: null, status: 'manual'};
  }

  const test = getTestResultForExercise(exerciseKey, anchorWeek, ctx.testResults);
  if (!test) {
    return {
      ...base,
      weight: null,
      status: 'missing_test',
      anchorWeek,
      message: `Сначала пройдите тест в неделю ${anchorWeek}`,
    };
  }

  const percent = weekRow.percent ?? 0;
  const weight = calcWorkingWeightV3({
    testWeight: test.weight,
    testReps: test.reps,
    targetPercent: percent,
    step: config.step,
    repsPlusOne: weekRow.repsPlusOne,
  });

  return {
    ...base,
    weight,
    status: 'ok',
    anchorWeek,
  };
}
````

### `packages/shared/src/program/v3/testWeeks.ts`
````
import type {TestResult, TestWeekNumber} from '../../types/index.ts';

export function getTestAnchorWeek(programWeek: number): TestWeekNumber | null {
  if (programWeek >= 5 && programWeek <= 8) return 4;
  if (programWeek >= 9 && programWeek <= 12) return 8;
  if (programWeek >= 13 && programWeek <= 16) return 12;
  return null;
}

export function getTestResultForExercise(
  exerciseKey: string,
  anchorWeek: TestWeekNumber,
  testResults: TestResult[] | undefined,
): TestResult | undefined {
  return testResults?.find(
    result => result.exerciseKey === exerciseKey && result.testWeek === anchorWeek,
  );
}

export function isTestWeek(programWeek: number): boolean {
  return programWeek === 4 || programWeek === 8 || programWeek === 12 || programWeek === 16;
}
````

### `packages/shared/src/program/v3/trainingV3.ts`
````
import type {
  SavedExercise,
  TestResult,
  TrainingPreferences,
  ProgramSettings,
} from '../../types/index.ts';
import type {TrainingExerciseRow} from '../../utils/training.ts';
import {DEFAULT_TRAINING_PREFERENCES} from '../../utils/training.ts';
import {buildLinearWorkingSets} from '../../utils/pyramid.ts';
import {resolveProgramSettings} from '../resolveProgramSettings.ts';
import {EXERCISES_V3, TRAINING_DAYS_V3} from './exercises.ts';
import {getPrescription} from './prescription.ts';

export function getTrainingDaysV3(daysPerWeek: number = 4) {
  return TRAINING_DAYS_V3.slice(0, Math.min(daysPerWeek, TRAINING_DAYS_V3.length));
}

export function getTrainingExercisesV3(
  dayIdx: number,
  weekIdx: number,
  _savedExercises: SavedExercise[],
  testResults: TestResult[] | undefined,
  preferences: TrainingPreferences = DEFAULT_TRAINING_PREFERENCES,
  programSettings?: ProgramSettings,
): TrainingExerciseRow[] {
  const settings = programSettings ?? resolveProgramSettings(null, '3.0');
  const days = getTrainingDaysV3(settings.daysPerWeek);
  const day = days[dayIdx];
  if (!day) return [];

  const programWeek = weekIdx + 1;
  const savedByKey = new Map(_savedExercises.map(saved => [saved.exerciseKey, saved]));

  return day.exerciseKeys.flatMap(key => {
    const config = EXERCISES_V3[key];
    if (!config) return [];

    const saved = savedByKey.get(key);
    const prescription = getPrescription(key, programWeek, {
      testResults,
      bodyWeight: saved?.bodyWeight,
      progressionPreset: settings.progressionPreset,
    });

    const scheme = {sets: prescription.sets, reps: prescription.reps};
    const totalWeight = prescription.weight ?? 0;
    const isPullup = !!config.isPullup;
    const extraWeight =
      isPullup && saved?.bodyWeight != null && prescription.weight != null
        ? prescription.weight - saved.bodyWeight
        : undefined;

    const workingSets = buildLinearWorkingSets(
      totalWeight > 0 ? totalWeight : 0,
      scheme.sets,
      scheme.reps,
    );

    const totalReps = workingSets.reduce((sum, set) => sum + set.reps, 0);

    return [
      {
        key,
        name: config.name,
        weight: totalWeight,
        scheme,
        totalReps,
        exerciseType: config.step >= 2.5 ? 'A' : 'C',
        warmupStep: config.step > 0 ? config.step : 2.5,
        isPullup,
        extraWeight,
        progressionMode: preferences.progressionMode,
        workingSets,
        warmupTopWeight: totalWeight,
        loadHint: prescription.loadLabel ?? prescription.message,
        prescriptionStatus: prescription.status,
      },
    ];
  });
}
````

### `packages/shared/src/program/v3/weekSchedule.ts`
````
export type WeekLoadKind = 'rm12' | 'rm10' | 'test' | 'percent';

export interface WeekScheduleRow {
  week: number;
  loadKind: WeekLoadKind;
  sets: number;
  reps: number;
  percent?: number;
  phase: string;
  repsPlusOne?: boolean;
}

export const WEEK_SCHEDULE_V3: WeekScheduleRow[] = [
  {week: 1, loadKind: 'rm12', sets: 1, reps: 8, phase: 'Подготовка'},
  {week: 2, loadKind: 'rm10', sets: 2, reps: 8, phase: 'Подготовка'},
  {week: 3, loadKind: 'rm10', sets: 3, reps: 8, phase: 'Подготовка'},
  {week: 4, loadKind: 'test', sets: 1, reps: 8, phase: 'Тест'},
  {week: 5, loadKind: 'percent', sets: 3, reps: 8, percent: 0.7, phase: 'Мезоцикл 1'},
  {week: 6, loadKind: 'percent', sets: 4, reps: 6, percent: 0.75, phase: 'Мезоцикл 1'},
  {week: 7, loadKind: 'percent', sets: 4, reps: 8, percent: 0.65, phase: 'Мезоцикл 1'},
  {week: 8, loadKind: 'test', sets: 1, reps: 1, percent: 0.825, phase: 'Тест'},
  {
    week: 9,
    loadKind: 'percent',
    sets: 4,
    reps: 8,
    percent: 0.725,
    phase: 'Мезоцикл 2',
    repsPlusOne: true,
  },
  {
    week: 10,
    loadKind: 'percent',
    sets: 4,
    reps: 6,
    percent: 0.775,
    phase: 'Мезоцикл 2',
    repsPlusOne: true,
  },
  {week: 11, loadKind: 'percent', sets: 3, reps: 10, percent: 0.65, phase: 'Мезоцикл 2'},
  {week: 12, loadKind: 'test', sets: 1, reps: 1, percent: 0.85, phase: 'Тест'},
  {week: 13, loadKind: 'percent', sets: 4, reps: 8, percent: 0.7, phase: 'Мезоцикл 3'},
  {week: 14, loadKind: 'percent', sets: 5, reps: 5, percent: 0.75, phase: 'Мезоцикл 3'},
  {week: 15, loadKind: 'percent', sets: 4, reps: 8, percent: 0.675, phase: 'Мезоцикл 3'},
  {week: 16, loadKind: 'test', sets: 1, reps: 1, percent: 0.9, phase: 'Тест'},
];

export function getWeekScheduleRow(programWeek: number): WeekScheduleRow | undefined {
  return WEEK_SCHEDULE_V3.find(row => row.week === programWeek);
}

export function getWeekScheduleV3(): WeekScheduleRow[] {
  return WEEK_SCHEDULE_V3;
}

/** Human-readable sets×reps; test weeks after W4 are one set to failure (1×?). */
export function formatWeekScheme(
  row: Pick<WeekScheduleRow, 'loadKind' | 'week' | 'sets' | 'reps'>,
): string {
  if (row.loadKind !== 'test') {
    return `${row.sets}×${row.reps}`;
  }
  if (row.week === 4) {
    return `1×${row.reps}`;
  }
  return '1×?';
}
````

### `packages/shared/src/types/auth.ts`
````
export interface AuthResult {
  token?: string
  name?: string
  error?: string
}

export interface StoredSession {
  token: string
  userName: string
}

export interface TokenStorage {
  load(): Promise<StoredSession>
  save(token: string, userName: string): Promise<void>
  clear(): Promise<void>
}
````

### `packages/shared/src/types/billing.ts`
````
export type BillingCurrency = 'RUB';

export interface BillingStatus {
  premium: boolean;
  freeLimit: number;
  used: number;
  remaining: number;
  price: number;
  currency: BillingCurrency;
  pendingPayment: boolean;
}

/** POST /calculator/calculate — field names match current calculator UI */
export interface CalculationRequestPayload {
  exerciseKey: string;
  testReps: number;
  requestId: string;
  testWeight?: number;
  testBodyWeight?: number;
  testExtraWeight?: number;
}

export interface CalculationSuccessResponse {
  exerciseKey: string;
  testWeight: number;
  testReps: number;
  oneRM: number;
  date: string;
  bodyWeight?: number;
  cached?: boolean;
}

export interface LimitReachedErrorResponse {
  error: 'CALCULATION_LIMIT_REACHED';
  remaining: 0;
}

export interface CheckoutResponse {
  transactionId: string;
  paymentUrl: string;
}

export interface CalculationHistoryItem {
  id: string;
  exerciseKey: string;
  testWeight: number;
  testReps: number;
  oneRM: number;
  bodyWeight?: number;
  createdAt: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export class CalculatorApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly body?: unknown;

  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.name = 'CalculatorApiError';
    this.status = status;
    this.body = body;
    if (isRecord(body) && body.error === 'CALCULATION_LIMIT_REACHED') {
      this.code = 'CALCULATION_LIMIT_REACHED';
    }
  }
}

export function isCalculationLimitError(error: unknown): error is CalculatorApiError {
  return error instanceof CalculatorApiError && error.code === 'CALCULATION_LIMIT_REACHED';
}
````

### `packages/shared/src/types/index.ts`
````
// ============================================================
// TYPES — описывают форму всех данных в приложении
// ============================================================

export * from './auth.ts';
export * from './billing.ts';

export interface WeekScheme {
  sets: number;
  reps: number;
}

export interface WarmupSet {
  label: string;
  weight: number;
  reps: number;
  rest: string;
  purpose: string;
}

export type SplitMuscleId = 'chest' | 'biceps' | 'legs' | 'shoulders' | 'back' | 'triceps';

export type SplitWeightMode = 'progression' | 'fixed' | 'scheme_only';

export interface ExerciseConfig {
  name: string;
  type: 'A' | 'B' | 'C' | 'D';
  step: number;
  warmupStep: number;
  percentages: number[];
  weekSchemes: WeekScheme[];
  primaryMuscle: SplitMuscleId;
  /** Bodyweight lifts are tracked as bodyWeight + extra load. */
  usesBodyWeight?: boolean;
  isPullup?: boolean;
}

export type SplitDayNumber = 1 | 2 | 3 | 4;

/** Связка двух упражнений дня: рекомендованная группировка, не жёсткая механика. */
export interface ExercisePair {
  id: string;
  /** Первое упражнение связки (exerciseKey из дня). */
  a: string;
  /** Второе упражнение связки. */
  b: string;
  /** Подсказка по отдыху после A, секунды. Не движок, а дефолт для таймера. */
  restAfterA?: number;
  /** Подсказка по отдыху после B, секунды. */
  restAfterB?: number;
}

/** Тип блока выполнения (Фаза 2 плана). */
export type BlockType = 'single' | 'pair' | 'cluster';

/** Режим подходов блока. */
export type SetMode = 'linear' | 'pyramid' | 'cluster';

/** Конфигурация блокового (cluster) подхода. */
export interface ClusterConfig {
  /** повторений в мини-подходе, напр. 2 */
  miniReps: number;
  /** отдых внутри подхода между мини-подходами, сек (20–30) */
  intraRestSec: number;
}

/** Блок выполнения дня: 1 упражнение (single), 2 (pair) или 3+ (cluster). */
export interface Block {
  id: string;
  type: BlockType;
  /** exerciseKey из каталога. */
  exerciseKeys: string[];
  /** Подсказка по отдыху между подходами (сек), опционально. */
  restHintSec?: number;
  /** Режим подходов: linear / pyramid / cluster. По умолчанию linear. */
  setMode?: SetMode;
  /** Конфиг cluster-подходов; только при setMode === 'cluster'. */
  cluster?: ClusterConfig;
}


/**
 * Схема подходов упражнения в конкретном дне (перекрывает weekSchemes программы).
 * Пустое поле = поведение как сейчас (схемы из ExerciseConfig.weekSchemes).
 */
export type DaySchemeOverrides = Partial<Record<SplitDayNumber, Record<string, WeekScheme>>>;

export interface SplitDayConfig {
  dayNumber: SplitDayNumber;
  muscles: SplitMuscleId[];
  label?: string;
}

/** Person who owns a set of splits. Splits from one profile stay hidden in another. */
export interface TrainingProfile {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomSplit {
  id: string;
  name: string;
  /** Owner. Missing ids are grouped into the «Основной» profile on load. */
  profileId?: string;
  daysPerWeek: 2 | 3 | 4;
  days: SplitDayConfig[];
  varyIntensity: boolean;
  weightMode: SplitWeightMode;
  /** Exactly two leg exercise keys when legs are used in the split. (Deprecated) */
  legExercises?: [string, string];
  fixedWeights?: Record<string, number[]>;
  /** (Deprecated) */
  exerciseDayOverrides?: Record<string, SplitDayNumber>;
  /** Exercise keys hidden from specific training days. (Deprecated) */
  excludedExercisesByDay?: Partial<Record<SplitDayNumber, string[]>>;
  /** Explicit list of exercise keys for each day. If present, it overrides legacy muscle-based population. */
  customExercisesByDay?: Partial<Record<SplitDayNumber, string[]>>;
  /**
   * Схема подходов конкретного упражнения в конкретном дне.
   * Перекрывает weekSchemes программы: например, в программе 4×4, а в дне стоит 5×4.
   */
  schemeOverridesByDay?: DaySchemeOverrides;
  /**
   * Связки упражнений дня (S3). Журнал не меняется: подходы пишутся по exerciseKey.
   * Связка — подсказка для выполнения, а не планировщик отдыха.
   */
  pairsByDay?: Partial<Record<SplitDayNumber, ExercisePair[]>>;
  /** Блоки выполнения дня (Фаза 2). Производная от customExercisesByDay + pairsByDay; хранится для миграции. */
  blocksByDay?: Partial<Record<SplitDayNumber, Block[]>>;
  /** Версия схемы сплита (1 — legacy, 2 — блоки). */
  schemaVersion?: number;
  /**
   * Идентификатор пресета, из которого создан сплит (S1-остаток).
   * Пометка «из пресета» в списке; копия правится свободно.
   */
  sourcePresetId?: string;
  /**
   * 0-based week indices (0–7) the athlete marked as completed in the
   * 8-week progression preview.
   */
  completedWeeks?: number[];
  /**
   * Progression days marked done. `week` is 0–7; `day` is the split day number.
   */
  completedDays?: Array<{week: number; day: SplitDayNumber}>;
  createdAt: string;
  updatedAt: string;
}

export interface SavedExercise {
  exerciseKey: string;
  testWeight: number;
  testReps: number;
  oneRM: number;
  date: string;
  bodyWeight?: number;
}

/**
 * Immutable input snapshot for one calculated split forecast.
 * Completion marks remain mutable so progress survives future visits.
 */
export interface SplitCalculation {
  id: string;
  /** Denormalized for filtering; defaults to split.id on load. */
  splitId?: string;
  calculatedAt: string;
  split: CustomSplit;
  exercises: SavedExercise[];
}

export interface TrainingProgress {
  completedSessions: number;
}

export type ActiveProgram = '2.0' | '3.0';

export type TestWeekNumber = 4 | 8 | 12 | 16;

export interface TestResult {
  exerciseKey: string;
  testWeek: TestWeekNumber;
  weight: number;
  reps: number;
  date: string;
}

/** Single calculator track: optimal wave progression (Program 2.0). */
export type ProgressionPreset = 'general';

export const PROGRAM_DAYS_PER_WEEK = 2 as const;

export interface ProgramSettings {
  progressionPreset: ProgressionPreset;
  daysPerWeek: typeof PROGRAM_DAYS_PER_WEEK;
}

export const DEFAULT_PROGRAM_SETTINGS: ProgramSettings = {
  progressionPreset: 'general',
  daysPerWeek: PROGRAM_DAYS_PER_WEEK,
};

export type ProgressionMode = 'linear' | 'pyramid';

export type PyramidType = 'descending' | 'ascending';

export interface TrainingPreferences {
  progressionMode: ProgressionMode;
  pyramidType: PyramidType;
  /** Target RPE for pyramid working sets (7–9). */
  rpeBase: number;
}

export interface WorkingSetPrescription {
  set: number;
  weight: number;
  reps: number;
}

export interface JournalSet {
  setIndex: number;
  weight: number;
  reps: number;
  rpe?: number;
  note?: string;
  additionalWeight?: number;
}

export interface JournalSession {
  id: string;
  exerciseKey: string;
  date: string;
  sets: JournalSet[];
  sessionNote?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface UserData {
  name: string;
  exercises: SavedExercise[];
  trainingProgress?: TrainingProgress;
  trainingProgressByProgram?: Partial<Record<ActiveProgram, TrainingProgress>>;
  trainingPreferences?: TrainingPreferences;
  journal?: JournalSession[];
  splits?: CustomSplit[];
  profiles?: TrainingProfile[];
  activeProfileId?: string | null;
  activeSplitId?: string | null;
  splitCalculations?: SplitCalculation[];
  activeSplitCalculationId?: string | null;
  /** Default strength tests per training profile (key = profile id). */
  exercisesByProfileId?: Record<string, SavedExercise[]>;
  activeProgram?: ActiveProgram;
  testResults?: TestResult[];
  programSettings?: ProgramSettings;
  /** Прогресс обучения (лекции/самоучитель), ключ = id шага LEARNING_TRACK. */
  learningProgress?: LearningProgress;
}

/** Отметка одного шага маршрута обучения. */
export interface LearningItemProgress {
  read: boolean;
  checked?: 'ok' | 'retry';
  updatedAt: string;
}

/** Прогресс обучения: ключ — id шага трека (learning-track.ts). */
export type LearningProgress = Record<string, LearningItemProgress>;

export interface TrainingDayDef {
  dayNumber: 1 | 2 | 3 | 4;
  name: string;
  exerciseKeys: string[];
}

export interface MuscleMeta {
  label: string;
  color: string;
  catKey: string;
}

export interface FileWorkspacePaths {
  baseDir: string;
  inboxDir: string;
  analysisDir: string;
}

export interface FileWorkspaceOcrConfig {
  baseUrl: string;
  model: string;
}

export interface FileAnalysis {
  kind: string;
  summary: string;
  preview: string;
  metadata: Record<string, string | number | boolean>;
  suggestedUse: string[];
  generatedAt: string;
  source: {
    name: string;
    relativePath: string;
    sizeBytes: number;
    sizeLabel: string;
    modifiedAt: string;
  };
}

export interface WorkspaceFileEntry {
  name: string;
  relativePath: string;
  extension: string;
  sizeBytes: number;
  sizeLabel: string;
  modifiedAt: string;
  hasAnalysis: boolean;
  analysis: FileAnalysis | null;
}

export interface FileWorkspaceResponse {
  paths: FileWorkspacePaths;
  ocr: FileWorkspaceOcrConfig;
  files: WorkspaceFileEntry[];
}
````

### `packages/shared/src/types/security.ts`
````
export type StrengthScore = 0 | 1 | 2 | 3 | 4;
export type StrengthLabel = 'weak' | 'fair' | 'good' | 'strong';

export interface PasswordCriteria {
  minLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasDigit: boolean;
  hasSpecial: boolean;
}

export interface PasswordValidationResult {
  criteria: PasswordCriteria;
  score: StrengthScore;
  label: StrengthLabel;
  isValid: boolean;
}
````

### `packages/shared/src/utils/api.ts`
````
import {CATALOG_EXERCISES} from '../data/exercises.ts';
import {isV3ExerciseKey} from '../program/v3/exercises.ts';
import {normalizeLegExercises} from '../data/split-exercises.ts';
import {normalizeDaySchemeOverrides} from '../data/split-schemes.ts';
import {migrateSplitToBlocks} from '../data/split-blocks.ts';
import {normalizePairsByDay} from '../data/split-pairs.ts';
import type {
  ActiveProgram,
  CustomSplit,
  FileWorkspaceResponse,
  JournalSession,
  JournalSet,
  LearningItemProgress,
  LearningProgress,
  SavedExercise,
  SplitCalculation,
  SplitMuscleId,
  TestResult,
  TestWeekNumber,
  UserData,
} from '../types/index.ts';
import type {AuthResult} from '../types/auth.ts';
import type {
  BillingStatus,
  CalculationHistoryItem,
  CalculationRequestPayload,
  CalculationSuccessResponse,
  CheckoutResponse,
} from '../types/billing.ts';
import {CalculatorApiError} from '../types/billing.ts';
import {JOURNAL_LIMITS} from './journalLimits.ts';
import {clearOutboxIfNotNewer, isRetryableNetworkError, writeOutbox} from './offlineOutbox.ts';
import {ensureTrainingProfiles} from './training-profiles.ts';

const AUTH_EXPIRED = 'AUTH_EXPIRED';
const API_UNAVAILABLE = 'API_UNAVAILABLE';
const LOAD_USER_FAILED = 'Не удалось загрузить данные пользователя';

function decodeBase64Url(value: string): string {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');

  if (typeof globalThis.atob === 'function') {
    return globalThis.atob(padded);
  }

  const buffer = (
    globalThis as {
      Buffer?: {
        from(input: string, encoding: string): {toString(encoding: string): string};
      };
    }
  ).Buffer;

  if (buffer) {
    return buffer.from(padded, 'base64').toString('utf-8');
  }

  throw new Error('Base64 decoder is unavailable');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function positiveNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null;
}

function positiveInteger(value: unknown): number | null {
  return Number.isInteger(value) && Number(value) > 0 ? Number(value) : null;
}

function nonNegativeInteger(value: unknown): number | null {
  return Number.isInteger(value) && Number(value) >= 0 ? Number(value) : null;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function trimNote(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, JOURNAL_LIMITS.MAX_NOTE_LENGTH);
}

function normalizeLoadedExercise(exercise: unknown): SavedExercise | null {
  if (!isRecord(exercise)) return null;

  const exerciseKey = typeof exercise.exerciseKey === 'string' ? exercise.exerciseKey.trim() : '';
  const date = typeof exercise.date === 'string' ? exercise.date.trim() : '';
  if (!exerciseKey || !date) return null;
  if (!CATALOG_EXERCISES[exerciseKey] && !isV3ExerciseKey(exerciseKey)) return null;

  const testWeight = positiveNumber(exercise.testWeight);
  const testReps = positiveInteger(exercise.testReps);
  const oneRM = positiveNumber(exercise.oneRM);
  if (testWeight === null || testReps === null || oneRM === null) return null;

  const bodyWeight = positiveNumber(exercise.bodyWeight);
  return {
    exerciseKey,
    testWeight,
    testReps,
    oneRM,
    date,
    ...(bodyWeight !== null ? {bodyWeight} : {}),
  };
}

function normalizeJournalSet(set: unknown, index: number): JournalSet | null {
  if (!isRecord(set)) return null;

  const weight = positiveNumber(set.weight);
  const reps = positiveInteger(set.reps);
  if (weight === null || reps === null) return null;

  const setIndex = positiveInteger(set.setIndex) ?? index + 1;
  const normalized: JournalSet = {setIndex, weight, reps};

  if (set.rpe !== undefined) {
    if (typeof set.rpe !== 'number' || !Number.isFinite(set.rpe) || set.rpe < 6 || set.rpe > 10) {
      return null;
    }
    normalized.rpe = set.rpe;
  }

  const note = trimNote(set.note);
  if (note) normalized.note = note;

  const additionalWeight = positiveNumber(set.additionalWeight);
  if (additionalWeight !== null) normalized.additionalWeight = additionalWeight;

  return normalized;
}

function normalizeJournalSession(session: unknown): JournalSession | null {
  if (!isRecord(session)) return null;

  const id = typeof session.id === 'string' ? session.id.trim() : '';
  const exerciseKey = typeof session.exerciseKey === 'string' ? session.exerciseKey.trim() : '';
  const date = typeof session.date === 'string' ? session.date.trim() : '';
  const createdAt = typeof session.createdAt === 'string' ? session.createdAt.trim() : '';

  if (!id || !exerciseKey || !date || !ISO_DATE_RE.test(date)) return null;
  if (!CATALOG_EXERCISES[exerciseKey]) return null;
  if (!createdAt) return null;
  if (!Array.isArray(session.sets) || session.sets.length === 0) return null;

  const sets = session.sets
    .map((set, index) => normalizeJournalSet(set, index))
    .filter((set): set is JournalSet => set !== null);

  if (sets.length === 0) return null;

  const normalized: JournalSession = {id, exerciseKey, date, sets, createdAt};

  const sessionNote = trimNote(session.sessionNote);
  if (sessionNote) normalized.sessionNote = sessionNote;

  if (typeof session.updatedAt === 'string' && session.updatedAt.trim()) {
    normalized.updatedAt = session.updatedAt.trim();
  }

  return normalized;
}

export function jwtName(token: string): string | null {
  try {
    return JSON.parse(decodeBase64Url(token.split('.')[1] ?? '')).name ?? null;
  } catch {
    return null;
  }
}

export function normalizeLoadedUser(input: unknown, fallbackName: string): UserData {
  if (!isRecord(input)) return {name: fallbackName, exercises: []};

  const name =
    typeof input.name === 'string' && input.name.trim() ? input.name.trim() : fallbackName;

  const exercises = Array.isArray(input.exercises)
    ? input.exercises
        .map(exercise => normalizeLoadedExercise(exercise))
        .filter((exercise): exercise is SavedExercise => exercise !== null)
    : [];

  const completedSessions = isRecord(input.trainingProgress)
    ? nonNegativeInteger(input.trainingProgress.completedSessions)
    : null;

  const journal = Array.isArray(input.journal)
    ? input.journal
        .map(session => normalizeJournalSession(session))
        .filter((session): session is JournalSession => session !== null)
    : [];

  const splits = Array.isArray(input.splits)
    ? input.splits
        .map(split => normalizeLoadedSplit(split))
        .filter((split): split is CustomSplit => split !== null)
    : [];

  const activeSplitId =
    typeof input.activeSplitId === 'string' && input.activeSplitId.trim()
      ? input.activeSplitId.trim()
      : null;
  const splitCalculations = Array.isArray(input.splitCalculations)
    ? input.splitCalculations
        .map(entry => normalizeLoadedSplitCalculation(entry))
        .filter((entry): entry is SplitCalculation => entry !== null)
    : [];
  const activeSplitCalculationId =
    typeof input.activeSplitCalculationId === 'string' && input.activeSplitCalculationId.trim()
      ? input.activeSplitCalculationId.trim()
      : null;

  const activeProgram: ActiveProgram | undefined =
    input.activeProgram === '3.0' ? '3.0' : input.activeProgram === '2.0' ? '2.0' : undefined;

  let trainingProgressByProgram:
    | Partial<Record<ActiveProgram, {completedSessions: number}>>
    | undefined;
  if (isRecord(input.trainingProgressByProgram)) {
    const byProgram = input.trainingProgressByProgram as Record<string, unknown>;
    const normalized: Partial<Record<ActiveProgram, {completedSessions: number}>> = {};
    for (const program of ['2.0', '3.0'] as const) {
      const block = byProgram[program];
      if (!isRecord(block)) continue;
      const sessions = nonNegativeInteger(block.completedSessions);
      if (sessions === null) continue;
      normalized[program] = {completedSessions: sessions};
    }
    if (Object.keys(normalized).length > 0) trainingProgressByProgram = normalized;
  }

  let learningProgress: LearningProgress | undefined;
  if (isRecord(input.learningProgress)) {
    const source = input.learningProgress as Record<string, unknown>;
    const normalized: LearningProgress = {};
    for (const [itemId, value] of Object.entries(source)) {
      if (!itemId.trim() || !isRecord(value)) continue;
      if (typeof value.read !== 'boolean') continue;
      const read = value.read;
      const updatedAt = typeof value.updatedAt === 'string' ? value.updatedAt.trim() : '';
      if (!updatedAt) continue;
      const item: LearningItemProgress = {read, updatedAt};
      if (value.checked === 'ok' || value.checked === 'retry') item.checked = value.checked;
      normalized[itemId] = item;
    }
    if (Object.keys(normalized).length > 0) learningProgress = normalized;
  }

  const testResults = Array.isArray(input.testResults)
    ? input.testResults.flatMap((entry): TestResult[] => {
        if (!isRecord(entry)) return [];
        const exerciseKey = typeof entry.exerciseKey === 'string' ? entry.exerciseKey.trim() : '';
        const testWeek = entry.testWeek;
        const date = typeof entry.date === 'string' ? entry.date.trim() : '';
        const weight = positiveNumber(entry.weight);
        const reps = positiveInteger(entry.reps);
        if (!exerciseKey || !date || weight === null || reps === null) return [];
        if (testWeek !== 4 && testWeek !== 8 && testWeek !== 12 && testWeek !== 16) return [];
        if (!isV3ExerciseKey(exerciseKey)) return [];
        return [
          {
            exerciseKey,
            testWeek: testWeek as TestWeekNumber,
            weight,
            reps,
            date,
          },
        ];
      })
    : [];

  const ensured = ensureTrainingProfiles({
    profiles: input.profiles,
    splits,
    splitCalculations,
    activeProfileId:
      typeof input.activeProfileId === 'string' ? input.activeProfileId.trim() : null,
    activeSplitId,
  });

  const base: UserData = {name, exercises};
  if (completedSessions !== null) base.trainingProgress = {completedSessions};
  if (trainingProgressByProgram && Object.keys(trainingProgressByProgram).length > 0) {
    base.trainingProgressByProgram = trainingProgressByProgram;
  }
  if (activeProgram) base.activeProgram = activeProgram;
  if (testResults.length > 0) base.testResults = testResults;
  if (journal.length > 0) base.journal = journal;
  if (ensured.splits.length > 0) base.splits = ensured.splits;
  if (ensured.profiles.length > 0) base.profiles = ensured.profiles;
  if (ensured.activeProfileId) base.activeProfileId = ensured.activeProfileId;
  if (activeSplitId) base.activeSplitId = activeSplitId;
  if (ensured.splitCalculations.length > 0) base.splitCalculations = ensured.splitCalculations;
  if (activeSplitCalculationId) base.activeSplitCalculationId = activeSplitCalculationId;
  if (learningProgress) base.learningProgress = learningProgress;

  return base;
}

const SPLIT_MUSCLES = new Set<SplitMuscleId>([
  'chest',
  'biceps',
  'legs',
  'shoulders',
  'back',
  'triceps',
]);

function normalizeLoadedSplit(input: unknown): CustomSplit | null {
  if (!isRecord(input)) return null;

  const id = typeof input.id === 'string' ? input.id.trim() : '';
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const createdAt = typeof input.createdAt === 'string' ? input.createdAt.trim() : '';
  const updatedAt = typeof input.updatedAt === 'string' ? input.updatedAt.trim() : '';
  const daysPerWeek = input.daysPerWeek;

  if (!id || !name || !createdAt || !updatedAt) return null;
  if (daysPerWeek !== 2 && daysPerWeek !== 3) return null;
  if (typeof input.varyIntensity !== 'boolean') return null;
  if (
    input.weightMode !== 'progression' &&
    input.weightMode !== 'fixed' &&
    input.weightMode !== 'scheme_only'
  ) {
    return null;
  }
  if (!Array.isArray(input.days) || input.days.length !== daysPerWeek) return null;

  const days = input.days.flatMap(day => {
    if (!isRecord(day)) return [];
    const dayNumber = day.dayNumber;
    if (dayNumber !== 1 && dayNumber !== 2 && dayNumber !== 3) return [];
    if (!Array.isArray(day.muscles) || day.muscles.length === 0) return [];

    const muscles = day.muscles.flatMap(muscle => {
      if (typeof muscle !== 'string' || !SPLIT_MUSCLES.has(muscle as SplitMuscleId)) return [];
      return [muscle as SplitMuscleId];
    });

    if (muscles.length === 0) return [];
    return [{dayNumber: dayNumber as 1 | 2 | 3, muscles}];
  });

  if (days.length !== daysPerWeek) return null;

  const split: CustomSplit = {
    id,
    name,
    daysPerWeek,
    days,
    varyIntensity: input.varyIntensity,
    weightMode: input.weightMode,
    createdAt,
    updatedAt,
  };

  if (typeof input.profileId === 'string' && input.profileId.trim()) {
    split.profileId = input.profileId.trim();
  }

  if (Array.isArray(input.legExercises) && input.legExercises.length === 2) {
    split.legExercises = normalizeLegExercises(input.legExercises);
  }

  if (isRecord(input.customExercisesByDay)) {
    const customExercisesByDay: Partial<Record<1 | 2 | 3 | 4, string[]>> = {};
    for (const dayNum of [1, 2, 3, 4] as const) {
      const keys = input.customExercisesByDay[dayNum];
      if (!Array.isArray(keys)) continue;
      const trimmed = keys
        .filter((key): key is string => typeof key === 'string' && Boolean(key.trim()))
        .map(key => key.trim());
      if (trimmed.length > 0) customExercisesByDay[dayNum] = trimmed;
    }
    if (Object.keys(customExercisesByDay).length > 0) {
      split.customExercisesByDay = customExercisesByDay;
    }
  }

  // Схемы подходов конкретного дня (S1): битые записи отбрасываются.
  const schemeOverridesByDay = normalizeDaySchemeOverrides(input.schemeOverridesByDay);
  if (schemeOverridesByDay) {
    split.schemeOverridesByDay = schemeOverridesByDay;
  }

  // Связки упражнений дня (S3).
  const pairsByDay = normalizePairsByDay(input.pairsByDay);
  if (pairsByDay) {
    split.pairsByDay = pairsByDay;
  }
  if (typeof input.sourcePresetId === 'string' && input.sourcePresetId.trim()) {
    split.sourcePresetId = input.sourcePresetId.trim();
  }
  // Фаза 2: миграция сплита к схеме v2 (блоки).
  const migrated = migrateSplitToBlocks(split);
  if (migrated.blocksByDay) split.blocksByDay = migrated.blocksByDay;
  if (migrated.schemaVersion) split.schemaVersion = migrated.schemaVersion;

  // Server already persists these on PUT /api/users/:name — must survive loadUser
  // or week/day progress looks empty after every login.
  if (Array.isArray(input.completedWeeks)) {
    const completedWeeks = [
      ...new Set(
        input.completedWeeks.filter(
          (week): week is number =>
            typeof week === 'number' && Number.isInteger(week) && week >= 0 && week <= 7,
        ),
      ),
    ].sort((a, b) => a - b);
    if (completedWeeks.length > 0) split.completedWeeks = completedWeeks;
  }

  if (Array.isArray(input.completedDays)) {
    const seen = new Set<string>();
    const completedDays: Array<{week: number; day: 1 | 2 | 3}> = [];
    for (const entry of input.completedDays) {
      if (!isRecord(entry)) continue;
      const week = entry.week;
      const day = entry.day;
      if (typeof week !== 'number' || !Number.isInteger(week) || week < 0 || week > 7) continue;
      if (day !== 1 && day !== 2 && day !== 3) continue;
      const key = `${week}:${day}`;
      if (seen.has(key)) continue;
      seen.add(key);
      completedDays.push({week, day});
    }
    completedDays.sort((a, b) => a.week - b.week || a.day - b.day);
    if (completedDays.length > 0) split.completedDays = completedDays;
  }

  return split;
}

function normalizeLoadedSplitCalculation(input: unknown): SplitCalculation | null {
  if (!isRecord(input)) return null;

  const id = typeof input.id === 'string' ? input.id.trim() : '';
  const calculatedAt = typeof input.calculatedAt === 'string' ? input.calculatedAt.trim() : '';
  const split = normalizeLoadedSplit(input.split);
  if (!id || !calculatedAt || !split) return null;

  const exercises = Array.isArray(input.exercises)
    ? input.exercises
        .map(exercise => normalizeLoadedExercise(exercise))
        .filter((exercise): exercise is SavedExercise => exercise !== null)
    : [];

  return {id, calculatedAt, split, exercises};
}

async function apiJson<T>(
  baseUrl: string,
  path: string,
  token: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init?.headers || {}),
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Сессия истекла');
  }

  if (!response.ok) {
    let message = 'Ошибка запроса';

    try {
      const errorBody = await response.json();
      if (typeof errorBody?.error === 'string') message = errorBody.error;
    } catch {
      message = 'Ошибка запроса';
    }

    throw new Error(message);
  }

  return response.json();
}

async function apiJsonCalculator<T>(
  baseUrl: string,
  path: string,
  token: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Сессия истекла');
  }

  if (!response.ok) {
    const body = await parseJsonSafe(response);
    const message =
      isRecord(body) && typeof body.error === 'string' ? body.error : 'Ошибка запроса';
    throw new CalculatorApiError(response.status, message, body);
  }

  return response.json();
}

async function parseJsonSafe(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export function createApiClient(baseUrl: string) {
  async function loadUser(name: string, token: string): Promise<UserData | null> {
    try {
      const response = await fetch(`${baseUrl}/users/${encodeURIComponent(name)}`, {
        headers: {Authorization: `Bearer ${token}`},
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error(AUTH_EXPIRED);
      }

      if (!response.ok) throw new Error(LOAD_USER_FAILED);

      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        throw new Error(API_UNAVAILABLE);
      }

      return normalizeLoadedUser(await response.json(), name);
    } catch (error) {
      if (error instanceof Error && error.message === AUTH_EXPIRED) return null;
      throw error instanceof Error ? error : new Error(LOAD_USER_FAILED);
    }
  }

  async function saveUser(
    data: UserData,
    token: string,
  ): Promise<{ok: boolean; error?: string; pending?: boolean}> {
    const startedAt = new Date().toISOString();
    try {
      const response = await fetch(`${baseUrl}/users/${encodeURIComponent(data.name)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        let error = `HTTP ${response.status}`;
        try {
          const body = await response.json();
          if (body && typeof body.error === 'string') {
            error = body.error;
          }
        } catch {
          // Keep the HTTP status when the API did not return a JSON error body.
        }
        console.error('saveUser failed on API side:', error);
        return {ok: false, error};
      }
      if (typeof localStorage !== 'undefined') {
        try {
          clearOutboxIfNotNewer(localStorage, data.name, startedAt);
        } catch (storageError) {
          console.error('Failed to clear offline outbox:', storageError);
        }
      }
      return {ok: true};
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Network error';
      if (isRetryableNetworkError(message)) {
        if (typeof localStorage !== 'undefined') {
          try {
            writeOutbox(localStorage, {
              data,
              token,
              updatedAt: new Date().toISOString(),
            });
          } catch (storageError) {
            console.error('Failed to queue offline save:', storageError);
          }
        }
        return {ok: true, pending: true};
      }
      console.error('saveUser network/unknown error:', err);
      return {ok: false, error: message};
    }
  }

  async function apiAuth(
    path: 'login' | 'register',
    body: {name: string; password: string},
  ): Promise<AuthResult> {
    try {
      const response = await fetch(`${baseUrl}/auth/${path}`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body),
      });

      const payload = await parseJsonSafe(response);

      if (!response.ok) {
        if (isRecord(payload) && typeof payload.error === 'string' && payload.error.trim()) {
          return {error: payload.error.trim()};
        }

        if (response.status === 404) {
          return {
            error:
              'API не найден. Проверь VITE_API_URL — нужен суффикс /api (например http://127.0.0.1:3002/api).',
          };
        }

        return {
          error: response.status >= 500 ? 'Ошибка сервера' : 'Ошибка авторизации',
        };
      }

      if (!isRecord(payload)) {
        return {error: 'Некорректный ответ сервера'};
      }

      return {
        ...(typeof payload.token === 'string' ? {token: payload.token} : {}),
        ...(typeof payload.name === 'string' ? {name: payload.name} : {}),
        ...(typeof payload.error === 'string' ? {error: payload.error} : {}),
      };
    } catch {
      return {error: 'Нет соединения с сервером'};
    }
  }

  async function apiLogout(token: string): Promise<{ok: boolean}> {
    try {
      const response = await fetch(`${baseUrl}/auth/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return {ok: response.ok};
    } catch {
      return {ok: false};
    }
  }

  function loadFileWorkspace(token: string): Promise<FileWorkspaceResponse> {
    return apiJson(baseUrl, '/files/workspace', token);
  }

  function analyzeFileWorkspace(token: string): Promise<FileWorkspaceResponse> {
    return apiJson(baseUrl, '/files/workspace/analyze', token, {method: 'POST'});
  }

  function analyzeSingleWorkspaceFile(
    token: string,
    fileName: string,
  ): Promise<FileWorkspaceResponse> {
    return apiJson(baseUrl, `/files/workspace/analyze/${encodeURIComponent(fileName)}`, token, {
      method: 'POST',
    });
  }

  function getBillingStatus(token: string): Promise<BillingStatus> {
    return apiJson(baseUrl, '/billing/status', token);
  }

  function createCheckout(token: string): Promise<CheckoutResponse> {
    return apiJson(baseUrl, '/billing/checkout', token, {method: 'POST'});
  }

  function calculate(
    payload: CalculationRequestPayload,
    token: string,
  ): Promise<CalculationSuccessResponse> {
    return apiJsonCalculator(baseUrl, '/calculator/calculate', token, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  function getCalculationHistory(token: string): Promise<CalculationHistoryItem[]> {
    return apiJson(baseUrl, '/calculator/history', token);
  }

  return {
    jwtName,
    loadUser,
    saveUser,
    apiAuth,
    apiLogout,
    loadFileWorkspace,
    analyzeFileWorkspace,
    analyzeSingleWorkspaceFile,
    getBillingStatus,
    createCheckout,
    calculate,
    getCalculationHistory,
  };
}
````

### `packages/shared/src/utils/calc.ts`
````
import type {ExerciseConfig, WarmupSet} from '../types/index.ts';

export type OneRMMethod = 'epley' | 'brzycki';

/** Legacy Epley-style estimate (default). Brzycki: (100×W)/(101.3−2.67123×R). */
export function calc1RM(weight: number, reps: number, method: OneRMMethod = 'epley'): number {
  if (weight <= 0 || reps < 1) return 0;
  if (method === 'brzycki') {
    return (100 * weight) / (101.3 - 2.67123 * reps);
  }
  if (reps < 5) return weight / (1.0278 - 0.0278 * reps * 1.3);
  if (reps <= 8) return weight / (1.0278 - 0.0278 * reps * 1.2);
  return weight * (1 + 0.0333 * reps * 1.1);
}

export function ceilToStep(value: number, step: number): number {
  if (step <= 0) return value;
  return Math.ceil(value / step) * step;
}

export function roundWeight(value: number, step: number, type: 'A' | 'B' | 'C' | 'D'): number {
  if (type === 'C') return Math.floor(value / step) * step;
  return Math.ceil(value / step) * step;
}

export function calcWorkingWeight(oneRM: number, pct: number, cfg: ExerciseConfig): number {
  return roundWeight(oneRM * (pct / 100), cfg.step, cfg.type);
}

export function volumeClass(t: number): string {
  if (t >= 28) return 'v-hi';
  if (t <= 16) return 'v-lo';
  return 'v-md';
}

export function barColor(t: number): string {
  if (t >= 28) return '#ffb020';
  if (t <= 16) return '#ff4d4d';
  return '#ffc94d';
}

type WarmupTemplate = {pct: number; reps: number; rest: string; purpose: string};

const WARMUP_TEMPLATES: Record<'A' | 'B' | 'C' | 'D', WarmupTemplate[]> = {
  A: [
    {pct: 0.27, reps: 10, rest: '1–2 мин', purpose: 'паттерн упражнения, активация'},
    {pct: 0.44, reps: 8, rest: '2–3 мин', purpose: 'разгрев'},
    {pct: 0.67, reps: 5, rest: '2–3 мин', purpose: 'подготовка к рабочим весам'},
    {pct: 0.83, reps: 3, rest: '3–4 мин', purpose: 'активация ЦНС, около 83%'},
  ],
  B: [
    {pct: 0.37, reps: 10, rest: '1–2 мин', purpose: 'паттерн упражнения, активация'},
    {pct: 0.62, reps: 6, rest: '2–3 мин', purpose: 'разгрев'},
    {pct: 0.83, reps: 3, rest: '2–3 мин', purpose: 'активация ЦНС, около 83%'},
  ],
  C: [
    {pct: 0.55, reps: 10, rest: '1–2 мин', purpose: 'разгрев, активация'},
    {pct: 0.8, reps: 6, rest: '2 мин', purpose: 'подготовка к рабочим весам'},
  ],
  D: [
    {pct: 0.5, reps: 12, rest: '1–2 мин', purpose: 'разгрев, техника'},
    {pct: 0.75, reps: 6, rest: '2 мин', purpose: 'подготовка к рабочим весам'},
  ],
};

export function calcWarmupSets(workingWeight: number, cfg: ExerciseConfig): WarmupSet[] {
  if (cfg.usesBodyWeight || cfg.isPullup) return [];
  if (!Number.isFinite(workingWeight) || workingWeight <= 0) return [];
  const step = cfg.warmupStep > 0 ? cfg.warmupStep : cfg.step > 0 ? cfg.step : 0;
  if (!(step > 0)) return [];
  const templates = WARMUP_TEMPLATES[cfg.type];
  return templates.map((t, i) => ({
    label: `Разм ${i + 1}`,
    weight: Math.floor((workingWeight * t.pct) / step) * step,
    reps: t.reps,
    rest: t.rest,
    purpose: t.purpose,
  }));
}
````

### `packages/shared/src/utils/calcValidators.ts`
````
/**
 * Strict parsers for calculator inputs that may come from untrusted
 * sources (URL query, localStorage, shared links). All three helpers
 * return `null` on invalid input — the caller decides whether to fall
 * back to a default or surface an error, keeping this module pure.
 */

import { EXERCISES } from '../data/exercises.ts'

/** Inclusive weight bounds (kg). Anything outside is treated as garbage
 *  — typical world-record totals do not exceed ~500 kg for a single
 *  movement, so 1000 is a generous upper bound. */
export const WEIGHT_MIN = 0.5
export const WEIGHT_MAX = 1000

/** Inclusive rep bounds. Below 1 is nonsensical; above 30 falls
 *  outside the validated range of Epley/Lander formulas used by
 *  calc1RM. */
export const REPS_MIN = 1
export const REPS_MAX = 30

export function parseWeight(raw: string | null | undefined): number | null {
  if (raw == null || raw === '') return null
  const n = Number(raw)
  if (!Number.isFinite(n)) return null
  if (n < WEIGHT_MIN || n > WEIGHT_MAX) return null
  return n
}

export function parseReps(raw: string | null | undefined): number | null {
  if (raw == null || raw === '') return null
  const n = Number(raw)
  if (!Number.isFinite(n)) return null
  if (!Number.isInteger(n)) return null
  if (n < REPS_MIN || n > REPS_MAX) return null
  return n
}

/**
 * Accepts an exercise key only if it exists in EXERCISES. This is a
 * whitelist check — `?ex=<script>` or an unknown legacy key returns
 * null so the caller can fall back to the default without trusting
 * the input.
 */
export function parseExerciseKey(raw: string | null | undefined): string | null {
  if (raw == null || raw === '') return null
  if (!Object.prototype.hasOwnProperty.call(EXERCISES, raw)) return null
  return raw
}
````

### `packages/shared/src/utils/cluster.ts`
````
/**
 * Cluster-подходы (Фаза 1 плана training-minimal-plan).
 *
 * Пример: 4×4 при cluster miniReps=2 → 4 подхода по [2,2], отдых 30с внутри.
 * reps=3, miniReps=1 → [1,1,1] с 20с; reps=4, miniReps=2 → [2,2] с 30с.
 */

export interface ClusterSet {
  set: number;
  mini: number[];
  intraRestSec: number;
  weight: number;
}

export interface ClusterConfig {
  miniReps: number;
  intraRestSec: number;
}

/**
 * Разбивает reps на мини-подходы по miniReps; каждый мини-подход — один элемент массива.
 */
export function buildClusterSets(opts: {
  weight: number;
  sets: number;
  reps: number;
  cluster: ClusterConfig;
}): ClusterSet[] {
  const {weight, sets, reps, cluster} = opts;
  const out: ClusterSet[] = [];
  if (!Number.isFinite(weight) || !Number.isFinite(sets) || !Number.isFinite(reps)) return out;
  if (sets <= 0 || reps <= 0) return out;
  const miniReps = Math.max(1, Math.floor(cluster.miniReps));
  const intraRestSec = Math.max(0, Math.floor(cluster.intraRestSec));
  for (let s = 1; s <= sets; s += 1) {
    const mini: number[] = [];
    let left = reps;
    while (left > 0) {
      const take = Math.min(miniReps, left);
      mini.push(take);
      left -= take;
    }
    out.push({set: s, mini, intraRestSec, weight});
  }
  return out;
}````

### `packages/shared/src/utils/cycles.ts`
````
/**
 * Сравнение циклов (Фаза 10 плана training-minimal).
 *
 * Цикл = 4 недели от даты первой сессии упражнения.
 * Тест-окно = последние 7 дней блока.
 */

import type {JournalSession} from '../types/index.ts';
import {sessionPeakWithReserve} from './reserve.ts';

export interface CyclePoint {
  cycle: number;
  raw: number;
  adjusted: number | null;
  rir: number | null;
  deltaRaw: number | null;
  deltaAdjusted: number | null;
}

const CYCLE_DAYS = 28;
const TEST_WINDOW_DAYS = 7;

function parseDate(s: string): number {
  const d = new Date(s + 'T12:00:00Z');
  return Number.isFinite(d.getTime()) ? d.getTime() : 0;
}

export function buildCycleSeries(sessions: JournalSession[]): CyclePoint[] {
  if (!sessions || sessions.length === 0) return [];
  const sorted = [...sessions].sort((a, b) => a.date.localeCompare(b.date));
  const first = parseDate(sorted[0].date);
  if (!first) return [];

  // group sessions by cycle
  const cycles = new Map<number, JournalSession[]>();
  for (const s of sorted) {
    const days = Math.floor((parseDate(s.date) - first) / (24 * 60 * 60 * 1000));
    const cycle = Math.floor(days / CYCLE_DAYS) + 1;
    if (!cycles.has(cycle)) cycles.set(cycle, []);
    cycles.get(cycle)!.push(s);
  }

  const result: CyclePoint[] = [];
  let prevRaw: number | null = null;
  let prevAdjusted: number | null = null;

  for (const [cycle, sess] of [...cycles.entries()].sort((a, b) => a[0] - b[0])) {
    // test window: last 7 days of the cycle
    const cycleStart = first + (cycle - 1) * CYCLE_DAYS * 24 * 60 * 60 * 1000;
    const windowStart = cycleStart + (CYCLE_DAYS - TEST_WINDOW_DAYS) * 24 * 60 * 60 * 1000;
    const windowSessions = sess.filter(s => parseDate(s.date) >= windowStart);

    // Отклонение от «последние 7 дней»: если тест-окно пустое, берём все сессии
    // цикла (чтобы не терять данные при разреженной истории). Задокументировано
    // в отчёте. См. journal-progress-chart-standard.md.
    const useSessions = windowSessions.length > 0 ? windowSessions : sess;

    let raw = 0;
    let adjusted: number | null = null;
    let rir: number | null = null;
    for (const s of useSessions) {
      const peak = sessionPeakWithReserve(s.sets);
      if (!peak) continue;
      if (peak.raw > raw) raw = peak.raw;
      if (peak.adjusted != null && (adjusted == null || peak.adjusted > adjusted)) {
        adjusted = peak.adjusted;
        rir = peak.rir;
      }
    }

    result.push({
      cycle,
      raw: Math.round(raw * 10) / 10,
      adjusted,
      rir,
      deltaRaw: prevRaw != null ? Math.round((raw - prevRaw) * 10) / 10 : null,
      deltaAdjusted: prevAdjusted != null && adjusted != null
        ? Math.round((adjusted - prevAdjusted) * 10) / 10
        : null,
    });

    if (raw > 0) prevRaw = raw;
    if (adjusted != null) prevAdjusted = adjusted;
  }

  return result;
}````

### `packages/shared/src/utils/geometry.ts`
````
export function pol(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg - 90) * Math.PI / 180
  return [+(cx + r * Math.cos(rad)).toFixed(2), +(cy + r * Math.sin(rad)).toFixed(2)]
}

export function donutArc(cx: number, cy: number, ro: number, ri: number, s: number, e: number): string {
  const [ax, ay] = pol(cx, cy, ro, s)
  const [bx, by] = pol(cx, cy, ro, e)
  const [cx2, cy2] = pol(cx, cy, ri, e)
  const [dx, dy] = pol(cx, cy, ri, s)
  const lg = e - s > 180 ? 1 : 0
  return `M${ax},${ay} A${ro},${ro} 0 ${lg} 1 ${bx},${by} L${cx2},${cy2} A${ri},${ri} 0 ${lg} 0 ${dx},${dy}Z`
}
````

### `packages/shared/src/utils/intensity.ts`
````
/**
 * Интенсивность → тон (Фаза 1 плана training-minimal-plan).
 *
 * Цвета маппятся на существующие токены (не новые HEX):
 *   light  → --color-success / зелёный
 *   medium → --color-warning / оранжевый
 *   peak   → --color-danger  / красный
 * Фон стека/чипа дня — tint-вариант токена.
 */

export type IntensityTone = 'light' | 'medium' | 'peak';

/** Пороги по % от 1ПМ. */
export function intensityTone(pct: number): IntensityTone {
  if (!Number.isFinite(pct)) return 'light';
  if (pct < 70) return 'light';
  if (pct < 80) return 'medium';
  return 'peak';
}

/** cluster разрешён только > 80% */
export function clusterAllowed(pct: number): boolean {
  return Number.isFinite(pct) && pct > 80;
}````

### `packages/shared/src/utils/journalLimits.ts`
````
export const JOURNAL_LIMITS = {
  MAX_SESSIONS: 500,
  MAX_SETS_PER_SESSION: 20,
  MAX_NOTE_LENGTH: 200,
  MAX_SET_NOTE_LENGTH: 120,
} as const

export function pruneJournal<T extends { createdAt: string; date: string }>(sessions: T[]): T[] {
  return [...sessions]
    .sort((a, b) => {
      const byDate = b.date.localeCompare(a.date)
      if (byDate !== 0) return byDate
      return String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? ''))
    })
    .slice(0, JOURNAL_LIMITS.MAX_SESSIONS)
}

export function todayLocalDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
````

### `packages/shared/src/utils/journalMetrics.ts`
````
import type {JournalSet} from '../types/index.ts';

export function e1rm(weight: number, reps: number): number {
  return weight * (1 + reps / 30);
}

export function sessionPeak(sets: JournalSet[]): number {
  if (sets.length === 0) return 0;
  return Math.max(...sets.map(set => e1rm(set.weight, set.reps)));
}

export function sessionVolume(sets: JournalSet[]): number {
  return sets.reduce((sum, set) => sum + set.weight * set.reps, 0);
}

export function sessionTopWeight(sets: JournalSet[]): number {
  if (sets.length === 0) return 0;
  return Math.max(...sets.map(set => set.weight));
}

export interface ChartPoint {
  date: string;
  peak: number;
}

export function buildPeakSeries(
  sessions: {date: string; sets: JournalSet[]}[],
  maxPoints = 8,
): ChartPoint[] {
  const byDate = new Map<string, number>();

  for (const session of sessions) {
    const peak = sessionPeak(session.sets);
    const prev = byDate.get(session.date) ?? 0;
    byDate.set(session.date, Math.max(prev, peak));
  }

  return [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-maxPoints)
    .map(([date, peak]) => ({date, peak}));
}

export function deltaLastWeeks(points: ChartPoint[], weeks = 4): number | null {
  if (points.length < 2) return null;
  const latestPoint = points[points.length - 1];
  if (!latestPoint) return null;
  const latest = latestPoint.peak;
  const cutoffIndex = Math.max(0, points.length - weeks - 1);
  const earlier = points[cutoffIndex]?.peak;
  if (earlier == null) return null;
  return Math.round((latest - earlier) * 10) / 10;
}

export function sessionHasWeights(session: {sets: JournalSet[]}): boolean {
  return session.sets.some(set => set.weight > 0 && set.reps > 0);
}

export function sessionTotalReps(sets: JournalSet[]): number {
  return sets.reduce((sum, set) => sum + set.reps, 0);
}
````

### `packages/shared/src/utils/journalSession.ts`
````
import type {JournalSession} from '../types/index.ts';

export interface JournalSessionIdentity {
  id: string;
  createdAt: string | undefined;
}

/**
 * Picks session id/createdAt for save: edit keeps id; today updates today's row;
 * other dates always create a new session (never steal today's id).
 */
export function resolveJournalSessionIdentity(
  editingSession: JournalSession | null | undefined,
  todaySession: JournalSession | null | undefined,
  sessionDate: string,
  today: string,
  newId: () => string = () => crypto.randomUUID(),
): JournalSessionIdentity {
  if (editingSession) {
    return {id: editingSession.id, createdAt: editingSession.createdAt};
  }
  if (sessionDate === today && todaySession) {
    return {id: todaySession.id, createdAt: todaySession.createdAt};
  }
  return {id: newId(), createdAt: undefined};
}
````

### `packages/shared/src/utils/muscles.ts`
````
import { EXERCISES } from '../data/exercises.ts'
import { MUSCLE_CONTRIB } from '../data/muscles.ts'

export function computeMuscleVol(): Record<string, number> {
  const result: Record<string, number> = {}

  for (const [key, cfg] of Object.entries(EXERCISES)) {
    const contrib = MUSCLE_CONTRIB[key]
    if (!contrib) continue

    const avgSets = cfg.weekSchemes.reduce((sum, week) => sum + week.sets, 0) / cfg.weekSchemes.length

    for (const [muscle, share] of Object.entries(contrib)) {
      result[muscle] = (result[muscle] || 0) + avgSets * share
    }
  }

  return result
}
````

### `packages/shared/src/utils/offlineOutbox.ts`
````
import type {UserData} from '../types/index.ts';

export const OUTBOX_KEY_PREFIX = 'gym_outbox_v1_';
export const OUTBOX_CHANGED_EVENT = 'gym-outbox-changed';

export interface OutboxStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface OutboxSnapshot {
  data: UserData;
  token: string;
  updatedAt: string;
}

export type ConnectionPhase = 'online' | 'offline' | 'syncing';

export function outboxKey(userName: string): string {
  return `${OUTBOX_KEY_PREFIX}${userName}`;
}

export function isRetryableNetworkError(error: unknown): boolean {
  const message =
    typeof error === 'string' ? error : error instanceof Error ? error.message : '';
  const normalized = message.trim().toLowerCase();
  if (!normalized) return false;
  return (
    normalized.includes('failed to fetch') ||
    normalized.includes('load failed') ||
    normalized.includes('network error') ||
    normalized.includes('offline') ||
    normalized.includes('network')
  );
}

export function connectionStatusLabel(phase: ConnectionPhase, pending: boolean): string {
  if (phase === 'syncing') return 'Отправляем правки на сервер';
  if (phase === 'offline' && pending) return 'Нет связи · правки на устройстве';
  if (phase === 'offline') return 'Нет связи с сервером';
  return 'Сервер на связи';
}

function isUserData(value: unknown): value is UserData {
  if (!value || typeof value !== 'object') return false;
  const record = value as {name?: unknown; exercises?: unknown};
  return typeof record.name === 'string' && Array.isArray(record.exercises);
}

function notifyOutboxChanged(): void {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
  window.dispatchEvent(new CustomEvent(OUTBOX_CHANGED_EVENT));
}

export function readOutbox(storage: OutboxStorage, userName: string): OutboxSnapshot | null {
  if (!userName) return null;
  const raw = storage.getItem(outboxKey(userName));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<OutboxSnapshot>;
    if (!isUserData(parsed.data)) return null;
    if (parsed.data.name !== userName) return null;
    if (typeof parsed.token !== 'string' || !parsed.token) return null;
    if (typeof parsed.updatedAt !== 'string' || !parsed.updatedAt) return null;
    return {data: parsed.data, token: parsed.token, updatedAt: parsed.updatedAt};
  } catch {
    return null;
  }
}

export function writeOutbox(storage: OutboxStorage, snapshot: OutboxSnapshot): void {
  const userName = snapshot.data.name;
  if (!userName) return;
  storage.setItem(outboxKey(userName), JSON.stringify(snapshot));
  notifyOutboxChanged();
}

export function clearOutbox(storage: OutboxStorage, userName: string): void {
  if (!userName) return;
  storage.removeItem(outboxKey(userName));
  notifyOutboxChanged();
}

/** Drop a pending snapshot only when nothing newer was queued during the request. */
export function clearOutboxIfNotNewer(
  storage: OutboxStorage,
  userName: string,
  startedAt: string,
): void {
  const current = readOutbox(storage, userName);
  if (!current || current.updatedAt <= startedAt) {
    if (current) clearOutbox(storage, userName);
  }
}

export function readCachedUserData(storage: OutboxStorage, userName: string): UserData | null {
  if (!userName) return null;
  const raw = storage.getItem(`gym_user_data_${userName}`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!isUserData(parsed) || parsed.name !== userName) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Pending outbox wins over the plain local cache. Another user's keys are ignored. */
export function readDeviceSnapshot(storage: OutboxStorage, userName: string): UserData | null {
  const pending = readOutbox(storage, userName);
  if (pending) return pending.data;
  return readCachedUserData(storage, userName);
}
````

### `packages/shared/src/utils/optimisticSave.ts`
````
import type {UserData} from '../types/index.ts';

export async function optimisticSaveUser(
  previous: UserData,
  updated: UserData,
  setUserData: (value: UserData) => void,
  saveUser: (
    data: UserData,
    token: string,
  ) => Promise<{ok: boolean; pending?: boolean} | void> | void,
  token: string,
  onError?: (message: string) => void,
  errorMessage = 'Не удалось сохранить',
): Promise<boolean> {
  setUserData(updated);
  try {
    const result = await Promise.resolve(saveUser(updated, token));
    if (result && result.pending) {
      return true;
    }
    if (result && result.ok === false) {
      throw new Error('Failed to save');
    }
    return true;
  } catch {
    setUserData(previous);
    onError?.(errorMessage);
    return false;
  }
}
````

### `packages/shared/src/utils/pair-engine.ts`
````
/**
 * Движок автопар (Фаза 2 плана training-minimal-plan).
 *
 * Чистые функции: verdictPair, suggestPartners, autoPairDay.
 * Использует CATALOG_EXERCISES (primaryMuscle) + простые эвристики.
 */

import {CATALOG_EXERCISES} from '../data/exercises.ts';
import type {Block} from '../types/index.ts';

export interface PairVerdict {
  ok: boolean;
  reason?: string;
  warn?: string;
}

/** Тяжёлая осевая нагрузка на поясницу (становая, тяга в наклоне). */
export function isSpinalLoad(key: string): boolean {
  return key === 'deadlift' || key === 'row';
}

/** Тяжёлый хват (становая, подтягивания, тяга). */
export function gripHeavy(key: string): boolean {
  return key === 'deadlift' || key === 'pullUp' || key === 'row';
}

/** Вердикт пары: можно ли связать два упражнения. */
export function verdictPair(a: string, b: string): PairVerdict {
  const A = CATALOG_EXERCISES[a];
  const B = CATALOG_EXERCISES[b];
  if (!A || !B) return {ok: false, reason: 'нет в каталоге'};
  if (a === b) return {ok: false, reason: 'одно и то же упражнение'};
  if (A.primaryMuscle === B.primaryMuscle)
    return {ok: false, reason: `Обе на ${A.primaryMuscle} — не отдыхают друг друга`};
  if (isSpinalLoad(a) && isSpinalLoad(b))
    return {ok: false, reason: 'Обе грузят поясницу — замени тягу на вариант с упором'};
  if (gripHeavy(a) && gripHeavy(b))
    return {ok: true, warn: 'Хват устанет в обоих — следи за кистями'};
  return {ok: true};
}

/** Приоритет верх/низ: разная группа + верх/низ. */
function isLower(key: string): boolean {
  const cfg = CATALOG_EXERCISES[key];
  return cfg?.primaryMuscle === 'legs';
}

/** Автоподбор партнёров для упражнения a из списка dayKeys (до 3). */
export function suggestPartners(a: string, dayKeys: string[]): string[] {
  const aCfg = CATALOG_EXERCISES[a];
  if (!aCfg) return [];
  const candidates = dayKeys.filter(k => k !== a && CATALOG_EXERCISES[k]);
  const scored = candidates.map(b => {
    const v = verdictPair(a, b);
    if (!v.ok) return null;
    const bCfg = CATALOG_EXERCISES[b]!;
    let score = 0;
    // разная группа мышц
    if (bCfg.primaryMuscle !== aCfg.primaryMuscle) score += 2;
    // верх/низ предпочтительнее
    if (isLower(a) !== isLower(b)) score += 3;
    // предупреждение снижает приоритет
    if (v.warn) score -= 1;
    return {key: b, score};
  }).filter(Boolean) as {key: string; score: number}[];
  scored.sort((x, y) => y.score - x.score);
  return scored.slice(0, 3).map(s => s.key);
}

/** Автосборка дня: тяжёлый низ первым, затем верх, затем добивка → пары. */
export function autoPairDay(keys: string[]): Block[] {
  const valid = keys.filter(k => CATALOG_EXERCISES[k]);
  if (valid.length === 0) return [];

  // разделяем на нижнюю и верхнюю группу
  const lowers = valid.filter(isLower);
  const uppers = valid.filter(k => !isLower(k));

  const pairs: [string, string][] = [];
  const used = new Set<string>();

  // жадно: низ + верх
  const lowersLeft = [...lowers];
  const uppersLeft = [...uppers];
  let attempts = 0;
  const maxAttempts = lowersLeft.length * uppersLeft.length + 1;
  while (lowersLeft.length > 0 && uppersLeft.length > 0 && attempts < maxAttempts) {
    attempts += 1;
    const a = lowersLeft[0];
    const b = uppersLeft[0];
    const v = verdictPair(a, b);
    if (v.ok) {
      pairs.push([a, b]);
      used.add(a);
      used.add(b);
      lowersLeft.shift();
      uppersLeft.shift();
    } else {
      // попробуем другой верхний
      let found = false;
      for (let i = 1; i < uppersLeft.length; i++) {
        const cand = uppersLeft[i];
        if (verdictPair(a, cand).ok) {
          uppersLeft.splice(i, 1);
          pairs.push([a, cand]);
          used.add(a);
          used.add(cand);
          lowersLeft.shift();
          found = true;
          break;
        }
      }
      if (!found) {
        // нет партнёра для a — пропускаем (не break, чтобы не потерять остальные)
        lowersLeft.shift();
        used.add(a);
      }
    }
  }

  // оставшиеся → single
  const singles = valid.filter(k => !used.has(k));

  const blocks: Block[] = [];
  for (const [a, b] of pairs) {
    blocks.push({
      id: `pair:${a}+${b}`,
      type: 'pair',
      exerciseKeys: [a, b],
      setMode: 'linear',
    });
  }
  for (const key of singles) {
    blocks.push({
      id: `single:${key}`,
      type: 'single',
      exerciseKeys: [key],
      setMode: 'linear',
    });
  }

  return blocks;
}````

### `packages/shared/src/utils/passwordValidation.ts`
````
import type {
  PasswordCriteria,
  PasswordValidationResult,
  StrengthLabel,
  StrengthScore,
} from '../types/security.ts';

const SPECIAL_CHARS = /[!@#$%^&*(),.?":{}|<>~`_+\-=[\]\\|;/']/;

export function validatePassword(pw: string): PasswordValidationResult {
  if (!pw) {
    return {
      criteria: {
        minLength: false,
        hasUppercase: false,
        hasLowercase: false,
        hasDigit: false,
        hasSpecial: false,
      },
      score: 0,
      label: 'weak',
      isValid: false,
    };
  }

  const criteria: PasswordCriteria = {
    minLength: pw.length >= 8,
    hasUppercase: /[A-Z]/.test(pw),
    hasLowercase: /[a-z]/.test(pw),
    hasDigit: /\d/.test(pw),
    hasSpecial: SPECIAL_CHARS.test(pw),
  };

  const met = Object.values(criteria).filter(Boolean).length;
  const score = Math.min(met, 4) as StrengthScore;
  const labels: Record<number, StrengthLabel> = {
    0: 'weak',
    1: 'weak',
    2: 'fair',
    3: 'good',
    4: 'strong',
  };
  const withinBcryptLimit = pw.length <= 72;

  return {
    criteria,
    score,
    label: labels[score] ?? 'weak',
    isValid: criteria.minLength && withinBcryptLimit && score >= 3,
  };
}

export function passwordPolicyError(pw: string): string | null {
  const result = validatePassword(pw);
  if (result.isValid) return null;
  if (pw.length > 72) {
    return 'Пароль не длиннее 72 символов';
  }
  if (!result.criteria.minLength) {
    return 'Пароль минимум 8 символов';
  }
  return 'Пароль слабый. Добавь заглавную и строчную буквы, цифру или спецсимвол';
}
````

### `packages/shared/src/utils/plates.ts`
````
export const DEFAULT_BAR_WEIGHT = 20
/** Standard gym set — 20 kg is the heaviest plate most gyms stock; 25 kg is omitted by default. */
export const DEFAULT_PLATES = [20, 15, 10, 5, 2.5, 1.25] as const

export type PlateResult =
  | {
      ok: true
      barWeight: number
      totalWeight: number
      perSide: number
      plates: number[]
    }
  | {
      ok: false
      reason: 'below-bar' | 'not-decomposable'
      suggestion: number
    }

const EPS = 0.001

function roundLoad(value: number): number {
  return Number(value.toFixed(3))
}

function nextLoadableWeight(weight: number, barWeight: number, available: readonly number[]): number {
  const increment = Math.min(...available) * 2
  const steps = Math.max(0, Math.ceil((weight - barWeight - EPS) / increment))
  return roundLoad(barWeight + steps * increment)
}

export function decomposePlates(
  weight: number,
  barWeight = DEFAULT_BAR_WEIGHT,
  available: readonly number[] = DEFAULT_PLATES,
): PlateResult {
  if (!Number.isFinite(weight) || !Number.isFinite(barWeight) || weight < barWeight - EPS) {
    return { ok: false, reason: 'below-bar', suggestion: barWeight }
  }

  const load = roundLoad(weight - barWeight)
  if (Math.abs(load) < EPS) {
    return { ok: true, barWeight, totalWeight: weight, perSide: 0, plates: [] }
  }

  const perSide = roundLoad(load / 2)
  const plates: number[] = []
  let remaining = perSide

  for (const plate of [...available].sort((a, b) => b - a)) {
    while (remaining + EPS >= plate) {
      plates.push(plate)
      remaining = roundLoad(remaining - plate)
    }
  }

  if (remaining > EPS) {
    return {
      ok: false,
      reason: 'not-decomposable',
      suggestion: nextLoadableWeight(weight, barWeight, available),
    }
  }

  return { ok: true, barWeight, totalWeight: weight, perSide, plates }
}
````

### `packages/shared/src/utils/profile-exercises.ts`
````
import type {SavedExercise, UserData} from '../types/index.ts';
import {DEFAULT_PROFILE_ID, ensureTrainingProfiles} from './training-profiles.ts';

const MAX_EXERCISES = 200;

function cloneExercises(list: SavedExercise[]): SavedExercise[] {
  return list.map(entry => ({...entry}));
}

/** Merge legacy global exercises into per-profile storage on read. */
export function ensureExercisesByProfile(user: UserData): Record<string, SavedExercise[]> {
  const ensured = ensureTrainingProfiles(user);
  const map: Record<string, SavedExercise[]> = {...(user.exercisesByProfileId ?? {})};

  for (const profile of ensured.profiles) {
    if (!map[profile.id]) map[profile.id] = [];
  }

  const legacy = user.exercises ?? [];
  if (legacy.length === 0) return map;

  const targetId = ensured.activeProfileId ?? ensured.profiles[0]?.id ?? DEFAULT_PROFILE_ID;
  const existing = map[targetId] ?? [];
  if (existing.length === 0) {
    map[targetId] = cloneExercises(legacy);
  }

  return map;
}

export function getProfileExercises(user: UserData, profileId: string): SavedExercise[] {
  const map = ensureExercisesByProfile(user);
  return map[profileId] ?? [];
}

export function upsertProfileExercise(
  user: UserData,
  profileId: string,
  saved: SavedExercise,
): UserData {
  const map = ensureExercisesByProfile(user);
  const list = [
    ...(map[profileId] ?? []).filter(e => e.exerciseKey !== saved.exerciseKey),
    saved,
  ].slice(0, MAX_EXERCISES);
  return {
    ...user,
    exercisesByProfileId: {...map, [profileId]: list},
  };
}

export function removeProfileExercises(user: UserData, profileId: string): UserData {
  if (!user.exercisesByProfileId?.[profileId]) return user;
  const next = {...user.exercisesByProfileId};
  delete next[profileId];
  return {
    ...user,
    exercisesByProfileId: Object.keys(next).length > 0 ? next : undefined,
  };
}
````

### `packages/shared/src/utils/pyramid.ts`
````
import type {ExerciseConfig, PyramidType} from '../types/index.ts';

/** Weight change per ±1 rep (~3% load equivalence). */
export const REP_WEIGHT_FACTOR = 0.03;

export interface PyramidConfig {
  targetWeight: number;
  targetSets: number;
  targetReps: number;
  type: PyramidType;
  rpeBase: number;
}

export interface PyramidWorkingSet {
  set: number;
  weight: number;
  reps: number;
}

export interface PyramidPlan {
  workingSets: PyramidWorkingSet[];
  topWorkingWeight: number;
  totalVolume: number;
  restBetween: string;
  notes: string;
}

/**
 * Scales working weight by rep delta using ~3% per rep (Epley-style load equivalence).
 * Positive repDiff → lighter weight for more reps. Plate rounding happens in
 * `roundPyramidWeight` so half-kilogram targets (87.5) are not lost to Math.round.
 */
export function adjustWeightForReps(baseWeight: number, baseReps: number, newReps: number): number {
  const repDiff = newReps - baseReps;
  if (repDiff === 0) return baseWeight;
  return baseWeight * (1 - repDiff * REP_WEIGHT_FACTOR);
}

/**
 * Nearest plate step — keeps ±3% symmetry (150 → 155/145, 87.5 → 90/85).
 * Ceil/floor bias on program loads would distort relative pyramid steps.
 */
export function roundPyramidWeight(
  weight: number,
  cfg: Pick<ExerciseConfig, 'step' | 'type'>,
  _targetWeight?: number,
): number {
  void _targetWeight;
  if (!Number.isFinite(weight)) return 0;
  if (!(cfg.step > 0)) return weight;
  return Math.round(weight / cfg.step) * cfg.step;
}

/**
 * When absolute load is 0 (e.g. dips at +0 extra), still emit a ±step pyramid
 * so the UI column is never blank — weights are extras around zero.
 */
function buildStepCenteredPyramid(
  repScheme: number[],
  step: number,
  type: PyramidType,
): PyramidWorkingSet[] {
  if (repScheme.length === 0) return [];
  if (repScheme.length === 1) {
    return [{set: 1, weight: 0, reps: repScheme[0]!}];
  }

  const last = repScheme.length - 1;
  const naiveWeights = repScheme.map((_, i) => {
    if (type === 'descending') {
      if (i === 0) return step;
      if (i === last) return -step;
      return 0;
    }
    if (i === 0) return -step;
    if (i === last) return step;
    return 0;
  });

  const numWeightSteps = distinctWeightTiers(naiveWeights).length - 1;
  const extraCollapses = repScheme.length - numWeightSteps - 1;
  if (extraCollapses > 0) {
    return type === 'descending'
      ? buildDescendingWithMonolithicMiddle(repScheme, naiveWeights, extraCollapses)
      : buildAscendingWithMonolithicMiddle(repScheme, naiveWeights, extraCollapses);
  }
  return repScheme.map((reps, i) => ({
    set: i + 1,
    weight: naiveWeights[i]!,
    reps,
  }));
}

function buildRepScheme(targetReps: number, targetSets: number, type: PyramidType): number[] {
  const offset = Math.floor((targetSets - 1) / 2);
  const reps: number[] = [];

  for (let i = 0; i < targetSets; i++) {
    const r = targetReps - offset + i;
    reps.push(Math.max(1, r));
  }

  if (type === 'descending') {
    return reps;
  }
  return [...reps].reverse();
}

/** Ordered unique plate weights (consecutive duplicates collapsed). */
function distinctWeightTiers(weights: number[]): number[] {
  const tiers: number[] = [];
  for (const weight of weights) {
    if (tiers.length === 0 || weight !== tiers[tiers.length - 1]) {
      tiers.push(weight);
    }
  }
  return tiers;
}

/**
 * When extra sets exceed distinct weight tiers, duplicate the first middle rep
 * and compress the tail so the last set only gains +1 rep vs the held middle.
 */
function collapseMiddleReps(idealMiddleReps: number[], extraCollapses: number): number[] {
  if (extraCollapses <= 0) return idealMiddleReps;

  const result: number[] = [];
  for (let i = 0; i < idealMiddleReps.length; i++) {
    if (i <= extraCollapses) {
      result.push(idealMiddleReps[0]!);
    } else {
      result.push(idealMiddleReps[i - extraCollapses]!);
    }
  }
  return result;
}

/**
 * ±1 relative step from target (~3%): e.g. 150 → 155 top / 145 bottom.
 * Keeps the pyramid proportional across light and heavy lifts instead of
 * walking an extra plate step on the last set (150→140 would be ~−7%).
 */
function relativeStepBounds(
  targetWeight: number,
  targetReps: number,
  exerciseCfg: Pick<ExerciseConfig, 'step' | 'type'>,
): {up: number; down: number; target: number} {
  const target = roundPyramidWeight(targetWeight, exerciseCfg, targetWeight);
  const up = roundPyramidWeight(
    adjustWeightForReps(targetWeight, targetReps, Math.max(1, targetReps - 1)),
    exerciseCfg,
    targetWeight,
  );
  const down = roundPyramidWeight(
    adjustWeightForReps(targetWeight, targetReps, targetReps + 1),
    exerciseCfg,
    targetWeight,
  );
  return {
    target,
    up: Math.max(up, target),
    down: Math.min(down, target),
  };
}

function clampToRelativeBand(weight: number, up: number, down: number): number {
  return Math.min(up, Math.max(down, weight));
}

/**
 * Descending: top → hold first drop (target band) across middle → finish one
 * relative step down. Example @150: 155×3 → 150×4 → 150×4 → 145×5.
 */
function buildDescendingWithMonolithicMiddle(
  repScheme: number[],
  naiveWeights: number[],
  extraCollapses: number,
): PyramidWorkingSet[] {
  const tiers = distinctWeightTiers(naiveWeights);
  const middleWeight = tiers[1] ?? tiers[0]!;
  const bottomWeight = tiers[Math.min(2, tiers.length - 1)] ?? middleWeight;
  const afterTop = collapseMiddleReps(repScheme.slice(1), extraCollapses);
  const lastReps = afterTop[afterTop.length - 1]!;
  const middleReps = afterTop.slice(0, -1);

  return [
    {set: 1, weight: naiveWeights[0]!, reps: repScheme[0]!},
    ...middleReps.map((reps, i) => ({
      set: i + 2,
      weight: middleWeight,
      reps,
    })),
    {
      set: repScheme.length,
      weight: bottomWeight,
      reps: lastReps,
    },
  ];
}

/**
 * Ascending mirror: start one step down, hold middle, finish on top.
 */
function buildAscendingWithMonolithicMiddle(
  repScheme: number[],
  naiveWeights: number[],
  extraCollapses: number,
): PyramidWorkingSet[] {
  const tiers = distinctWeightTiers(naiveWeights);
  const middleWeight = tiers[Math.max(0, tiers.length - 2)] ?? tiers[0]!;
  const bottomWeight = tiers[0]!;
  const beforeTop = collapseMiddleReps(repScheme.slice(0, -1), extraCollapses);
  const firstReps = beforeTop[0]!;
  const middleReps = beforeTop.slice(1);

  return [
    {set: 1, weight: bottomWeight, reps: firstReps},
    ...middleReps.map((reps, i) => ({
      set: i + 2,
      weight: middleWeight,
      reps,
    })),
    {
      set: repScheme.length,
      weight: naiveWeights[naiveWeights.length - 1]!,
      reps: repScheme[repScheme.length - 1]!,
    },
  ];
}

/**
 * Builds a centered rep pyramid with per-set weights from ~3% load equivalence.
 *
 * Weights stay inside a ±1 relative step band around the program target so a
 * 150 kg deadlift becomes 155 / 150 / 150 / 145 — not 155 / 150 / 145 / 140.
 * Extra sets duplicate the middle (target) tier rather than adding deeper drops.
 */
export function buildPyramid(
  cfg: PyramidConfig,
  exerciseCfg: Pick<ExerciseConfig, 'step' | 'type'>,
): PyramidPlan {
  const {targetSets, targetReps, type, rpeBase} = cfg;
  const targetWeight = Number.isFinite(cfg.targetWeight) ? cfg.targetWeight : 0;
  const step = exerciseCfg.step > 0 ? exerciseCfg.step : 0;
  const repScheme = buildRepScheme(targetReps, targetSets, type);

  // Bodyweight +0 (or missing load): keep ±step column instead of a blank 0/0/0/0 list.
  const workingSets =
    !(targetWeight > 0) && step > 0
      ? buildStepCenteredPyramid(repScheme, step, type)
      : (() => {
          const bounds = relativeStepBounds(targetWeight, targetReps, exerciseCfg);
          const naiveWeights = repScheme.map(reps => {
            const adjusted = roundPyramidWeight(
              adjustWeightForReps(targetWeight, targetReps, reps),
              exerciseCfg,
              targetWeight,
            );
            return clampToRelativeBand(adjusted, bounds.up, bounds.down);
          });
          const numWeightSteps = distinctWeightTiers(naiveWeights).length - 1;
          const extraCollapses = targetSets - numWeightSteps - 1;
          if (extraCollapses > 0) {
            return type === 'descending'
              ? buildDescendingWithMonolithicMiddle(repScheme, naiveWeights, extraCollapses)
              : buildAscendingWithMonolithicMiddle(repScheme, naiveWeights, extraCollapses);
          }
          return repScheme.map((reps, i) => ({
            set: i + 1,
            weight: naiveWeights[i]!,
            reps,
          }));
        })();

  const finiteWeights = workingSets.map(s => (Number.isFinite(s.weight) ? s.weight : 0));
  const topWorkingWeight = finiteWeights.length > 0 ? Math.max(...finiteWeights) : 0;
  const totalVolume = workingSets.reduce((sum, s, i) => sum + (finiteWeights[i] ?? 0) * s.reps, 0);

  const typeLabel = type === 'descending' ? 'нисходящая' : 'восходящая';

  return {
    workingSets: workingSets.map((s, i) => ({...s, weight: finiteWeights[i] ?? 0})),
    topWorkingWeight,
    totalVolume,
    restBetween: '3–5 мин',
    notes: `Все рабочие подходы @ RPE ${rpeBase}. Пирамида ${typeLabel}: ~±${Math.round(REP_WEIGHT_FACTOR * 100)}% от целевого веса, техника важнее нагрузки.`,
  };
}

export function buildLinearWorkingSets(
  weight: number,
  sets: number,
  reps: number,
): PyramidWorkingSet[] {
  return Array.from({length: sets}, (_, i) => ({
    set: i + 1,
    weight,
    reps,
  }));
}
````

### `packages/shared/src/utils/reserve.ts`
````
/**
 * Сравнение циклов с запасом (Фаза 10 плана training-minimal).
 *
 * RIR = 10 − RPE (RPE 6–10 → RIR 0–4). Новое поле в JournalSet не вводим.
 * adjustedE1rm = w × (1 + (reps + rir) / 30), Epley валиден до 12 эффективных
 * повторов — дальше не считаем (null). Не врём.
 */

import type {JournalSet} from '../types/index.ts';

/** RPE 6–10 → запас 0–4. Вне диапазона — null. */
export function rirFromRpe(rpe?: number): number | null {
  if (rpe == null || !Number.isFinite(rpe)) return null;
  if (rpe < 6 || rpe > 10) return null;
  return Math.round(10 - rpe);
}

/**
 * e1RM с поправкой на запас: эффективные повторы = reps + rir.
 * Epley валиден до ~12 эффективных повторов — дальше не считаем.
 */
export function adjustedE1rm(weight: number, reps: number, rir: number | null): number | null {
  if (!(weight > 0) || !(reps > 0)) return null;
  if (rir == null) return null;
  if (rir < 0 || rir > 4) return null;
  const effective = reps + rir;
  if (effective > 12) return null;
  return Math.round(weight * (1 + effective / 30) * 10) / 10;
}

export interface ReservePoint {
  raw: number;
  adjusted: number | null;
  rir: number | null;
}

/** Пик сессии: сырой всегда, скорректированный — только если у сета есть RPE. */
export function sessionPeakWithReserve(sets: JournalSet[]): ReservePoint | null {
  if (!sets || sets.length === 0) return null;
  let bestRaw = 0;
  let bestAdjusted: number | null = null;
  let bestRir: number | null = null;
  for (const set of sets) {
    const raw = set.weight * (1 + set.reps / 30);
    if (raw > bestRaw) bestRaw = raw;
    const rir = rirFromRpe(set.rpe);
    const adj = adjustedE1rm(set.weight, set.reps, rir);
    if (adj != null && (bestAdjusted == null || adj > bestAdjusted)) {
      bestAdjusted = adj;
      bestRir = rir;
    }
  }
  return {
    raw: Math.round(bestRaw * 10) / 10,
    adjusted: bestAdjusted,
    rir: bestRir,
  };
}````

### `packages/shared/src/utils/split-constructor.ts`
````
import {CATALOG_EXERCISES, TRAINING_DAYS} from '../data/exercises.ts';
import {resolveDayScheme} from '../data/split-schemes.ts';
import {
  DEFAULT_LEG_EXERCISES,
  EXERCISES_BY_MUSCLE,
  SPLIT_DAY_LIMITS,
  normalizeLegExercises,
} from '../data/split-exercises.ts';
import {emptyBaseline} from '../data/split-muscles.ts';
import {MUSCLE_CONTRIB} from '../data/muscles.ts';
import type {
  CustomSplit,
  SavedExercise,
  SplitDayConfig,
  SplitDayNumber,
  SplitMuscleId,
  WeekScheme,
} from '../types/index.ts';
import {calcWorkingWeight} from './calc.ts';
import {buildLinearWorkingSets} from './pyramid.ts';
import type {TrainingExerciseRow} from './training.ts';

const TRICEPS_CONTRIB_KEYS = ['bench', 'dbPress', 'ohp'] as const;

export function distributeSets(total: number, days: number, minPerDay = 2): number[] {
  if (days <= 0) return [];
  if (days === 1) return [Math.max(1, Math.round(total))];

  const roundedTotal = Math.max(0, Math.round(total));
  const minTotal = days * minPerDay;

  if (roundedTotal < minTotal) {
    const result = Array<number>(days).fill(minPerDay);
    let excess = result.reduce((sum, value) => sum + value, 0) - roundedTotal;
    for (let i = result.length - 1; excess > 0 && i >= 0; i -= 1) {
      const current = result[i] ?? minPerDay;
      const reduceBy = Math.min(excess, current - 1);
      result[i] = current - reduceBy;
      excess -= reduceBy;
    }
    return result;
  }

  const result = Array<number>(days).fill(minPerDay);
  let remainder = roundedTotal - minTotal;
  let index = 0;
  while (remainder > 0) {
    result[index] = (result[index] ?? minPerDay) + 1;
    remainder -= 1;
    index = (index + 1) % days;
  }
  return result;
}

export function getBaselineSetsPerMuscle(weekIndex: number): Record<SplitMuscleId, number> {
  const baseline = emptyBaseline();

  for (const day of TRAINING_DAYS) {
    for (const exerciseKey of day.exerciseKeys) {
      const config = CATALOG_EXERCISES[exerciseKey];
      if (!config) continue;
      const scheme = config.weekSchemes[weekIndex];
      if (!scheme) continue;
      baseline[config.primaryMuscle] += scheme.sets;
    }
  }

  for (const exerciseKey of TRICEPS_CONTRIB_KEYS) {
    const config = CATALOG_EXERCISES[exerciseKey];
    const contrib = MUSCLE_CONTRIB[exerciseKey]?.triceps;
    if (!config || !contrib) continue;

    const appearsInProgram = TRAINING_DAYS.some(day => day.exerciseKeys.includes(exerciseKey));
    if (!appearsInProgram) continue;

    const scheme = config.weekSchemes[weekIndex];
    if (!scheme) continue;
    baseline.triceps += scheme.sets * contrib;
  }

  for (const muscle of Object.keys(baseline) as SplitMuscleId[]) {
    baseline[muscle] = Math.round(baseline[muscle]);
  }

  return baseline;
}

function daysForMuscle(split: CustomSplit, muscle: SplitMuscleId): SplitDayConfig[] {
  return split.days
    .filter(day => day.muscles.includes(muscle))
    .sort((a, b) => a.dayNumber - b.dayNumber);
}

export interface BuildPreviewParams {
  split: CustomSplit;
  dayNumber: SplitDayNumber;
  weekIndex: number;
  savedExercises: SavedExercise[];
}

function excludedKeysForDay(split: CustomSplit, dayNumber: SplitDayNumber): Set<string> {
  return new Set(split.excludedExercisesByDay?.[dayNumber] ?? []);
}

export function exerciseKeysForDay(split: CustomSplit, dayNumber: SplitDayNumber): string[] {
  if (split.customExercisesByDay) {
    return (split.customExercisesByDay[dayNumber] ?? []).filter(key =>
      Boolean(CATALOG_EXERCISES[key]),
    );
  }

  const day = split.days.find(entry => entry.dayNumber === dayNumber);
  if (!day) return [];

  const excluded = excludedKeysForDay(split, dayNumber);
  const legKeys = new Set<string>(normalizeLegExercises(split.legExercises));
  const keys: string[] = [];

  for (const muscle of day.muscles) {
    if (keys.length >= SPLIT_DAY_LIMITS.MAX_EXERCISES_PER_DAY) break;

    const pool = muscle === 'legs' ? [...legKeys] : EXERCISES_BY_MUSCLE[muscle];

    for (const exerciseKey of pool) {
      if (keys.length >= SPLIT_DAY_LIMITS.MAX_EXERCISES_PER_DAY) break;
      if (!CATALOG_EXERCISES[exerciseKey]) continue;
      if (excluded.has(exerciseKey)) continue;
      if (keys.includes(exerciseKey)) continue;
      keys.push(exerciseKey);
    }
  }

  for (const [exerciseKey, overrideDay] of Object.entries(split.exerciseDayOverrides ?? {})) {
    if (overrideDay !== dayNumber || !CATALOG_EXERCISES[exerciseKey]) continue;
    if (excluded.has(exerciseKey)) continue;
    if (keys.includes(exerciseKey)) continue;
    const config = CATALOG_EXERCISES[exerciseKey];
    if (config.primaryMuscle === 'legs' && !legKeys.has(exerciseKey)) continue;
    if (keys.length >= SPLIT_DAY_LIMITS.MAX_EXERCISES_PER_DAY) {
      keys.pop();
    }
    keys.push(exerciseKey);
  }

  return keys.slice(0, SPLIT_DAY_LIMITS.MAX_EXERCISES_PER_DAY);
}

/** Exercise keys removed from a day but available for restore in the constructor UI. (Deprecated) */
export function excludedExerciseKeysForDay(
  split: CustomSplit,
  dayNumber: SplitDayNumber,
): string[] {
  return (split.excludedExercisesByDay?.[dayNumber] ?? []).filter(key => CATALOG_EXERCISES[key]);
}

/** Migrates a legacy muscle-based split to the explicit customExercisesByDay structure. */
export function migrateToCustomExercises(split: CustomSplit): CustomSplit {
  if (split.customExercisesByDay) return split;

  const migrated: Partial<Record<SplitDayNumber, string[]>> = {};
  for (const day of split.days) {
    migrated[day.dayNumber] = exerciseKeysForDay(split, day.dayNumber);
  }

  return {
    ...split,
    customExercisesByDay: migrated,
    legExercises: undefined,
    excludedExercisesByDay: undefined,
    exerciseDayOverrides: undefined,
  };
}

export function buildDayPreview(params: BuildPreviewParams): TrainingExerciseRow[] {
  const {split, dayNumber, weekIndex, savedExercises} = params;
  const day = split.days.find(entry => entry.dayNumber === dayNumber);
  if (!day) return [];

  const savedByKey = new Map(savedExercises.map(saved => [saved.exerciseKey, saved]));
  const allowedKeys = exerciseKeysForDay(split, dayNumber);
  const rows: TrainingExerciseRow[] = [];

  for (const exerciseKey of allowedKeys) {
    const config = CATALOG_EXERCISES[exerciseKey];
    if (!config) continue;

    const overrideDay = split.exerciseDayOverrides?.[exerciseKey];
    const muscle = config.primaryMuscle;
    const muscleDays = daysForMuscle(split, muscle);

    let targetDays = muscleDays;
    if (overrideDay) {
      const overrideConfig = split.days.find(entry => entry.dayNumber === overrideDay);
      targetDays = overrideConfig ? [overrideConfig] : [];
    }

    // Bypass legacy muscle group checks if the split uses explicit custom exercises
    if (!split.customExercisesByDay) {
      if (!targetDays.some(entry => entry.dayNumber === dayNumber)) continue;
      if (!day.muscles.includes(muscle) && !overrideDay) continue;
    }

    const schemeBase = resolveDayScheme({split, dayNumber, exerciseKey, weekIndex});
    if (!schemeBase) continue;

    const weeklySets = schemeBase.sets;
    const sets = weeklySets;
    if (sets <= 0) continue;

    const scheme: WeekScheme = {sets, reps: schemeBase.reps};
    const percentage = config.percentages[weekIndex];
    const saved = savedByKey.get(exerciseKey);

    let weight = 0;
    let extraWeight: number | undefined;

    if (split.weightMode === 'scheme_only') {
      weight = 0;
    } else if (split.weightMode === 'fixed') {
      const fixed = split.fixedWeights?.[exerciseKey]?.[weekIndex];
      weight = typeof fixed === 'number' && fixed > 0 ? fixed : 0;
    } else if (saved && typeof percentage === 'number') {
      const totalWeight = calcWorkingWeight(saved.oneRM, percentage, config);
      weight = totalWeight;
      if (config.usesBodyWeight && saved.bodyWeight != null) {
        extraWeight = totalWeight - saved.bodyWeight;
      }
    }

    const workingSets = buildLinearWorkingSets(weight, scheme.sets, scheme.reps);

    rows.push({
      key: exerciseKey,
      name: config.name,
      weight,
      scheme,
      totalReps: workingSets.reduce((sum, set) => sum + set.reps, 0),
      exerciseType: config.type,
      warmupStep: config.warmupStep,
      isPullup: config.isPullup,
      usesBodyWeight: config.usesBodyWeight,
      extraWeight,
      progressionMode: 'linear',
      workingSets,
      warmupTopWeight: weight,
    });
  }

  return rows.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
}

export function createDefaultSplit(name = 'Мой сплит'): CustomSplit {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    name,
    daysPerWeek: 3,
    varyIntensity: true,
    weightMode: 'progression',
    days: [
      {dayNumber: 1, muscles: ['chest', 'biceps']},
      {dayNumber: 2, muscles: ['legs', 'shoulders']},
      {dayNumber: 3, muscles: ['back', 'triceps']},
    ],
    legExercises: [...DEFAULT_LEG_EXERCISES],
    createdAt: now,
    updatedAt: now,
  };
}

export function mergeToTwoDays(days: SplitDayConfig[]): SplitDayConfig[] {
  const day1 = days.find(day => day.dayNumber === 1);
  const day2 = days.find(day => day.dayNumber === 2);
  const day3 = days.find(day => day.dayNumber === 3);

  const mergedMuscles = [
    ...(day1?.muscles ?? []),
    ...(day2?.muscles ?? []),
    ...(day3?.muscles ?? ['back', 'triceps']),
  ];

  const unique = [...new Set(mergedMuscles)] as SplitMuscleId[];

  return [
    {dayNumber: 1, muscles: day1?.muscles ?? ['chest', 'biceps'], label: day1?.label},
    {
      dayNumber: 2,
      muscles: unique.filter(muscle => !(day1?.muscles ?? []).includes(muscle)),
      label: day2?.label,
    },
  ];
}

export function allMusclesAssigned(split: CustomSplit): boolean {
  const assigned = new Set<SplitMuscleId>();
  for (const day of split.days) {
    if (day.muscles.length === 0) return false;
    for (const muscle of day.muscles) {
      if (assigned.has(muscle)) return false;
      assigned.add(muscle);
    }
  }
  return assigned.size === 6;
}

export function validateSplit(_split: CustomSplit): string | null {
  void _split;
  // All validation bans are disabled per user request
  return null;
}
````

### `packages/shared/src/utils/split-progress.ts`
````
import type {CustomSplit, SplitDayNumber} from '../types/index.ts';
import {splitDayNumbers} from './split-weight-readiness.ts';

export type {SplitDayNumber};

export type WeekProgressVisual = 'empty' | 'partial' | 'done';

function dayNumbersForSplit(split: CustomSplit): SplitDayNumber[] {
  return splitDayNumbers(split);
}

function uniqueSortedWeeks(weeks: number[]): number[] {
  return [...new Set(weeks.filter(week => Number.isInteger(week) && week >= 0 && week <= 7))].sort(
    (a, b) => a - b,
  );
}

function uniqueSortedDays(
  days: Array<{week: number; day: SplitDayNumber}>,
): Array<{week: number; day: SplitDayNumber}> {
  const seen = new Set<string>();
  const next: Array<{week: number; day: SplitDayNumber}> = [];
  for (const entry of days) {
    if (!Number.isInteger(entry.week) || entry.week < 0 || entry.week > 7) continue;
    if (entry.day !== 1 && entry.day !== 2 && entry.day !== 3 && entry.day !== 4) continue;
    const key = `${entry.week}:${entry.day}`;
    if (seen.has(key)) continue;
    seen.add(key);
    next.push({week: entry.week, day: entry.day});
  }
  return next.sort((a, b) => a.week - b.week || a.day - b.day);
}

/** How many progression days are marked done for a given week. */
export function countCompletedDaysInWeek(split: CustomSplit, weekIndex: number): number {
  const allowed = new Set(dayNumbersForSplit(split));
  return (split.completedDays ?? []).filter(
    entry => entry.week === weekIndex && allowed.has(entry.day),
  ).length;
}

export function isWeekFullyMarkedByDays(split: CustomSplit, weekIndex: number): boolean {
  return countCompletedDaysInWeek(split, weekIndex) >= dayNumbersForSplit(split).length;
}

/** Week is done if explicitly marked or every day of that week is marked. */
export function isWeekEffectivelyDone(split: CustomSplit, weekIndex: number): boolean {
  return (
    (split.completedWeeks ?? []).includes(weekIndex) || isWeekFullyMarkedByDays(split, weekIndex)
  );
}

export function getWeekProgressVisual(split: CustomSplit, weekIndex: number): WeekProgressVisual {
  if (isWeekEffectivelyDone(split, weekIndex)) return 'done';
  if (countCompletedDaysInWeek(split, weekIndex) > 0) return 'partial';
  return 'empty';
}

/**
 * Keep completedWeeks in sync with day marks for one week:
 * all days done → week done; incomplete days → week not done.
 */
export function syncWeekCompletionFromDays(split: CustomSplit, weekIndex: number): CustomSplit {
  const completedDays = uniqueSortedDays(split.completedDays ?? []);
  const weeks = new Set(split.completedWeeks ?? []);
  if (isWeekFullyMarkedByDays({...split, completedDays}, weekIndex)) {
    weeks.add(weekIndex);
  } else {
    weeks.delete(weekIndex);
  }
  const completedWeeks = uniqueSortedWeeks([...weeks]);
  return {
    ...split,
    completedWeeks: completedWeeks.length > 0 ? completedWeeks : undefined,
    completedDays: completedDays.length > 0 ? completedDays : undefined,
  };
}

/** Toggle one day; auto-mark / clear the week square when all days match. */
export function applyToggleCompletedDay(
  split: CustomSplit,
  weekIndex: number,
  day: SplitDayNumber,
): CustomSplit {
  if (!Number.isInteger(weekIndex) || weekIndex < 0 || weekIndex > 7) return split;
  if (!dayNumbersForSplit(split).includes(day)) return split;

  const existing = uniqueSortedDays(split.completedDays ?? []);
  const has = existing.some(entry => entry.week === weekIndex && entry.day === day);
  const completedDays = has
    ? existing.filter(entry => !(entry.week === weekIndex && entry.day === day))
    : [...existing, {week: weekIndex, day}];

  return syncWeekCompletionFromDays(
    {
      ...split,
      completedDays: completedDays.length > 0 ? completedDays : undefined,
      updatedAt: new Date().toISOString(),
    },
    weekIndex,
  );
}

/**
 * Toggle a whole week. Marking done also marks every day of that week;
 * clearing removes those day marks so squares and day chips stay aligned.
 */
export function applyToggleCompletedWeek(split: CustomSplit, weekIndex: number): CustomSplit {
  if (!Number.isInteger(weekIndex) || weekIndex < 0 || weekIndex > 7) return split;

  const markingDone = !isWeekEffectivelyDone(split, weekIndex);
  const dayNumbers = dayNumbersForSplit(split);
  const withoutWeekDays = uniqueSortedDays(split.completedDays ?? []).filter(
    entry => entry.week !== weekIndex,
  );
  const completedDays = markingDone
    ? [...withoutWeekDays, ...dayNumbers.map(day => ({week: weekIndex, day}))]
    : withoutWeekDays;

  const weeks = new Set(split.completedWeeks ?? []);
  if (markingDone) {
    weeks.add(weekIndex);
  } else {
    weeks.delete(weekIndex);
  }
  const completedWeeks = uniqueSortedWeeks([...weeks]);

  return {
    ...split,
    completedWeeks: completedWeeks.length > 0 ? completedWeeks : undefined,
    completedDays: completedDays.length > 0 ? completedDays : undefined,
    updatedAt: new Date().toISOString(),
  };
}
````

### `packages/shared/src/utils/split-selection.ts`
````
import type {CustomSplit} from '../types/index.ts';

/** Resolve which saved split to load from URL/active id; exported for unit tests. */
export function resolveSavedSplitSelection(
  savedSplits: CustomSplit[],
  preferredId: string | null | undefined,
  activeSplitId: string | null,
): CustomSplit | undefined {
  if (preferredId) {
    const matched = savedSplits.find(split => split.id === preferredId);
    if (matched) return matched;
    return undefined;
  }

  if (activeSplitId) {
    const matched = savedSplits.find(split => split.id === activeSplitId);
    if (matched) return matched;
  }

  return savedSplits[0];
}

/** Find a deep-link split by id across every profile, not only the active one. */
export function resolveDeepLinkSplit(
  allSplits: CustomSplit[],
  preferredId: string | null | undefined,
): CustomSplit | undefined {
  if (!preferredId) return undefined;
  return allSplits.find(split => split.id === preferredId);
}
````

### `packages/shared/src/utils/split-weight-readiness.ts`
````
import {CATALOG_EXERCISES} from '../data/exercises.ts';
import type {CustomSplit, SavedExercise, SplitDayNumber} from '../types/index.ts';
import {exerciseKeysForDay, migrateToCustomExercises} from './split-constructor.ts';

export function splitDayNumbers(split: CustomSplit): SplitDayNumber[] {
  const count = split.daysPerWeek === 4 ? 4 : split.daysPerWeek === 3 ? 3 : 2;
  return Array.from({length: count}, (_, i) => (i + 1) as SplitDayNumber);
}

export function splitExerciseKeys(split: CustomSplit): string[] {
  const migrated = migrateToCustomExercises(split);
  const keys = new Set<string>();
  for (const day of splitDayNumbers(migrated)) {
    for (const key of exerciseKeysForDay(migrated, day)) {
      keys.add(key);
    }
  }
  return [...keys];
}

export function areCalculationWeightsReady(keys: string[], exercises: SavedExercise[]): boolean {
  if (keys.length === 0) return false;
  const byKey = new Map(exercises.map(entry => [entry.exerciseKey, entry]));
  return keys.every(key => {
    const saved = byKey.get(key);
    if (!saved || !CATALOG_EXERCISES[key]) return false;
    return saved.testWeight > 0 && saved.testReps > 0 && saved.oneRM > 0;
  });
}

export function missingExerciseKeys(keys: string[], exercises: SavedExercise[]): string[] {
  const byKey = new Map(exercises.map(entry => [entry.exerciseKey, entry]));
  return keys.filter(key => {
    const saved = byKey.get(key);
    if (!saved) return true;
    return !(saved.testWeight > 0 && saved.testReps > 0 && saved.oneRM > 0);
  });
}

export function copyExercisesForSplitKeys(
  keys: string[],
  profileExercises: SavedExercise[],
): SavedExercise[] {
  const byKey = new Map(profileExercises.map(entry => [entry.exerciseKey, entry]));
  return keys
    .map(key => byKey.get(key))
    .filter((entry): entry is SavedExercise => Boolean(entry))
    .map(entry => ({...entry}));
}
````

### `packages/shared/src/utils/splitLimits.ts`
````
export const SPLIT_LIMITS = {
  MAX_SPLITS: 50,
  MAX_NAME_LENGTH: 40,
  MAX_DAY_LABEL_LENGTH: 20,
} as const

export function pruneSplits<T extends { updatedAt: string }>(splits: T[]): T[] {
  return [...splits]
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
    .slice(0, SPLIT_LIMITS.MAX_SPLITS)
}
````

### `packages/shared/src/utils/training-profiles.ts`
````
import type {CustomSplit, SplitCalculation, TrainingProfile, UserData} from '../types/index.ts';

export const DEFAULT_PROFILE_ID = 'profile-osnovnoy';
export const DEFAULT_PROFILE_NAME = 'Основной';

const MAX_PROFILE_NAME = 40;
const MAX_PROFILE_ID = 80;

export interface EnsuredProfiles {
  profiles: TrainingProfile[];
  activeProfileId: string | null;
  splits: CustomSplit[];
  splitCalculations: SplitCalculation[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cleanId(value: unknown): string {
  return typeof value === 'string' ? value.trim().slice(0, MAX_PROFILE_ID) : '';
}

function cleanName(value: unknown): string {
  return typeof value === 'string' ? value.trim().slice(0, MAX_PROFILE_NAME) : '';
}

export function normalizeProfile(input: unknown): TrainingProfile | null {
  if (!isRecord(input)) return null;
  const id = cleanId(input.id);
  const name = cleanName(input.name);
  const createdAt = typeof input.createdAt === 'string' ? input.createdAt.trim() : '';
  const updatedAt = typeof input.updatedAt === 'string' ? input.updatedAt.trim() : '';
  if (!id || !name || !createdAt || !updatedAt) return null;
  return {id, name, createdAt, updatedAt};
}

/**
 * Keep every split. Ones without profileId share a single «Основной» profile.
 * Splits that already have profileId stay on that profile.
 */
export function ensureTrainingProfiles(user: {
  profiles?: unknown;
  splits?: CustomSplit[] | null;
  splitCalculations?: SplitCalculation[] | null;
  activeProfileId?: string | null;
  activeSplitId?: string | null;
}): EnsuredProfiles {
  const profiles: TrainingProfile[] = [];
  const seen = new Set<string>();
  const rawProfiles = Array.isArray(user.profiles) ? user.profiles : [];
  for (const entry of rawProfiles) {
    const profile = normalizeProfile(entry);
    if (!profile || seen.has(profile.id)) continue;
    seen.add(profile.id);
    profiles.push(profile);
  }

  const splits = (user.splits ?? []).map(split => ({...split}));
  const splitCalculations = (user.splitCalculations ?? []).map(entry => ({
    ...entry,
    splitId: entry.splitId ?? entry.split?.id,
    split: {...entry.split},
  }));

  const orphans = [
    ...splits.filter(split => !cleanId(split.profileId)),
    ...splitCalculations.map(entry => entry.split).filter(split => !cleanId(split.profileId)),
  ];

  let defaultProfile = profiles.find(profile => profile.name === DEFAULT_PROFILE_NAME);
  if (orphans.length > 0) {
    if (!defaultProfile) {
      const stamp = orphans[0]?.createdAt || new Date(0).toISOString();
      let id = DEFAULT_PROFILE_ID;
      if (seen.has(id)) id = `${DEFAULT_PROFILE_ID}-${orphans[0]?.id ?? 'split'}`;
      defaultProfile = {
        id,
        name: DEFAULT_PROFILE_NAME,
        createdAt: stamp,
        updatedAt: stamp,
      };
      profiles.unshift(defaultProfile);
      seen.add(defaultProfile.id);
    }
    for (const split of splits) {
      if (!cleanId(split.profileId)) split.profileId = defaultProfile.id;
    }
    for (const entry of splitCalculations) {
      if (!cleanId(entry.split.profileId)) entry.split.profileId = defaultProfile.id;
    }
  } else {
    for (const split of splits) {
      const profileId = cleanId(split.profileId);
      if (profileId) split.profileId = profileId;
    }
    for (const entry of splitCalculations) {
      const profileId = cleanId(entry.split.profileId);
      if (profileId) entry.split.profileId = profileId;
    }
  }

  for (const split of [...splits, ...splitCalculations.map(entry => entry.split)]) {
    const profileId = cleanId(split.profileId);
    if (!profileId || seen.has(profileId)) continue;
    profiles.push({
      id: profileId,
      name: 'Профиль',
      createdAt: split.createdAt,
      updatedAt: split.updatedAt || split.createdAt,
    });
    seen.add(profileId);
  }

  let activeProfileId = cleanId(user.activeProfileId);
  if (!activeProfileId || !seen.has(activeProfileId)) {
    const activeSplit = splits.find(split => split.id === user.activeSplitId);
    const fromSplit = cleanId(activeSplit?.profileId);
    activeProfileId = fromSplit && seen.has(fromSplit) ? fromSplit : (profiles[0]?.id ?? '');
  }

  return {
    profiles,
    activeProfileId: activeProfileId || null,
    splits,
    splitCalculations,
  };
}

/** Replace one split and keep every other profile's splits. */
export function upsertSplit(allSplits: readonly CustomSplit[], draft: CustomSplit): CustomSplit[] {
  return [...allSplits.filter(split => split.id !== draft.id), draft];
}

export function profileNameOrFallback(name: string, profileId: string): string {
  const trimmed = name.trim().slice(0, MAX_PROFILE_NAME);
  if (trimmed) return trimmed;
  return profileId === DEFAULT_PROFILE_ID ? DEFAULT_PROFILE_NAME : 'Профиль';
}

export function withEnsuredProfiles(user: UserData): UserData {
  const ensured = ensureTrainingProfiles(user);
  if (ensured.profiles.length === 0) return user;
  return {
    ...user,
    profiles: ensured.profiles,
    activeProfileId: ensured.activeProfileId,
    splits: ensured.splits,
    ...(user.splitCalculations ? {splitCalculations: ensured.splitCalculations} : {}),
  };
}
````

### `packages/shared/src/utils/training.ts`
````
import {EXERCISES, TRAINING_DAYS} from '../data/exercises.ts';
import type {
  ProgressionMode,
  ProgramSettings,
  PyramidType,
  SavedExercise,
  TrainingPreferences,
  WeekScheme,
  WorkingSetPrescription,
} from '../types/index.ts';
import {calcWorkingWeight} from './calc.ts';
import {
  applyProgressionPresetToPercent,
  applyProgressionPresetToScheme,
} from '../program/progressionPresets.ts';
import {resolveProgramSettings} from '../program/resolveProgramSettings.ts';
import {buildLinearWorkingSets, buildPyramid} from './pyramid.ts';

export const DEFAULT_TRAINING_PREFERENCES: TrainingPreferences = {
  progressionMode: 'linear',
  pyramidType: 'descending',
  rpeBase: 8,
};

export interface TrainingExerciseRow {
  key: string;
  name: string;
  weight: number;
  scheme: WeekScheme;
  totalReps: number;
  exerciseType: 'A' | 'B' | 'C' | 'D';
  warmupStep: number;
  isPullup?: boolean;
  usesBodyWeight?: boolean;
  extraWeight?: number;
  progressionMode: ProgressionMode;
  pyramidType?: PyramidType;
  /** Рабочий % от 1ПМ для этой недели (для тона интенсивности и гейта cluster). */
  intensityPct?: number;
  workingSets: WorkingSetPrescription[];
  warmupTopWeight: number;
  /** v3: «12ПМ», «Тест» или подсказка при missing_test */
  loadHint?: string;
  prescriptionStatus?: string;
}

export function getTrainingExercises(
  dayIdx: number,
  weekIdx: number,
  savedExercises: SavedExercise[],
  preferences: TrainingPreferences = DEFAULT_TRAINING_PREFERENCES,
  programSettings?: ProgramSettings,
): TrainingExerciseRow[] {
  const settings = programSettings ?? resolveProgramSettings(null, '2.0');
  const days = TRAINING_DAYS.slice(0, settings.daysPerWeek);
  const day = days[dayIdx];
  if (!day) return [];

  const savedByKey = new Map(savedExercises.map(saved => [saved.exerciseKey, saved]));

  return day.exerciseKeys.flatMap(key => {
    const config = EXERCISES[key];
    const saved = savedByKey.get(key);
    if (!config || !saved) return [];

    const basePercent = config.percentages[weekIdx];
    const baseScheme = config.weekSchemes[weekIdx];
    if (typeof basePercent !== 'number' || !baseScheme) return [];

    const percentage = applyProgressionPresetToPercent(basePercent, settings.progressionPreset);
    const scheme = applyProgressionPresetToScheme(
      baseScheme.sets,
      baseScheme.reps,
      settings.progressionPreset,
    );

    const totalWeight = calcWorkingWeight(saved.oneRM, percentage, config);
    const isPullup = !!config.isPullup;
    const usesBodyWeight = !!config.usesBodyWeight;
    const extraWeight =
      usesBodyWeight && saved.bodyWeight != null ? totalWeight - saved.bodyWeight : undefined;

    const {progressionMode, rpeBase} = preferences;
    const pyramidType: PyramidType = 'descending';

    const pyramidPlan =
      progressionMode === 'pyramid'
        ? buildPyramid(
            {
              targetWeight: totalWeight,
              targetSets: scheme.sets,
              targetReps: scheme.reps,
              type: pyramidType,
              rpeBase,
            },
            config,
          )
        : null;

    const workingSets = pyramidPlan
      ? pyramidPlan.workingSets
      : buildLinearWorkingSets(totalWeight, scheme.sets, scheme.reps);

    const totalReps = workingSets.reduce((sum, set) => sum + set.reps, 0);
    const displayWeight =
      progressionMode === 'pyramid' ? pyramidPlan!.topWorkingWeight : totalWeight;

    return [
      {
        key,
        name: config.name,
        weight: displayWeight,
        scheme,
        totalReps,
        exerciseType: config.type,
        warmupStep: config.warmupStep,
        isPullup,
        usesBodyWeight,
        extraWeight,
        progressionMode,
        pyramidType: progressionMode === 'pyramid' ? pyramidType : undefined,
        intensityPct: percentage,
        workingSets,
        warmupTopWeight: pyramidPlan?.topWorkingWeight ?? totalWeight,
      },
    ];
  });
}
````

### `packages/shared/src/utils/volume-breakdown.ts`
````
import { EXERCISES } from '../data/exercises.ts'
import { CAT_ORDER, MUSCLE_CONTRIB, MUSCLE_META } from '../data/muscles.ts'
import type { ExerciseConfig } from '../types/index.ts'

export type VolumeCategory = (typeof CAT_ORDER)[number]

export type MuscleBreakdown = {
  id: string
  label: string
  catKey: VolumeCategory
  value: number
  percent: number
  /** 1-based rank for display. */
  rank: number
}

export type VolumeSource = {
  exerciseId: string
  label: string
  sets: number
}

export type VolumeBreakdown = {
  totalSets: number
  categories: Record<VolumeCategory, { total: number; percent: number }>
  muscles: MuscleBreakdown[]
  sources: Record<string, VolumeSource[]>
}

type ExerciseMap = Record<string, ExerciseConfig>
type ContributionMap = Record<string, Record<string, number>>

type SourceDraft = {
  exerciseId: string
  label: string
  rawSets: number
}

function roundTo(value: number, digits = 1): number {
  const factor = 10 ** digits
  return Math.round((value + Number.EPSILON) * factor) / factor
}

function emptyCategories(): Record<VolumeCategory, { total: number; percent: number }> {
  return {
    push: { total: 0, percent: 0 },
    pull: { total: 0, percent: 0 },
    legs: { total: 0, percent: 0 },
  }
}

function isVolumeCategory(value: string): value is VolumeCategory {
  return (CAT_ORDER as readonly string[]).includes(value)
}

function compensatePercents(
  categories: Record<VolumeCategory, { total: number; percent: number }>,
  totalSets: number,
) {
  if (totalSets <= 0) return

  let used = 0
  CAT_ORDER.forEach((catKey, index) => {
    const isLast = index === CAT_ORDER.length - 1
    const percent = isLast
      ? roundTo(100 - used)
      : roundTo((categories[catKey].total / totalSets) * 100)

    categories[catKey].percent = percent
    used = roundTo(used + percent)
  })
}

function roundedSources(drafts: SourceDraft[], targetTotal: number): VolumeSource[] {
  const sorted = [...drafts].sort((a, b) => b.rawSets - a.rawSets)
  let used = 0

  return sorted
    .map((source, index) => {
      const isLast = index === sorted.length - 1
      const sets = isLast
        ? roundTo(Math.max(0, targetTotal - used))
        : roundTo(source.rawSets)
      used = roundTo(used + sets)
      return {
        exerciseId: source.exerciseId,
        label: source.label,
        sets,
      }
    })
    .filter(source => source.sets > 0)
}

export function computeMuscleVolumeBreakdown(
  exercises: ExerciseMap = EXERCISES,
  contributions: ContributionMap = MUSCLE_CONTRIB,
): VolumeBreakdown {
  const sourceDrafts: Record<string, SourceDraft[]> = {}

  for (const [exerciseId, config] of Object.entries(exercises)) {
    const contribution = contributions[exerciseId]
    if (!contribution) continue

    const avgSets = config.weekSchemes.reduce((sum, week) => sum + week.sets, 0) / config.weekSchemes.length

    for (const [muscleId, share] of Object.entries(contribution)) {
      if (!MUSCLE_META[muscleId] || share <= 0) continue
      sourceDrafts[muscleId] ??= []
      sourceDrafts[muscleId].push({
        exerciseId,
        label: config.name,
        rawSets: avgSets * share,
      })
    }
  }

  const categories = emptyCategories()
  const sources: Record<string, VolumeSource[]> = {}

  const muscles = Object.entries(MUSCLE_META)
    .flatMap(([muscleId, meta]) => {
      if (!isVolumeCategory(meta.catKey)) return []

      const drafts = sourceDrafts[muscleId] ?? []
      const value = roundTo(drafts.reduce((sum, source) => sum + source.rawSets, 0))
      if (value <= 0) return []

      sources[muscleId] = roundedSources(drafts, value)
      categories[meta.catKey].total = roundTo(categories[meta.catKey].total + value)

      return [{
        id: muscleId,
        label: meta.label,
        catKey: meta.catKey,
        value,
        percent: 0,
        rank: 0,
      }]
    })
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label, 'ru'))

  const totalSets = roundTo(muscles.reduce((sum, muscle) => sum + muscle.value, 0))
  compensatePercents(categories, totalSets)

  return {
    totalSets,
    categories,
    muscles: muscles.map((muscle, index) => ({
      ...muscle,
      percent: totalSets > 0 ? roundTo((muscle.value / totalSets) * 100) : 0,
      rank: index + 1,
    })),
    sources,
  }
}
````
