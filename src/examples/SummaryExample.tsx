/**
 * Example ② — README §3 「Add a <AiSummaryButton>」
 *
 * 텍스트를 입력해두고 버튼 클릭 → 팝오버에 요약이 스트리밍으로 채워진다.
 */
import { useState } from 'react';
import { AiProvider, AiSummaryButton } from 'react-impai';

const SAMPLE = `react-impai는 OpenAI/Ollama 어댑터, 스트리밍, 취소, 영속화, 접근성을 모두 처리해주는
헤드리스 React 컴포넌트 + 훅 라이브러리이다. 시각 스타일은 사용자가 직접 입히는 대신
data-aireact-* 어트리뷰트와 ARIA 만 노출한다. localStorage 영속화가 기본이며,
@tanstack/react-query 를 피어 디펜던시로 사용한다.`;

export default function SummaryExample() {
  const [text, setText] = useState(SAMPLE);

  return (
    <div className="card">
      <h2>AiSummaryButton</h2>
      <p className="hint">
        아래 텍스트를 자유롭게 고치고 「요약」을 누르세요. 팝오버에 결과가 스트리밍으로 채워지며
        Copy / 재요약 버튼이 함께 제공됩니다.
      </p>

      <textarea
        className="plain"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div style={{ marginTop: 12 }}>
        <AiProvider
          engine="openai"
          config={{ proxyUrl: '/api/ai', model: 'gpt-4o-mini' }}
        >
          <AiSummaryButton
            input={text}
            prompt="다음 글을 한국어로 3개 불릿 포인트로 요약해줘:"
            onResult={(result) => console.log('[summary]', result)}
          >
            요약하기
          </AiSummaryButton>
        </AiProvider>
      </div>
    </div>
  );
}
