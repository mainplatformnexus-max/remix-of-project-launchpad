import { useEffect, useState } from "react";
import { CreditCard, Loader2, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CardLogo } from "@/components/auth/PaymentLogos";
import { checkWhopPayment } from "@/lib/whop.functions";

/**
 * Whop card payment. Whop's embedded/express checkout refuses this account
 * ("This checkout is no longer available"), while Whop's own hosted checkout
 * works — so the pay button opens that real Whop checkout in a floating
 * window on top of the page (no new tab). While it is open we ask Whop every
 * few seconds whether the transaction was paid.
 */
export default function WhopEmbed({
  sessionId,
  txId,
  onDone,
}: {
  sessionId: string;
  txId?: string | undefined;
  email?: string | undefined;
  onDone?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const url = sessionId.startsWith("http") ? sessionId : `https://whop.com/checkout/${sessionId}/`;

  useEffect(() => {
    if (!open || !txId) return;
    let stop = false;
    const t = setInterval(async () => {
      try {
        const r = await checkWhopPayment({ data: { txId } });
        if (!stop && r.paid) {
          stop = true;
          setOpen(false);
          onDone?.();
        }
      } catch {
        /* keep waiting */
      }
    }, 4000);
    return () => {
      stop = true;
      clearInterval(t);
    };
  }, [open, txId, onDone]);

  return (
    <>
      <Button
        type="button"
        onClick={() => {
          setLoaded(false);
          setOpen(true);
        }}
        aria-label="Pay with card"
        className="flex min-h-11 w-full items-center justify-center gap-2.5 overflow-hidden rounded-md bg-primary px-4 text-[15px] font-extrabold text-primary-foreground transition hover:bg-primary/90"
      >
        <CreditCard className="size-5 shrink-0" />
        <span>Pay with card</span>
        <span className="ml-1 hidden shrink-0 items-center rounded bg-background px-1 py-0.5 min-[360px]:inline-flex"><CardLogo /></span>
      </Button>
      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) onDone?.();
        }}
      >
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          className="flex h-[min(88dvh,800px)] w-[calc(100vw-1rem)] max-w-[480px] flex-col gap-0 overflow-hidden border-border bg-background p-0 [&>button]:hidden"
        >
          <DialogHeader className="shrink-0 border-b border-border px-5 py-4 text-left">
            <div className="flex items-center justify-between gap-3">
              <div><p className="font-bold text-primary">MOVIE MAX</p><DialogTitle className="text-base">Card payment</DialogTitle></div>
              <Button type="button" variant="ghost" size="icon" aria-label="Close card payment" onClick={() => { setOpen(false); onDone?.(); }}><X /></Button>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="size-3.5" /> Secure payment with Whop</p>
          </DialogHeader>
          {!loaded && <div className="absolute inset-x-0 top-1/2 grid place-items-center"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>}
          <iframe
            title="Secure card checkout"
            src={url}
            onLoad={() => setLoaded(true)}
            allow="payment *; publickey-credentials-get *"
            className="min-h-0 w-full flex-1 border-0 bg-background"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
