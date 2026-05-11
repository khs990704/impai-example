/**
 * Example ④ — README §5 「Run against a local Ollama model」
 *
 * Ollama 가 로컬에서 떠 있어야 한다. (https://ollama.com)
 *   $ ollama pull llama3
 *   $ OLLAMA_ORIGINS=* ollama serve   # 브라우저 직접 호출을 허용
 *
 * 같은 컴포넌트/훅을 그대로 쓰고 engine 만 바꿔주면 된다.
 */
import { useState } from 'react';
import { AiProvider, AiChat } from 'react-impai';

export default function OllamaChat() {
  const [model, setModel] = useState('llama3');
  const [baseUrl, setBaseUrl] = useState('http://localhost:11434');
  const [committed, setCommitted] = useState({ model, baseUrl, key: 0 });

  const apply = () => setCommitted({ model, baseUrl, key: committed.key + 1 });

  return (
    <div className="card">
      <h2>Ollama (local) 모드</h2>
      <p className="hint">
        같은 <code>&lt;AiChat&gt;</code> 컴포넌트가 <code>engine="local"</code> 로만 바꾸면 그대로 동작합니다.
        Ollama 가 <code>{committed.baseUrl}</code> 에서 떠 있어야 합니다.
      </p>

      <div className="row" style={{ marginBottom: 12 }}>
        <input
          type="text"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          placeholder="baseUrl"
        />
        <input
          type="text"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="model (예: llama3, qwen2.5:7b)"
        />
        <button className="primary" onClick={apply}>
          적용
        </button>
      </div>

      <AiProvider
        key={committed.key}
        engine="local"
        config={{
          baseUrl: committed.baseUrl,
          model: committed.model,
          keepAlive: '5m',
        }}
      >
        <AiChat
          sessionId={`example-ollama-${committed.model}`}
          placeholder={`${committed.model} 에게 물어보세요...`}
          maxMessages={50}
          onError={(err) => console.error('[Ollama error]', err)}
        />
      </AiProvider>
    </div>
  );
}
