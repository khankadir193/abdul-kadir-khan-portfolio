'use client';

import { useState, useRef, useCallback, useEffect, useId } from 'react';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { lockScroll, unlockScroll } from '../../utils/scrollLock';
import styles from './AIAssistant.module.css';

// ─── Suggested starter questions ──────────────────────────────────────────────
const SUGGESTIONS = [
  "Summarize Abdul Kadir's React experience",
  'Explain the AI SaaS Dashboard project',
  'What technologies has he worked with?',
  'Tell me about his work experience',
  'What is his educational background?',
  'What are his key achievements?',
];

// ─── Typing indicator ──────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className={`${styles.message} ${styles.messageAssistant}`} aria-live="polite" aria-label="AI is typing">
      <span className={styles.messageRole}>Assistant</span>
      <div className={styles.typingIndicator}>
        <span className={styles.typingDot} />
        <span className={styles.typingDot} />
        <span className={styles.typingDot} />
      </div>
    </div>
  );
}

// ─── Message bubble ────────────────────────────────────────────────────────────
function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  const isError = message.isError;
  return (
    <div
      className={`${styles.message} ${isUser ? styles.messageUser : styles.messageAssistant} ${
        isError ? styles.messageError : ''
      }`}
    >
      <span className={styles.messageRole}>{isUser ? 'You' : 'Assistant'}</span>
      <div className={styles.messageBubble}>{message.content}</div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
const MAX_CHARS = 500;

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const previousFocusRef = useRef(null);
  const dialogId = useId();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (messages.length > 0) scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  const openPanel = useCallback(() => {
    previousFocusRef.current = document.activeElement;
    setIsOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    try {
      const target = previousFocusRef.current;
      if (target && typeof target.focus === 'function' && document.contains(target)) {
        target.focus();
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      if (window.innerWidth < 480) lockScroll();
      const raf = requestAnimationFrame(() => inputRef.current?.focus());
      return () => {
        cancelAnimationFrame(raf);
        if (window.innerWidth < 480) unlockScroll();
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closePanel();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const idx = focusable.indexOf(document.activeElement);
        if (e.shiftKey) {
          if (idx <= 0) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (idx === -1 || idx === focusable.length - 1) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closePanel]);

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 100)}px`;
  }, []);

  const sendMessage = useCallback(
    async (questionText) => {
      const question = (questionText ?? input).trim();
      if (!question || isLoading) return;
      if (question.length > MAX_CHARS) return;

      const userMsg = { role: 'user', content: question };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
      setIsLoading(true);

      try {
        const res = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question }),
        });

        const data = await res.json();

        if (data.success) {
          setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }]);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: data.message ?? 'Something went wrong. Please try again.',
              isError: true,
            },
          ]);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'Network error — please check your connection and try again.',
            isError: true,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading]
  );

  const handleFormSubmit = useCallback(
    (e) => {
      e.preventDefault();
      sendMessage();
    },
    [sendMessage]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  const handleSuggestion = useCallback(
    (suggestion) => {
      sendMessage(suggestion);
    },
    [sendMessage]
  );

  const showSuggestions = messages.length === 0 && !isLoading;
  const charOver = input.length > MAX_CHARS;

  return (
    <>
      <button
        id="ai-assistant-trigger"
        type="button"
        className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ''}`}
        onClick={isOpen ? closePanel : openPanel}
        aria-label={isOpen ? 'Close AI Portfolio Assistant' : 'Open AI Portfolio Assistant'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? dialogId : undefined}
      >
        {isOpen ? (
          <X size={20} aria-hidden="true" />
        ) : (
          <Bot size={22} className={styles.triggerIcon} aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          id={dialogId}
          ref={panelRef}
          className={styles.panel}
          role="dialog"
          aria-modal="false"
          aria-label="AI Portfolio Assistant"
        >
          <div className={styles.header}>
            <div className={styles.headerIcon} aria-hidden="true">
              <Bot size={16} />
            </div>
            <div className={styles.headerText}>
              <p className={styles.headerTitle}>Portfolio Assistant</p>
              <p className={styles.headerSubtitle}>Ask about Abdul Kadir&apos;s experience &amp; skills</p>
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closePanel}
              aria-label="Close assistant panel"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.messages} aria-live="polite" aria-relevant="additions">
            {showSuggestions && (
              <div className={styles.welcome}>
                <div className={styles.welcomeBadge} aria-hidden="true">
                  <Sparkles size={18} />
                </div>
                <p className={styles.welcomeTitle}>Abdul Kadir&apos;s Portfolio Assistant</p>
                <p className={styles.welcomeText}>
                  Ask me anything about his skills, projects, or experience.
                </p>
                <div className={styles.suggestions}>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={styles.suggestionBtn}
                      onClick={() => handleSuggestion(s)}
                      disabled={isLoading}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}

            {isLoading && <TypingIndicator />}

            <div ref={messagesEndRef} aria-hidden="true" />
          </div>

          <form className={styles.inputArea} onSubmit={handleFormSubmit} noValidate>
            <textarea
              ref={inputRef}
              id="ai-assistant-input"
              className={styles.inputField}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask about skills, projects, experience…"
              aria-label="Your question"
              rows={1}
              maxLength={MAX_CHARS + 50}
              disabled={isLoading}
              autoComplete="off"
              spellCheck="true"
            />
            <button
              type="submit"
              className={styles.sendBtn}
              aria-label="Send question"
              disabled={isLoading || !input.trim() || charOver}
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
          {input.length > MAX_CHARS * 0.85 && (
            <p className={`${styles.charCount} ${charOver ? styles.charCountOver : ''}`}>
              {input.length}/{MAX_CHARS}
            </p>
          )}
        </div>
      )}
    </>
  );
}
