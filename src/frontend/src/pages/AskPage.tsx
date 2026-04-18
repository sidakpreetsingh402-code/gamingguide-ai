import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAskQuestion } from "@/hooks/useQueries";
import { useIsPremium } from "@/hooks/useQueries";
import { AlertCircle, Bot, Crown, Loader2, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function AskPage() {
  const [question, setQuestion] = useState("");
  const { data: isPremium } = useIsPremium();
  const {
    mutate: askQuestion,
    isPending,
    data: answer,
    error,
    reset,
  } = useAskQuestion();

  const canSubmit = question.trim().length >= 3 && !isPending;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    askQuestion({ question: question.trim(), isPremiumUser: !!isPremium });
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setQuestion(e.target.value);
    if (answer || error) reset();
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 flex flex-col gap-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center flex flex-col items-center gap-3"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/40 flex items-center justify-center glow-cyan mb-1">
          <Bot className="w-7 h-7 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-glow-cyan tracking-tight">
            Ask AI
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Got a gaming question? Ask away — instant answers, no login needed.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isPremium ? (
            <Badge
              variant="outline"
              className="border-accent/50 bg-accent/10 text-accent text-xs font-mono"
            >
              <Crown className="w-3 h-3 mr-1" />
              Premium · Detailed answers
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="border-primary/40 bg-primary/10 text-primary text-xs font-mono"
            >
              <Zap className="w-3 h-3 mr-1" />
              Free tier · Quick answers
            </Badge>
          )}
        </div>
      </motion.div>

      {/* Question form */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Textarea
            value={question}
            onChange={handleChange}
            placeholder="e.g. What's the best loadout for Valorant ranked? How do I find diamonds fast in Minecraft?"
            className="min-h-[120px] bg-card border-border focus:border-primary focus:ring-1 focus:ring-primary/40 font-body text-sm resize-none transition-colors placeholder:text-muted-foreground/50"
            data-ocid="ask-input"
            aria-label="Your gaming question"
            disabled={isPending}
            maxLength={500}
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-mono">
              {question.length}/500
              {question.length > 0 && question.trim().length < 3 && (
                <span className="text-accent ml-2">· Min 3 characters</span>
              )}
            </span>
            <Button
              type="submit"
              disabled={!canSubmit}
              data-ocid="ask-submit-btn"
              className="gap-2 font-bold font-mono neon-border-cyan bg-primary/15 border border-primary/60 text-primary hover:bg-primary/25 hover:neon-border-cyan transition-smooth"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Thinking…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Ask AI
                </>
              )}
            </Button>
          </div>
        </form>
      </motion.div>

      {/* Loading skeleton */}
      {isPending && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col gap-3"
        >
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-3/4" />
        </motion.div>
      )}

      {/* Error state */}
      {error && !isPending && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          data-ocid="ask-error"
        >
          <Card className="border-destructive/40 bg-destructive/10 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-destructive">
                Something went wrong
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                The AI couldn't answer right now. Try rephrasing your question
                or ask again in a moment.
              </p>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Answer display */}
      {answer && !isPending && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          data-ocid="ask-answer"
        >
          <Card className="border-primary/30 bg-card overflow-hidden">
            {/* Answer header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-primary/5">
              <div className="w-6 h-6 rounded-md bg-primary/20 border border-primary/40 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-xs font-bold font-mono text-primary tracking-wide">
                AI ANSWER
              </span>
              {isPremium && (
                <Badge
                  variant="outline"
                  className="ml-auto text-xs border-accent/40 bg-accent/10 text-accent font-mono"
                >
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
            </div>

            {/* Answer body */}
            <div className="px-4 py-4">
              {"ok" in answer ? (
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                  {answer.ok}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  {answer.err ||
                    "No answer available. Try rephrasing your question."}
                </p>
              )}
            </div>

            {/* Upsell for free users */}
            {!isPremium && "ok" in answer && (
              <div className="px-4 py-3 border-t border-border bg-accent/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Crown className="w-4 h-4 text-accent shrink-0" />
                  <p className="text-xs text-muted-foreground truncate">
                    <span className="text-accent font-semibold">
                      Upgrade to Premium
                    </span>{" "}
                    for deeper, more detailed answers with examples and
                    step-by-step guides.
                  </p>
                </div>
                <span className="text-xs font-bold font-mono text-accent shrink-0">
                  ₹50
                </span>
              </div>
            )}
          </Card>
        </motion.div>
      )}

      {/* Empty state hint */}
      {!answer && !isPending && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center gap-2 py-8 text-center"
          data-ocid="ask-empty"
        >
          <div className="grid grid-cols-3 gap-2 w-full max-w-md">
            {[
              "Best way to farm XP in Minecraft?",
              "How to rank up fast in Valorant?",
              "Tips for surviving solo in Fortnite?",
            ].map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => {
                  setQuestion(example);
                  reset();
                }}
                className="text-left text-xs p-2.5 rounded-lg border border-border bg-card hover:bg-muted/60 hover:border-primary/40 text-muted-foreground hover:text-foreground transition-smooth"
                data-ocid="ask-example"
              >
                {example}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Tap an example or type your own question above
          </p>
        </motion.div>
      )}
    </div>
  );
}
