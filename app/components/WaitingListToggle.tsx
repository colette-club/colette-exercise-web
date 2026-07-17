import { useFetcher } from "react-router";
import { Button } from "./Button";

type ActionResult = { ok: true; intent: "join-waiting-list" } | { error: string };

type WaitingListToggleProps = {
  activityId: string;
};

/**
 * The "Join waiting list" call-to-action. Only rendered when the activity is
 * full and the viewer is not registered. After joining, the route loader
 * revalidates and `viewerWaitingListEntry` flips — so the button disappears
 * and the sidebar updates.
 */
export function WaitingListToggle({ activityId }: WaitingListToggleProps) {
  const fetcher = useFetcher<ActionResult>();
  const submitting = fetcher.state !== "idle";
  const error = fetcher.data && "error" in fetcher.data ? fetcher.data.error : null;

  const label = submitting ? "Joining\u2026" : "Join waiting list";

  return (
    <div>
      <fetcher.Form method="post">
        <input type="hidden" name="activityId" value={activityId} />
        <input type="hidden" name="intent" value="join-waiting-list" />
        <Button variant="primary" disabled={submitting} aria-busy={submitting}>
          {label}
        </Button>
      </fetcher.Form>
      {error ? (
        <p className="mt-2 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
