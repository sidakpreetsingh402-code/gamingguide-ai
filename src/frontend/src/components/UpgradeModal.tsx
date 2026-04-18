import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useIsPremium } from "@/hooks/useQueries";
import { CheckCircle2, Crown, ExternalLink, Star, Zap } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

const PERKS = [
  "Faster AI-powered tip summaries",
  "More detailed game strategy breakdowns",
  "Priority tip recommendations",
  "Premium badge on your profile",
];

/**
 * Stripe Checkout redirect — opens the hosted Stripe payment page for ₹50.
 * Set VITE_STRIPE_PAYMENT_LINK in your environment to your Stripe Payment Link URL.
 * After payment, Stripe redirects to /dashboard?upgraded=true.
 */
const STRIPE_PAYMENT_LINK =
  (import.meta.env.VITE_STRIPE_PAYMENT_LINK as string | undefined) ?? "";

export function UpgradeModal({ open, onOpenChange }: Props) {
  const { data: isPremium } = useIsPremium();

  const handleUpgrade = () => {
    if (!STRIPE_PAYMENT_LINK) {
      // No payment link configured yet — show a notice
      alert(
        "Payment coming soon! Set VITE_STRIPE_PAYMENT_LINK to your Stripe link.",
      );
      return;
    }
    const returnUrl = `${window.location.origin}/dashboard?upgraded=true`;
    const url = new URL(STRIPE_PAYMENT_LINK);
    url.searchParams.set("return_url", returnUrl);
    window.open(url.toString(), "_blank");
    onOpenChange(false);
  };

  if (isPremium) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="max-w-sm border-border bg-card"
          data-ocid="upgrade-modal"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg font-display">
              <Crown className="w-5 h-5 text-accent" />
              <span>
                Already <span className="text-glow-magenta">Premium</span>
              </span>
            </DialogTitle>
          </DialogHeader>
          <div className="rounded-lg neon-border-magenta bg-accent/5 p-5 text-center my-2 space-y-2">
            <Star className="w-8 h-8 text-accent mx-auto" />
            <p className="text-sm text-card-foreground font-semibold">
              You&apos;re already a Premium member!
            </p>
            <p className="text-xs text-muted-foreground">
              All premium features are active on your account.
            </p>
          </div>
          <Button
            onClick={() => onOpenChange(false)}
            className="w-full h-11 font-semibold text-sm bg-muted hover:bg-muted/80 text-muted-foreground transition-smooth"
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-sm border-border bg-card"
        data-ocid="upgrade-modal"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg font-display">
            <Crown className="w-5 h-5 text-accent" />
            <span>
              Upgrade to <span className="text-glow-magenta">Premium</span>
            </span>
          </DialogTitle>
        </DialogHeader>

        {/* Hero price */}
        <div className="rounded-lg neon-border-magenta bg-accent/5 p-5 text-center my-1">
          <div className="text-4xl font-bold font-display text-glow-magenta mb-1">
            ₹50
          </div>
          <p className="text-xs text-muted-foreground font-mono">
            one-time · instant unlock · no subscription
          </p>
        </div>

        {/* Perks list */}
        <ul className="space-y-2.5 my-1">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span className="text-sm text-card-foreground">{perk}</span>
            </li>
          ))}
        </ul>

        <Separator className="bg-border/60" />

        {/* CTA */}
        <Button
          onClick={handleUpgrade}
          className="w-full h-11 gap-2 font-semibold text-sm bg-accent hover:bg-accent/90 text-accent-foreground glow-magenta transition-smooth"
          data-ocid="upgrade-pay-btn"
        >
          <Zap className="w-4 h-4" />
          Unlock Premium for ₹50
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Secure payment via Stripe · Made by Bombastic Team
        </p>
      </DialogContent>
    </Dialog>
  );
}
