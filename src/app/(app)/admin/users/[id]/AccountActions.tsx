"use client";

import { useActionState, useState } from "react";
import { inputClass } from "@/components/app/Form";
import { deleteUser, resendUserConfirmation, sendUserPasswordReset, type ActionState } from "../../actions";

function Result({ state }: { state: ActionState }) {
  if (!state) return null;
  return (
    <p role="status" className={`text-sm ${state.error ? "text-copper" : "text-ink/75"}`}>
      {state.error ?? state.ok}
    </p>
  );
}

function EmailAction({
  userId,
  label,
  run,
}: {
  userId: string;
  label: string;
  run: (prev: ActionState, f: FormData) => Promise<ActionState>;
}) {
  const [state, action, pending] = useActionState(run, null);
  return (
    <form action={action} className="grid gap-2">
      <input type="hidden" name="userId" value={userId} />
      <button type="submit" disabled={pending} className="btn-outline-dark justify-self-start px-4! py-2.5! text-sm disabled:opacity-60">
        {pending ? "Sending…" : label}
      </button>
      <Result state={state} />
    </form>
  );
}

export function AccountActions({
  userId,
  email,
  verified,
  canDelete,
}: {
  userId: string;
  email: string;
  verified: boolean;
  canDelete: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const [state, action, pending] = useActionState(deleteUser, null);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4">
        <EmailAction userId={userId} label="Send password reset link" run={sendUserPasswordReset} />
        {!verified && <EmailAction userId={userId} label="Resend confirmation link" run={resendUserConfirmation} />}
        <p className="text-xs text-ink/55">Links go only to {email}. You never see or set their password.</p>
      </div>

      {canDelete && (
        <div className="border-t border-line pt-5">
          {!confirming ? (
            <button type="button" onClick={() => setConfirming(true)} className="text-sm font-semibold text-copper underline underline-offset-4">
              Delete this account…
            </button>
          ) : (
            <form action={action} className="grid gap-3 border border-copper bg-copper/5 p-4">
              <input type="hidden" name="userId" value={userId} />
              <p className="text-sm text-ink/80">
                This deletes the account, its email login and all plans and payment records for good. Type <strong>{email}</strong> to
                confirm.
              </p>
              <input name="confirm" autoComplete="off" aria-label="Type the email to confirm" className={inputClass} />
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={pending}
                  className="bg-copper px-4 py-2.5 text-sm font-semibold text-paper hover:bg-ink disabled:opacity-60"
                >
                  {pending ? "Deleting…" : "Delete for good"}
                </button>
                <button type="button" onClick={() => setConfirming(false)} className="px-3 text-sm text-ink/60 underline">
                  Keep it
                </button>
              </div>
              <Result state={state} />
            </form>
          )}
        </div>
      )}
    </div>
  );
}
