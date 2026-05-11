/**
 * Example ① — README §Quickstart / §2 「Drop in <AiChat>」
 *
 * 가장 단순한 형태. AiProvider 에 proxyUrl 만 주면 곧바로 스트리밍 챗이 동작한다.
 */
import { AiProvider, AiChat } from 'react-impai';

export default function BasicChat() {
  return (
    <div className="card">
      <h2>AiChat (proxy 모드)</h2>
      <p className="hint">
        브라우저는 OpenAI 키를 모릅니다. <code>proxyUrl: '/api/ai'</code> 로 보내면
        Vite dev 서버가 <code>localhost:3000</code> Express 프록시로 전달합니다.
      </p>

      <AiProvider
        engine="openai"
        config={{
          proxyUrl: '/api/ai',
          model: 'gpt-4o-mini',
          temperature: 0.7,
        }}
        systemPrompt="너는 친절하고 간결한 한국어 어시스턴트야."
      >
        <AiChat
          sessionId="example-basic"
          placeholder="무엇이든 물어보세요..."
          maxMessages={50}
          emptyState={
            <p style={{ color: '#a1a1aa', fontSize: 13, margin: 0 }}>
              아래 입력창에 메시지를 입력하면 스트리밍 응답이 시작됩니다.
            </p>
          }
          onError={(err) => console.error('[AiChat error]', err)}
          onComplete={(msg) => console.log('[AiChat complete]', msg)}
        />
      </AiProvider>
    </div>
  );
}
