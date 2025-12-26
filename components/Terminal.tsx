"use client";

import React, { useState, useRef, useEffect } from 'react';
import { RESUME_DATA, HELP_TEXT } from '@/data/resume';
import { playKeystrokeSound } from '@/utils/sound';

type HistoryItem = {
  id: string;
  command: string;
  output: React.ReactNode;
};

export default function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom only if we are at the bottom or it's a new command
  useEffect(() => {
    // We only scroll if the user hasn't manually scrolled up significantly, 
    // or if it's a new item added. For simplicity, let's just scroll on new history.
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus input on click but don't steal focus if user is selecting text
  const handleContainerClick = () => {
    const selection = window.getSelection();
    if (!selection || selection.toString().length === 0) {
      inputRef.current?.focus();
    }
  };

  const handleAIQuery = async (query: string, historyId: string) => {
    setIsLoading(true);
    // Optimistically add command to history
    setHistory(prev => [...prev, { id: historyId, command: query, output: <span className="animate-pulse text-yellow-500">Processing data stream...</span> }]);
    setInput('');
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });
      const data = await res.json();
      
      // Replace the loading message with actual response
      setHistory(prev => prev.map(item => 
        item.id === historyId 
          ? { ...item, output: <TypingEffect text={data.reply} /> }
          : item
      ));
    } catch {
      setHistory(prev => prev.map(item => 
          item.id === historyId 
            ? { ...item, output: <span className="text-red-500">Connection Error. Please check API Key.</span> }
            : item
        ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    const newHistoryId = Date.now().toString();
    const commandParts = trimmedCmd.split(' ');
    const mainCommand = commandParts[0].toLowerCase();
    
    // Commands that don't need AI processing
    const staticCommands = ['help', 'clear', 'about', 'projects', 'skills', 'contact'];

    let output: React.ReactNode = "";

    if (staticCommands.includes(mainCommand)) {
      switch (mainCommand) {
        case 'help':
          output = <div className="whitespace-pre-wrap text-green-400">{HELP_TEXT}</div>;
          break;
        
        case 'clear':
          setHistory([]);
          setInput('');
          return;

        case 'about':
          output = (
            <div className="space-y-2 text-gray-300">
              <p><span className="text-blue-400 font-bold">Name:</span> {RESUME_DATA.name}</p>
              <p><span className="text-blue-400 font-bold">Role:</span> {RESUME_DATA.role}</p>
              <p><span className="text-blue-400 font-bold">Bio:</span> {RESUME_DATA.bio}</p>
              <p className="mt-2">Type <span className="text-yellow-400">projects</span> to see my work.</p>
            </div>
          );
          break;

        case 'projects':
          output = (
            <div className="space-y-2">
              <h3 className="text-yellow-400 font-bold mb-2">Awards & Projects:</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-300">
                {RESUME_DATA.awards.map((award, i) => (
                  <li key={i}>{award}</li>
                ))}
              </ul>
              <h3 className="text-yellow-400 font-bold mt-4 mb-2">Publications:</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-300">
                {RESUME_DATA.publications.map((pub, i) => (
                  <li key={i}>{pub}</li>
                ))}
              </ul>
            </div>
          );
          break;

        case 'skills':
          output = (
             <div className="flex flex-wrap gap-2">
               {RESUME_DATA.skills.map((skill, i) => (
                 <span key={i} className="px-2 py-1 bg-green-900 text-green-100 rounded text-sm">
                   {skill}
                 </span>
               ))}
             </div>
          );
          break;

        case 'contact':
          output = (
            <div className="text-gray-300">
              <p>GitHub: <a href={`https://${RESUME_DATA.social.github}`} target="_blank" className="text-blue-400 underline">{RESUME_DATA.social.github}</a></p>
              <p>Email: {RESUME_DATA.social.email}</p>
            </div>
          );
          break;
      }
      setHistory(prev => [...prev, { id: newHistoryId, command: trimmedCmd, output }]);
    } else {
      // Default behavior: Treat everything else as an AI query
      // If user typed "ask something", strip "ask " for cleaner query, but handle raw queries too
      const query = mainCommand === 'ask' ? commandParts.slice(1).join(' ') : trimmedCmd;
      
      if (!query && mainCommand === 'ask') {
         setHistory(prev => [...prev, { id: newHistoryId, command: trimmedCmd, output: <span className="text-red-400">Usage: ask &lt;your question&gt; or just type your question directly.</span> }]);
      } else {
         await handleAIQuery(query, newHistoryId);
         return; // handleAIQuery manages history update
      }
    }

    setInput('');
    setHistoryIndex(-1); // Reset history index after new command
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Play sound on any key press (except modifier keys roughly)
    if (!e.metaKey && !e.ctrlKey && !e.altKey) {
      playKeystrokeSound();
    }

    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex].command);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= history.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(history[newIndex].command);
        }
      }
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      window.scrollBy({ top: -window.innerHeight * 0.8, behavior: 'smooth' });
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    } else if (e.key === 'Home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (e.key === 'End') {
      e.preventDefault();
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="min-h-dvh h-dvh bg-black text-green-500 font-mono p-2 sm:p-4 overflow-y-auto selection:bg-green-900 selection:text-white pb-24 text-sm sm:text-base"
      onClick={handleContainerClick}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header ASCII Art-ish */}
        <div 
          className="mb-4 sm:mb-8 whitespace-pre text-[0.6rem] sm:text-sm md:text-base font-bold text-green-600 opacity-80 select-none overflow-x-hidden"
          suppressHydrationWarning
          translate="no"
        >
{`
 __  __       _____ _                   _         _ 
|  \\/  | __ _|   __| |__   __ _ _ __   | | ____ _(_)
| |\\/| |/ _\` |\\__ \\ '_ \\ / _\` | '_ \\  | |/ / _\` | |
| |  | | (_| |___) | | | | (_| | | | | |   < (_| | |
|_|  |_|\\__,_|____/|_| |_|\\__,_|_| |_| |_|\\_\\__,_|_|
                                                    
>> SYSTEM ONLINE
>> CONNECTED TO: MA SHANGKAI PORTFOLIO
>> TYPE 'help' TO START
`}
        </div>

        {/* History */}
        <div className="space-y-4 mb-4">
          {history.map((item) => (
            <div key={item.id}>
              <div className="flex items-center gap-2 opacity-80">
                <span className="text-blue-500">visitor@mashangkai:~$</span>
                <span>{item.command}</span>
              </div>
              <div className="mt-1 ml-4">{item.output}</div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="flex items-center gap-2">
          <span className="text-blue-500 hidden sm:inline">visitor@mashangkai:~$</span>
          <span className="text-blue-500 sm:hidden">~ $</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-transparent border-none outline-none flex-1 text-green-500 focus:ring-0"
            autoFocus
            disabled={isLoading}
            autoComplete="off"
            spellCheck="false"
          />
        </div>
        
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

// Simple Typing Effect Component
function TypingEffect({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(intervalId);
      }
    }, 10); // Adjust speed here (lower is faster)

    return () => clearInterval(intervalId);
  }, [text]);

  return (
    <div className="whitespace-pre-wrap leading-relaxed text-green-400">
      {displayedText}
      <span className="animate-pulse inline-block w-2 h-4 bg-green-500 ml-1 align-middle"></span>
    </div>
  );
}
