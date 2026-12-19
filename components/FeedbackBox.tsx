import React, { useState } from 'react';
import { MailIcon, SendIcon } from './Icons.tsx';

const COPY = {
  en: {
    title: "See a gap?",
    body: "I'm constantly refining these products. If you have an idea for an improvement or just want to call out a friction point, I'm all ears.",
    messageLabel: "Feedback",
    messagePlaceholder: "Tell it to me straight...",
    contactLabel: "Your email or LinkedIn (optional)",
    send: "Send note",
    sending: "Sending...",
    error: "Unable to send your note. It's still here, so you can try again or ",
    errorLink: "send it by email",
    sentTitle: "Feedback received",
    sentBody: "Thank you for taking the time to share your thoughts.",
    copy: "Copy note to clipboard",
    copied: "Copied to clipboard",
    again: "Send another note",
  },
  ko: {
    title: "아쉬운 점이 있나요?",
    body: "제품을 계속 다듬고 있습니다. 개선 아이디어나 불편했던 점이 있다면 편하게 알려 주세요.",
    messageLabel: "의견",
    messagePlaceholder: "솔직하게 적어 주세요",
    contactLabel: "이메일 또는 LinkedIn (선택)",
    send: "의견 보내기",
    sending: "보내는 중...",
    error: "의견을 보내지 못했습니다. 작성한 내용은 그대로 있으니 다시 시도하거나 ",
    errorLink: "이메일로 보내 주세요",
    sentTitle: "의견을 받았습니다",
    sentBody: "시간 내어 의견을 남겨 주셔서 감사합니다.",
    copy: "내용 복사",
    copied: "복사했습니다",
    again: "의견 더 보내기",
  },
};

const FeedbackBox: React.FC<{ locale: 'en' | 'ko' }> = ({ locale }) => {
  const L = COPY[locale];
  const [feedback, setFeedback] = useState('');
  const [contact, setContact] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    setIsSubmitting(true);
    setFailed(false);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback, contact })
      });

      if (!response.ok) {
        throw new Error('Could not submit feedback to server');
      }

      setIsSent(true);
    } catch (err) {
      console.warn('Feedback endpoint error:', err);
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(feedback);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setFeedback('');
    setContact('');
    setIsSent(false);
  };

  const mailto = `mailto:jsn.benjamin@gmail.com?subject=${encodeURIComponent('Portfolio Feedback for Jason Benjamin')}&body=${encodeURIComponent(feedback + (contact ? `\n\nContact: ${contact}` : ''))}`;

  return (
    <section aria-label={L.title} className="pb-24">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div className={`rounded-2xl p-8 md:p-12 relative overflow-hidden group transition-[background-color,border-color] duration-500 border bg-card border-ink/10 shadow-sm`}>
          {/* Decorative background element */}
          <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-[transform,background-color] duration-1000 bg-accent-gold/5 group-hover:bg-accent-gold/10`}></div>

          {!isSent ? (
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-14 items-start">
              <div className="space-y-3">
                <h2 className={`text-2xl md:text-3xl lg:text-4xl font-display font-medium tracking-tight leading-tight text-ink`}>
                  {L.title}
                </h2>
                <p className={`text-sm leading-relaxed max-w-md text-ink/70`}>
                  {L.body}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <label htmlFor="feedback-message" className="sr-only">{L.messageLabel}</label>
                <textarea
                  id="feedback-message"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder={L.messagePlaceholder}
                  rows={4}
                  className={`w-full border rounded-2xl p-5 text-base sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 transition-[box-shadow,border-color] resize-none bg-ink/[0.03] border-ink/15 text-ink placeholder-ink/60 focus:border-accent-gold/50`}
                  required
                />

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <label htmlFor="feedback-contact" className="sr-only">{L.contactLabel}</label>
                  <input
                    id="feedback-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={L.contactLabel}
                    className={`w-full sm:flex-1 border rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 transition-[box-shadow,border-color] bg-ink/[0.03] border-ink/15 text-ink placeholder-ink/60`}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting || !feedback.trim()}
                    className="shiny-cta w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                  >
                    <SendIcon className="w-4 h-4" />
                    <span>{isSubmitting ? L.sending : L.send}</span>
                  </button>
                </div>
                {failed && (
                  <p role="alert" className="text-sm leading-relaxed text-bad">
                    {L.error}<a href={mailto} className="font-semibold underline underline-offset-2">{L.errorLink}</a>.
                  </p>
                )}
              </form>
            </div>
          ) : (
            <div role="status" className="py-8 flex flex-col items-center justify-center text-center space-y-5 animate-in fade-in zoom-in duration-500">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center border bg-accent-gold/10 border-accent-gold/20`}>
                <MailIcon className="w-7 h-7 text-accent-gold" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-medium text-ink">
                  {L.sentTitle}
                </h2>
                <p className="text-sm max-w-sm text-ink/70">
                  {L.sentBody}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className={`text-xs px-4 py-2 rounded-lg border font-mono font-medium transition-[border-color,transform] active:scale-95 border-ink/15 hover:border-ink/30 text-ink/80`}
                >
                  {copied ? L.copied : L.copy}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs px-4 py-2 rounded-lg bg-accent-fill text-alpine-950 font-bold hover:brightness-110 active:scale-95 transition-[filter,transform]"
                >
                  {L.again}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeedbackBox;
