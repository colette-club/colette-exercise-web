import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import Activity from "./activity";

const activity = {
  id: "a1",
  title: "Open Pottery",
  slug: "open-pottery",
  description: "Throw a bowl on the wheel.",
  startsAt: "2099-06-11T09:00:00Z",
  maxAttendees: 10,
  attendanceCount: 2,
  viewerIsRegistered: true,
  creator: { id: "u0", name: "Olivia" },
  participants: [
    { id: "u1", name: "Alice" },
    { id: "u2", name: "Bob" },
  ],
};

function renderDetail() {
  const Stub = createRoutesStub([
    {
      path: "/activities/:slug",
      Component: Activity,
      loader: () => ({ activity, signedIn: true }),
      action: () => ({ ok: true, intent: "unregister" }),
    },
  ]);

  render(<Stub initialEntries={["/activities/open-pottery"]} />);
}

test("shows the description and the list of registered participants", async () => {
  renderDetail();

  expect(await screen.findByRole("heading", { name: "Open Pottery", level: 1 })).toBeTruthy();
  expect(screen.getByText("Throw a bowl on the wheel.")).toBeTruthy();
  expect(screen.getByText("Alice")).toBeTruthy();
  expect(screen.getByText("Bob")).toBeTruthy();
});

test("flips the CTA to Deregister and shows the badge when the viewer is registered", async () => {
  renderDetail();

  expect(await screen.findByRole("button", { name: "Deregister" })).toBeTruthy();
  expect(screen.getByText(/You.?re registered/i)).toBeTruthy();
});

test("shows 'Join waiting list' when the activity is full and the viewer is not registered", async () => {
  const fullActivity = {
    ...activity,
    attendanceCount: 10,
    maxAttendees: 10,
    viewerIsRegistered: false,
    viewerWaitingListEntry: null,
  };

  const Stub = createRoutesStub([
    {
      path: "/activities/:slug",
      Component: Activity,
      loader: () => ({ activity: fullActivity, signedIn: true }),
      action: () => ({ ok: true, intent: "join-waiting-list" }),
    },
  ]);

  render(<Stub initialEntries={["/activities/open-pottery"]} />);

  expect(await screen.findByRole("button", { name: "Join waiting list" })).toBeTruthy();
  expect(screen.getByText(/no spots left/i)).toBeTruthy();
});

test("shows waiting list badge when the viewer is on the waiting list", async () => {
  const fullActivity = {
    ...activity,
    attendanceCount: 10,
    maxAttendees: 10,
    viewerIsRegistered: false,
    viewerWaitingListEntry: { id: "wl1" },
  };

  const Stub = createRoutesStub([
    {
      path: "/activities/:slug",
      Component: Activity,
      loader: () => ({ activity: fullActivity, signedIn: true }),
      action: () => ({ ok: true, intent: "unregister" }),
    },
  ]);

  render(<Stub initialEntries={["/activities/open-pottery"]} />);

  expect(await screen.findByText(/on the waiting list/i)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Join waiting list" })).toBeNull();
});
