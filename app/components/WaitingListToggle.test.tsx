import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { WaitingListToggle } from "./WaitingListToggle";

function renderToggle() {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => <WaitingListToggle activityId="a1" />,
      action: () => ({ ok: true, intent: "join-waiting-list" }),
    },
  ]);

  render(<Stub initialEntries={["/"]} />);
}

test("shows 'Join waiting list' by default", () => {
  renderToggle();

  expect(screen.getByRole("button").textContent).toBe("Join waiting list");
});

test("the button is not disabled by default", () => {
  renderToggle();

  expect(screen.getByRole("button").hasAttribute("disabled")).toBe(false);
});

test("sends the join-waiting-list intent to the server", () => {
  renderToggle();

  const form = document.querySelector("form");
  const intentInput = form?.querySelector('input[name="intent"]') as HTMLInputElement;
  const activityInput = form?.querySelector('input[name="activityId"]') as HTMLInputElement;

  expect(intentInput?.value).toBe("join-waiting-list");
  expect(activityInput?.value).toBe("a1");
});
