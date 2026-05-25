# Darack Design System

## 구조 개요

```
darack-design-system/
├── packages/
│   ├── tokens/          @darack/tokens  — 디자인 토큰 (타입, 테마 값, CSS 유틸)
│   └── ui-core/         @darack/ui-core — 컴포넌트 라이브러리
│       ├── scripts/
│       │   ├── add.mjs  — shadcn 설치 + 커스텀 스캐폴드 자동 생성
│       │   ├── list.mjs — 컴포넌트 현황 확인
│       │   └── sync.mjs — 배럴 재생성
│       └── src/
│           ├── components/ui/  — shadcn 원본 (수정 금지)
│           ├── custom/         — 커스텀 래퍼 컴포넌트
│           ├── providers/      — ThemeProvider
│           ├── hooks/          — useTheme
│           └── index.css       — Tailwind v4 + data-theme CSS 변수
├── docs/
└── package.json         — npm workspaces 루트
```

---

## 패키지

### `@darack/tokens`

디자인 토큰 타입과 기본 테마 값, CSS 생성 유틸리티를 제공합니다.

**exports**

| 경로 | 내용 |
|---|---|
| `@darack/tokens` | `ThemeTokens` 타입, `lightTheme`, `darkTheme`, `createThemeCSS()` |
| `@darack/tokens/styles` | CSS 변수 파일 (`[data-theme]` 기반) |

**`ThemeTokens` 인터페이스** — 커스텀 테마 작성 시 참고

```ts
import type { ThemeTokens } from '@darack/tokens'

const myTheme: Partial<ThemeTokens> = {
  background: 'oklch(0.2 0.05 240)',
  primary:    'oklch(0.6 0.2 200)',
  // ...
}
```

---

### `@darack/ui-core`

shadcn 기반 컴포넌트와 테마 시스템을 제공합니다.

**exports**

| 경로 | 내용 |
|---|---|
| `@darack/ui-core` | 컴포넌트, `ThemeProvider`, `useTheme`, `cn` |
| `@darack/ui-core/styles` | 전역 CSS (Tailwind v4 + 테마 변수) |

---

## 테마 시스템

`.dark` 클래스 방식 대신 **`data-theme` 속성** 방식을 사용합니다.

```css
/* 기본 (라이트) */
:root, [data-theme="light"] { --background: oklch(1 0 0); ... }

/* 다크 */
[data-theme="dark"] { --background: oklch(0.145 0 0); ... }

/* 커스텀 — ThemeProvider가 런타임에 <style> 주입 */
[data-theme="ocean"] { --background: oklch(0.2 0.05 240); ... }
```

Tailwind `dark:` 유틸리티도 `data-theme="dark"` 기준으로 동작합니다.

```css
@custom-variant dark (&:is([data-theme="dark"] *));
```

### `ThemeProvider`

앱 최상단에 한 번 감싸면 됩니다.

```tsx
import '@darack/ui-core/styles'
import { ThemeProvider } from '@darack/ui-core'

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="my-app-theme">
      <Router />
    </ThemeProvider>
  )
}
```

| prop | type | default | 설명 |
|---|---|---|---|
| `defaultTheme` | `string` | `"light"` | 초기 테마 |
| `storageKey` | `string` | `"darack-theme"` | localStorage 키 |
| `themes` | `{ name, tokens }[]` | `[]` | 초기 커스텀 테마 목록 |

### `useTheme`

```tsx
import { useTheme } from '@darack/ui-core'

function ThemeToggle() {
  const { theme, setTheme, themes } = useTheme()

  return (
    <select value={theme} onChange={e => setTheme(e.target.value)}>
      {themes.map(t => <option key={t} value={t}>{t}</option>)}
    </select>
  )
}
```

| 반환값 | 설명 |
|---|---|
| `theme` | 현재 테마 이름 |
| `setTheme(name)` | 테마 변경 (localStorage 자동 저장) |
| `themes` | 사용 가능한 테마 이름 목록 |
| `registerTheme(name, tokens)` | 런타임에 커스텀 테마 등록 |

### 커스텀 테마 추가

```tsx
import type { ThemeTokens } from '@darack/tokens'
import { ThemeProvider } from '@darack/ui-core'

const oceanTheme: Partial<ThemeTokens> = {
  background:       'oklch(0.15 0.04 240)',
  foreground:       'oklch(0.95 0.02 220)',
  primary:          'oklch(0.6 0.18 200)',
  primaryForeground:'oklch(0.98 0 0)',
  // ... 필요한 토큰만 오버라이드
}

// 방법 1 — Provider에 초기값으로 전달
<ThemeProvider themes={[{ name: 'ocean', tokens: oceanTheme }]}>

// 방법 2 — 런타임 등록
const { registerTheme, setTheme } = useTheme()
registerTheme('ocean', oceanTheme)
setTheme('ocean')
```

---

## 컴포넌트 추가 방법

### 커맨드

```bash
# ui-core 디렉토리에서 실행
cd packages/ui-core

npm run add <컴포넌트명>          # shadcn 설치 + 커스텀 스캐폴드 생성
npm run add button card input     # 여러 개 한번에
npm run add button --overwrite    # 기존 파일 덮어쓰기
npm run add button --no-custom    # shadcn만 설치 (스캐폴드 생략)

npm run list                      # 컴포넌트 현황 확인
npm run sync                      # 커스텀 배럴(index.ts) 재생성
```

### `npm run add` 실행 흐름

```
npm run add card input
  │
  ├─ 1. shadcn add card input       → src/components/ui/card.tsx
  │                                 → src/components/ui/input.tsx
  │
  ├─ 2. 커스텀 스캐폴드 생성         → src/custom/Card/index.tsx
  │                                 → src/custom/Input/index.tsx
  │
  └─ 3. 배럴 업데이트               → src/custom/index.ts
```

### 생성되는 파일 구조

```
src/
├── components/ui/
│   ├── card.tsx     ← shadcn 원본 (수정 금지)
│   └── input.tsx
└── custom/
    ├── index.ts     ← 자동 배럴 (add/sync 시 재생성)
    ├── Card/
    │   └── index.tsx
    └── Input/
        └── index.tsx
```

### 커스텀 컴포넌트 수정

`src/custom/Card/index.tsx`를 열면 기본적으로 shadcn 원본을 그대로 re-export합니다.
커스텀이 필요할 때만 주석을 풀고 수정하면 됩니다.

```tsx
// src/custom/Card/index.tsx
// 기본: shadcn Card를 그대로 re-export
export * from '@/components/ui/card'

// 커스텀이 필요한 경우 아래처럼 확장
// import type { ComponentProps } from 'react'
// import { Card as BaseCard } from '@/components/ui/card'
//
// export interface CardProps extends ComponentProps<typeof BaseCard> {
//   elevated?: boolean
// }
//
// export function Card({ elevated, className, ...props }: CardProps) {
//   return (
//     <BaseCard
//       className={cn(elevated && 'shadow-lg', className)}
//       {...props}
//     />
//   )
// }
```

### `npm run list` 출력 예시

```
  Component                shadcn  custom
  ──────────────────────────────────────────
  button                        ✓      ✓
  card                          ✓      ✓
  input                         ✓      ✓

  3 shadcn component(s), 3 customized
```

---

## 소비 앱에서 사용

```tsx
// main.tsx (또는 app entry)
import '@darack/ui-core/styles'

// 컴포넌트는 custom에서 import (커스텀 우선)
import { Button } from '@darack/ui-core/custom/Button'
// 또는 barrel을 통해
import { Button, Card } from '@darack/ui-core'
```

---

## 기술 스택

| 항목 | 버전 |
|---|---|
| React | 18+ |
| TypeScript | 5.9 |
| Tailwind CSS | v4 |
| shadcn | 4.x (radix-nova) |
| Vite | 8.x |
| Turborepo | 2.x |
| npm workspaces | — |
