'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [logs, setLogs] = useState<{ time: string; msg: string; type: 'info' | 'success' | 'warning' | 'error' }[]>([
    { time: new Date().toLocaleTimeString(), msg: 'Agent initialized. Waiting for command...', type: 'info' }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const endOfLogsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg, type }]);
  };

  const handleExecute = async () => {
    if (!prompt.trim()) return;
    setIsProcessing(true);
    addLog(`[USER] Command received: "${prompt}"`, 'info');
    setPrompt('');

    // Simulate Agent Workflow
    setTimeout(() => addLog('Analyzing intent with OpenAI...', 'info'), 1000);
    setTimeout(() => addLog('Intent parsed: Fetch market data and execute trade.', 'success'), 2500);
    
    setTimeout(() => addLog('Connecting to Ace Data Cloud API...', 'info'), 3500);
    setTimeout(() => addLog('Ace Data Cloud: Market data retrieved successfully.', 'success'), 5000);
    
    setTimeout(() => addLog('Initiating payment via Synapse Agent Protocol (SAP)...', 'warning'), 6500);
    setTimeout(() => addLog('Synapse RPC: Transaction signed and escrow locked (0.005 USDC).', 'success'), 8500);
    
    setTimeout(() => addLog('Executing on-chain transaction...', 'warning'), 10000);
    setTimeout(() => {
      addLog('Transaction confirmed! Workflow completed autonomously.', 'success');
      setIsProcessing(false);
    }, 12000);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8 bg-gradient-to-br from-[#050505] via-[#111] to-[#0a0f1c]">
      <div className="z-10 w-full max-w-5xl flex flex-col gap-8">
        
        {/* Header */}
        <header className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              Synapse Autonomous Agent
            </h1>
            <p className="text-gray-400 mt-1 text-sm">OOBE Protocol × Ace Data Cloud Integration</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-sm font-medium">SAP Mainnet Connected</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
              Credits: 3
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Agent Terminal */}
          <div className="col-span-2 rounded-2xl bg-black/40 border border-white/10 overflow-hidden flex flex-col h-[500px] shadow-2xl">
            <div className="bg-white/5 border-b border-white/10 p-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-gray-400 font-mono">agent-terminal ~ /sap/core</span>
            </div>
            <div className="p-6 flex-1 overflow-y-auto font-mono text-sm flex flex-col gap-3">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-4">
                  <span className="text-gray-500 shrink-0">[{log.time}]</span>
                  <span className={`
                    ${log.type === 'info' ? 'text-gray-300' : ''}
                    ${log.type === 'success' ? 'text-emerald-400' : ''}
                    ${log.type === 'warning' ? 'text-amber-400' : ''}
                    ${log.type === 'error' ? 'text-red-400' : ''}
                  `}>
                    {log.msg}
                  </span>
                </div>
              ))}
              <div ref={endOfLogsRef} />
            </div>
          </div>

          {/* Control Panel */}
          <div className="col-span-1 flex flex-col gap-6">
            {/* Status Card */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-white mb-4">Agent Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Status</span>
                  <span className={isProcessing ? "text-amber-400 text-sm" : "text-emerald-400 text-sm"}>
                    {isProcessing ? "Executing..." : "Idle"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Ace Data API</span>
                  <span className="text-emerald-400 text-sm">Healthy</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Wallet Balance</span>
                  <span className="text-white text-sm font-mono">0.009 SOL</span>
                </div>
              </div>
            </div>

            {/* Input Form */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-blue-500/10 to-purple-500/10 border border-blue-500/20 flex-1 flex flex-col justify-end">
              <label className="text-sm text-blue-200 mb-2 font-medium">Command the Agent</label>
              <textarea 
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                disabled={isProcessing}
                placeholder="e.g. Fetch the latest BTC news from Ace Data Cloud and buy 0.001 SOL of a related token using SAP..."
                className="w-full bg-black/50 border border-blue-500/30 rounded-xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-400 resize-none h-32 mb-4"
              />
              <button 
                onClick={handleExecute}
                disabled={isProcessing || !prompt.trim()}
                className="w-full py-3 px-4 rounded-xl font-medium transition-all duration-300
                  bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-400 hover:to-emerald-400
                  disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(59,130,246,0.3)]
                  hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {isProcessing ? "Processing Workflow..." : "Execute Autonomous Task"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
