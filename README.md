# impai-example

[`react-impai`](https://www.npmjs.com/package/react-impai) 의 README 시나리오를 한 페이지 안에서
직접 클릭해보며 검증하는 데모 앱입니다.

- Vite + React 18 + TypeScript
- 의존성으로 `react-impai` 와 `@tanstack/react-query` 를 그대로 `npm install`
- OpenAI API 키를 **브라우저에 두지 않고** Express 프록시 한 장으로 가립니다
- 같은 컴포넌트를 Ollama (로컬 LLM) 로도 바로 돌려볼 수 있습니다

## 포함된 4가지 예제

| # | 탭 | README 매핑 | 보여주는 것 |
|---|----|-------------|-------------|
| ① | `AiChat (proxy)` | Quickstart · §2 | 헤드리스 스트리밍 챗을 한 줄로 |
| ② | `AiSummaryButton` | §3 | 입력 텍스트 → 팝오버 요약 |
| ③ | `useAiChat hook` | §4 | 훅으로 UI 직접 작성 (취소 포함) |
| ④ | `Ollama (local)` | §5 | 같은 컴포넌트, `engine="local"` 만 변경 |

## 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. OpenAI 키 설정
cp .env.example .env
#   .env 의 OPENAI_API_KEY 를 채운다

# 3. 웹 + 프록시 동시 기동
npm run dev
```

- 웹: `http://localhost:5173`
- 프록시: `http://localhost:3000` (Vite 가 `/api/ai` 를 이쪽으로 forward)

## OpenAI 키 없이도 보고 싶다면

탭 ④ `Ollama (local)` 만 쓰면 됩니다. 로컬에서 Ollama 를 띄우세요:

```bash
ollama pull llama3
OLLAMA_ORIGINS=* ollama serve
```

다음 다른 탭들은 키가 없으면 프록시에서 500 을 돌려주고, 그 에러가 컴포넌트의
`[data-aireact-error][role="alert"]` 배너에 표시됩니다 — 에러 핸들링 동작 확인용으로 그 자체가 유용합니다.

## 디렉터리 구조

```
impai-example/
├── server/
│   └── proxy.mjs           # /api/ai → OpenAI Chat Completions 스트림 패스스루
├── src/
│   ├── App.tsx             # 탭 셸
│   ├── main.tsx            # 엔트리
│   ├── styles.css          # data-aireact-* 셀렉터에 거는 헤드리스 CSS
│   └── examples/
│       ├── BasicChat.tsx
│       ├── SummaryExample.tsx
│       ├── CustomChat.tsx
│       └── OllamaChat.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 메모

- `react-impai` 는 시각 스타일을 가지지 않습니다. 모든 룩앤필은 `src/styles.css` 에서
  `[data-aireact-chat]`, `[data-aireact-message][data-role=...]`, `[data-aireact-composer]`,
  `[data-aireact-error]`, `[data-aireact-popover]` 셀렉터에 거는 식으로 직접 작성합니다.
  README 의 「6. Style with the Tailwind preset」 시나리오를 쓰고 싶다면
  `react-impai/preset` 을 `tailwind.config.ts` 의 `presets` 에 추가하면 됩니다.
- 챗 히스토리는 기본적으로 `localStorage` 에 저장됩니다. 각 예제가 서로 다른
  `sessionId` 를 쓰므로 탭 간 히스토리는 섞이지 않습니다. DevTools → Application →
  Local Storage 에서 확인 가능합니다.
- 스트리밍 도중 「취소」 버튼(③번 예제) 은 `useAiChat().cancel()` 을 호출합니다 —
  부분 응답은 `status: 'canceled'` 로 보존됩니다.
