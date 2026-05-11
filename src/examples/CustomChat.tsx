/**
 * Example ③ — README §4 「Build your own UI with hooks」
 *
 * <AiChat> 을 안 쓰고 useAiChat 으로 직접 UI 를 짠다.
 * - 메시지 콘텐츠가 string | ContentPart[] 두 형태일 수 있으므로 stringify 헬퍼로 평탄화한다.
 */
import { FormEvent, useState } from 'react';
import {
  AiProvider,
  useAiChat,
  type Message,
  type ContentPart,
} from 'react-impai';

function stringify(content: Message['content']): string {
  if (typeof content === 'string') return content;
  return (content as ContentPart[])
    .map((p) => (p.type === 'text' ? p.text : ''))
    .join('');
}

function ChatInner() {
  const { messages, send, cancel, isStreaming, error } = useAiChat({
    sessionId: 'example-custom',
    systemPrompt: '간결하게 한국어로 답해.',
  });
  const [draft, setDraft] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || isStreaming) return;
    setDraft('');
    void send(text);
  };

  return (
    <div className="custom-chat">
      <div className="msgs">
        {messages.length === 0 && (
          <p style={{ color: '#a1a1aa', fontSize: 13, margin: 0 }}>
            useAiChat() 만으로 직접 그린 UI 입니다. 메시지를 보내보세요.
          </p>
        )}
        {messages.map((m) => (
          <div key={m.id} className="msg" data-role={m.role}>
            <strong style={{ fontSize: 11, opacity: 0.6 }}>{m.role}</strong>
            <br />
            {stringify(m.content)}
            {m.status === 'streaming' && <span> ▌</span>}
          </div>
        ))}
      </div>

      {error && (
        <div data-aireact-error role="alert">
          {error.message}
        </div>
      )}

      <form className="row" onSubmit={onSubmit}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={isStreaming ? '응답 중...' : '메시지를 입력하세요'}
          disabled={isStreaming}
        />
        {isStreaming ? (
          <button type="button" className="primary" onClick={cancel}>
            취소
          </button>
        ) : (
          <button type="submit" className="primary" disabled={!draft.trim()}>
            전송
          </button>
        )}
      </form>
    </div>
  );
}

export default function CustomChat() {
  return (
    <div className="card">
      <h2>useAiChat hook (커스텀 UI)</h2>
      <p className="hint">
        헤드리스 컴포넌트도 결국 훅 위 얇은 래퍼입니다. 완전 직접 짜고 싶으면 이렇게.
      </p>
      <AiProvider
        engine="openai"
        config={{ proxyUrl: '/api/ai', model: 'gpt-4o-mini' }}
      >
        <ChatInner />
      </AiProvider>
    </div>
  );
}
