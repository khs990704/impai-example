import { useState } from 'react';
import BasicChat from './examples/BasicChat';
import SummaryExample from './examples/SummaryExample';
import CustomChat from './examples/CustomChat';
import OllamaChat from './examples/OllamaChat';

type Tab = 'chat' | 'summary' | 'custom' | 'ollama';

const TABS: { id: Tab; label: string }[] = [
  { id: 'chat', label: '① AiChat (proxy)' },
  { id: 'summary', label: '② AiSummaryButton' },
  { id: 'custom', label: '③ useAiChat hook' },
  { id: 'ollama', label: '④ Ollama (local)' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('chat');

  return (
    <div className="app">
      <h1>react-impai · live examples</h1>
      <p className="subtitle">
        README 의 각 사용법을 실제로 돌려보는 데모입니다. <code>/api/ai</code> 는{' '}
        <code>server/proxy.mjs</code> 가 OpenAI 로 포워딩합니다.
      </p>

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'chat' && <BasicChat />}
      {tab === 'summary' && <SummaryExample />}
      {tab === 'custom' && <CustomChat />}
      {tab === 'ollama' && <OllamaChat />}
    </div>
  );
}
