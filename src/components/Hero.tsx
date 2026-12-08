import { useEffect, useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

export type ActionPillTopic = 'pitch' | 'operate';

interface HeroProps {
  onSelectAction: (topic: ActionPillTopic) => void;
}

const ACTION_PILLS: { label: string; topic: ActionPillTopic }[] = [
  { label: 'Pitch us an idea', topic: 'pitch' },
  { label: 'See how we operate', topic: 'operate' },
];

const HERO_PROMPT_TEXT = 'Now, what are we building?';

const EMAIL_ADDRESS = 'renalinir007@gmail.com';

export function Hero({ onSelectAction }: HeroProps) {
  const { displayed, done } = useTypewriter(HERO_PROMPT_TEXT, 38, 600);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <main className="relative z-[1] h-screen flex flex-col justify-end pb-10 sm:pb-12 md:pb-16 lg:pb-20 px-5 sm:px-8 md:px-10 overflow-hidden">
      <div className="max-w-xl relative z-10">
        {/* Typewriter text */}
        <p
          aria-label={HERO_PROMPT_TEXT}
          className="text-white mb-5 sm:mb-6 text-[clamp(18px,4vw,26px)] leading-[1.35] font-normal min-h-[54px]"
        >
          {displayed}
          {!done && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-blink"
            />
          )}
        </p>

        {/* Action pill buttons */}
        <div
          className={`flex flex-wrap gap-y-1 transition-[opacity,transform] duration-[400ms] ease-out ${
            pillsVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-[8px]'
          }`}
        >
          {ACTION_PILLS.map((pill) => (
            <button
              key={pill.topic}
              type="button"
              onClick={() => onSelectAction(pill.topic)}
              className="inline-flex items-center justify-center bg-black/75 text-white border border-white/25 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:border-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              {pill.label}
            </button>
          ))}

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={
              copied
                ? `Copied ${EMAIL_ADDRESS} to clipboard`
                : `Copy email address ${EMAIL_ADDRESS}`
            }
            className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white/15 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <span>
              Reach us:{' '}
              <span className="underline underline-offset-1">
                {EMAIL_ADDRESS}
              </span>
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              {copied ? (
                <path
                  d="M2.5 6.2L4.9 8.6L9.5 3.6"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <>
                  <rect
                    x="3.75"
                    y="1.25"
                    width="7"
                    height="7"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="1.25"
                    y="3.75"
                    width="7"
                    height="7"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    fill="none"
                  />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}
