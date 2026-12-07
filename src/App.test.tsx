// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { CAREERS } from "./data/careers";

describe("PathMark App interactive flow", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, "", "/");
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it("shows an error banner when a shared result link is invalid", () => {
    window.history.replaceState({}, "", "/?r=not-valid-base64");
    render(<App />);
    expect(screen.getByRole("alert").textContent).toContain("Shared link problem");
  });

  it("toggles light/dark mode and opens Career Atlas empty state cleanly", () => {
    render(<App />);

    const themeBtn = screen.getByRole("button", { name: "Dark Mode" });
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Light Mode" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Career Atlas" }));
    expect(
      screen.getByRole("heading", { level: 2 }).textContent,
    ).toContain(`All Career Pathways (${CAREERS.length} of ${CAREERS.length})`);

    const search = screen.getByLabelText(/Search by job title/);
    fireEvent.change(search, { target: { value: "zzzzzz" } });
    expect(screen.getByText(/No careers matched/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Reset Search & Filters" }));
    expect(
      screen.getByRole("heading", { level: 2 }).textContent,
    ).toContain(`All Career Pathways (${CAREERS.length} of ${CAREERS.length})`);
  });

  it("completes the 21-step Quick Quest for Ages 10 to 13 in Nigeria through to Results", () => {
    vi.useFakeTimers();
    render(<App />);

    fireEvent.change(screen.getByLabelText(/First name or nickname/), {
      target: { value: "Tobi" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Ages 10 to 13/ }));
    fireEvent.click(screen.getByRole("button", { name: /^Nigeria/ }));
    fireEvent.click(screen.getByRole("button", { name: /Quick Quest/ }));
    fireEvent.click(screen.getByRole("button", { name: "Begin Chapter 01" }));

    // Chapter 01: 5 spectrum items
    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getByRole("button", { name: /^4:/ }));
      fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    }

    // Checkpoint 01 -> 02
    expect(screen.getByText("Take a 10-second breather")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start Chapter 02" }));

    // Chapter 02: 4 choice items
    for (let i = 0; i < 4; i++) {
      const optionBtns = screen.getAllByRole("button").filter((b) =>
        b.classList.contains("option-btn"),
      );
      fireEvent.click(optionBtns[0]);
      fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    }

    // Checkpoint 02 -> 03
    fireEvent.click(screen.getByRole("button", { name: "Start Chapter 03" }));

    // Chapter 03: 3 pattern matrix items
    for (let i = 0; i < 3; i++) {
      const patBtns = screen.getAllByRole("button").filter((b) =>
        b.classList.contains("pattern-option-btn"),
      );
      fireEvent.click(patBtns[1]);
      fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    }

    // Checkpoint 03 -> 04
    fireEvent.click(screen.getByRole("button", { name: "Start Chapter 04" }));

    // Chapter 04: 4 verbal/quantitative items (verify Nigeria currency localization)
    for (let i = 0; i < 4; i++) {
      if (i === 1) {
        expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("₦3,500");
      }
      const optionBtns = screen.getAllByRole("button").filter((b) =>
        b.classList.contains("option-btn"),
      );
      fireEvent.click(optionBtns[1]);
      fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    }

    // Checkpoint 04 -> 05
    fireEvent.click(screen.getByRole("button", { name: "Start Chapter 05" }));

    // Chapter 05: 2 Memory Sprint rounds (Ages 10-13: 3 steps then 4 steps)
    // Round 1: [0, 4, 7] -> tile buttons 1, 5, 8
    fireEvent.click(screen.getByRole("button", { name: /Play Signal \(3 steps\)/ }));
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 1/ }));
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 5/ }));
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 8/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    // Round 2: [2, 5, 3, 8] -> tile buttons 3, 6, 4, 9
    fireEvent.click(screen.getByRole("button", { name: /Play Signal \(4 steps\)/ }));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 3/ }));
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 6/ }));
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 4/ }));
    fireEvent.click(screen.getByRole("button", { name: /Grid tile 9/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    // Checkpoint 05 -> 06
    fireEvent.click(screen.getByRole("button", { name: "Start Chapter 06" }));

    // Chapter 06: token budget + work environment
    fireEvent.click(screen.getByRole("button", { name: "Confirm Balanced Split (2 each)" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    const envBtns = screen.getAllByRole("button").filter((b) =>
      b.classList.contains("option-btn"),
    );
    fireEvent.click(envBtns[0]);
    fireEvent.click(screen.getByRole("button", { name: "View Career Matches" }));

    // Results screen verified
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "Tobi's Career & Strengths Profile",
    );
    expect(screen.getByText("Top 5 Career Matches")).toBeTruthy();

    // Switch UK Pathway tab on first career card
    const ukTabs = screen.getAllByRole("tab", { name: "UK Pathway" });
    fireEvent.click(ukTabs[0]);
    expect(ukTabs[0].getAttribute("aria-selected")).toBe("true");
  });
});
