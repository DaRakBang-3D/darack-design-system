# Storybook — Darack Design System

## 실행

```bash
# apps/storybook 디렉토리에서
npm run dev          # 개발 서버 → http://localhost:6006

# 루트에서 터보레포로
npm run dev          # 전체 워크스페이스 일괄 실행
```

---

## 디렉토리 구조

```
apps/storybook/
├── .storybook/
│   ├── main.ts          — Vite 설정 (Tailwind 플러그인, @ 별칭)
│   └── preview.tsx      — 글로벌 데코레이터 (ThemeProvider), 테마 툴바
├── stories/
│   └── darack/          — 디자인 시스템 컴포넌트 스토리
│       ├── Button.stories.tsx
│       ├── Card.stories.tsx
│       └── Input.stories.tsx
└── vitest.config.ts     — 스토리 기반 자동화 테스트 설정
```

---

## 스토리 추가 방법

### 1. 파일 위치

`stories/darack/` 안에 `<ComponentName>.stories.tsx` 파일을 만듭니다.

```
stories/darack/Badge.stories.tsx
```

### 2. 기본 구조 (CSF3)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@darack/ui-core'

// ── meta ──────────────────────────────────────────────────────────────────────
const meta = {
  title: 'Darack/Badge',     // 사이드바 경로
  component: Badge,
  parameters: {
    layout: 'centered',      // 'centered' | 'fullscreen' | 'padded'
  },
  tags: ['autodocs'],        // 자동 API 문서 생성
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

// ── stories ───────────────────────────────────────────────────────────────────
export const Default: Story = {
  args: { children: 'Badge' },
}

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Badge' },
}
```

### 3. `render` 함수 — 복잡한 레이아웃

`args` 만으로 표현하기 어려울 때 `render`를 직접 씁니다.

```tsx
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
}
```

### 4. `play` 함수 — 인터랙션 시나리오

클릭, 입력 등 사용자 행동을 시뮬레이션합니다.

```tsx
import { expect, userEvent, within } from 'storybook/test'

export const Filled: Story = {
  args: { placeholder: 'Enter email' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input  = canvas.getByRole('textbox')

    await userEvent.type(input, 'hello@example.com')
    await expect(input).toHaveValue('hello@example.com')
  },
}
```

### 5. `parameters.docs.description` — 스토리 설명 추가

```tsx
export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Error' },
  parameters: {
    docs: {
      description: {
        story: '에러 또는 위험 상태를 나타낼 때 사용합니다.',
      },
    },
  },
}
```

---

## 새 컴포넌트 추가 → 스토리까지 한번에

```bash
# ui-core 디렉토리에서
npm run add badge

# 생성 결과
# packages/ui-core/src/components/ui/badge.tsx   ← shadcn 원본
# packages/ui-core/src/custom/Badge/index.tsx    ← 커스텀 래퍼
# packages/ui-core/src/custom/index.ts           ← 배럴 자동 업데이트
```

이후 `stories/darack/Badge.stories.tsx`를 위의 기본 구조로 작성하면 됩니다.

---

## 테스트

이 프로젝트는 **Storybook + Vitest + Playwright** 조합으로 스토리 자체를 테스트로 실행합니다.  
별도 테스트 파일 없이 스토리에 `play` 함수를 추가하는 것만으로 테스트가 됩니다.

### 커맨드

```bash
# apps/storybook 디렉토리에서

npm run test           # 모든 스토리 테스트 1회 실행 (headless Chromium)
npm run test:watch     # watch 모드 — 파일 저장 시 자동 재실행
npm run test:ui        # Vitest UI로 결과 시각화
```

> `package.json`에 아직 `test` 스크립트가 없다면 아래 섹션을 참고하세요.

### `package.json` 스크립트 설정

```json
{
  "scripts": {
    "dev":        "storybook dev -p 6006",
    "build":      "storybook build",
    "test":       "vitest run",
    "test:watch": "vitest",
    "test:ui":    "vitest --ui"
  }
}
```

### 동작 원리

```
vitest.config.ts
  └─ storybookTest 플러그인
       └─ .storybook/main.ts 읽음
            └─ 모든 *.stories.tsx 수집
                 └─ play 함수 있는 스토리 → Playwright Chromium 실행
                      └─ 결과 Vitest 리포트 출력
```

### `play` 함수로 테스트 작성 예시

```tsx
import { expect, userEvent, within } from 'storybook/test'

// 1. 버튼 클릭 검증
export const ClickTest: Story = {
  args: { children: 'Submit' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Submit' })

    await userEvent.click(button)
    await expect(button).toBeInTheDocument()
  },
}

// 2. 폼 입력 검증
export const InputTest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input  = canvas.getByPlaceholderText('Enter email…')

    await userEvent.clear(input)
    await userEvent.type(input, 'test@example.com')
    await expect(input).toHaveValue('test@example.com')
  },
}

// 3. 접근성 자동 검사 (addon-a11y)
//    preview.tsx에서 a11y: { test: 'todo' } → 'error' 로 변경 시 위반 항목이 테스트 실패로 처리됨
```

### `tags`로 테스트 범위 조정

```tsx
// 이 스토리는 테스트에서 제외
export const VisualOnly: Story = {
  tags: ['!test'],
  render: () => <Button>Visual Only</Button>,
}

// 스냅샷 테스트도 실행
export const WithSnapshot: Story = {
  tags: ['snapshot'],
  args: { children: 'Button' },
}
```

---

## 테마 전환

스토리북 상단 툴바의 `☽ / ☀` 아이콘으로 **Light / Dark** 테마를 실시간 전환할 수 있습니다.  
`preview.tsx`의 `ThemeProvider` 데코레이터가 모든 스토리에 자동으로 적용됩니다.

커스텀 테마를 툴바에 추가하려면 `preview.tsx`를 수정합니다.

```tsx
// .storybook/preview.tsx
toolbar: {
  items: [
    { value: 'light',  title: 'Light',  icon: 'sun'  },
    { value: 'dark',   title: 'Dark',   icon: 'moon' },
    { value: 'ocean',  title: 'Ocean'                },  // 추가
  ],
},
```

---

## 기술 스택

| 항목 | 버전 |
|---|---|
| Storybook | 10.x (react-vite) |
| Vitest | 4.x |
| Playwright | 1.x (Chromium) |
| addon-a11y | 접근성 자동 검사 |
| addon-docs | 자동 API 문서 |
| addon-vitest | 스토리 → 테스트 연동 |
