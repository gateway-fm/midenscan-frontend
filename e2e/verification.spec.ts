import { expect, test, type Page } from "@playwright/test";

import { E2E, findPrivateAccount, findPublicNote, verifierParams } from "./fixtures";

// Details pages keep the selected tab in React state, so tabs are switched by
// clicking the desktop tab bar.
async function openTab(page: Page, name: string) {
  await page
    .locator('nav[aria-label="Tabs"] div')
    .filter({ hasText: new RegExp(`^${name}$`) })
    .first()
    .click();
}

test.describe("account with a verified custom component", () => {
  test("overview shows the verification row instead of a verified name", async ({ page }) => {
    await page.goto(`/account/${E2E.account}`);

    const row = page.getByTestId("account-verification");
    await expect(row).toBeVisible();
    const badge = row.getByTestId("verification-status");
    await expect(badge).toHaveAttribute("data-status", "PARTIAL");
    await expect(badge).toContainText("5/7");
    await expect(row).toContainText("Basic Wallet");
    await expect(row).toContainText("counter-contract");
    await expect(page.getByText("Verified Name")).toHaveCount(0);
  });

  test("code tab shows components, uncovered digests and the verify link", async ({ page }) => {
    await page.goto(`/account/${E2E.account}`);
    await openTab(page, "Code");

    const summary = page.getByTestId("verification-summary");
    await expect(summary).toBeVisible();
    await expect(summary.getByTestId("verification-status")).toHaveAttribute("data-status", "PARTIAL");
    await expect(summary).toContainText("2 of 7 procedures are not covered");

    const link = summary.getByTestId("verify-resource-link");
    await expect(link).toHaveText(/Verify this account's source/);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
    const params = verifierParams((await link.getAttribute("href")) ?? "");
    expect(params.origin).toBe(E2E.verifierOrigin);
    expect(params.resource).toBe(E2E.accountId);
    expect(params.network).toBe(E2E.networkId);
    expect(params.source).toBe("midenscan");

    const components = page.getByTestId("verified-component");
    await expect(components).toHaveCount(2);
    const standard = components.filter({ hasText: "Basic Wallet" });
    await expect(standard).toHaveAttribute("data-custom", "false");
    await expect(standard).toContainText("Standard Component");
    await expect(standard.getByTestId("procedure-digest")).toHaveCount(3);
    const custom = components.filter({ hasText: "counter-contract" });
    await expect(custom).toHaveAttribute("data-custom", "true");
    await expect(custom).toContainText("Custom Component");
    await expect(custom).toContainText("Account Component");
    await expect(custom).toContainText(/via web verifier/);
    await expect(custom).toContainText("Package Digest");
    await expect(custom.getByTestId("procedure-digest")).toHaveCount(2);

    const unverified = page.getByTestId("unverified-procedures");
    await expect(unverified).toContainText("Unverified Procedure Digests");
    await expect(unverified.getByTestId("procedure-digest")).toHaveCount(2);

    // No code display at all: neither the legacy Rust / MASM sources nor the on-chain dump.
    await expect(page.getByRole("button", { name: /^(Rust|MASM)$/ })).toHaveCount(0);
    await expect(page.getByText("Rust Source")).toHaveCount(0);
    await expect(page.getByText("On-chain Code")).toHaveCount(0);
  });
});

test.describe("notes", () => {
  test("verified custom note shows its package without a verify link", async ({ page }) => {
    await page.goto(`/note/${E2E.note}`);
    await openTab(page, "Script");

    const section = page.getByTestId("note-verification");
    await expect(section).toBeVisible();
    await expect(section.getByTestId("verification-status")).toHaveAttribute("data-status", "VERIFIED");
    await expect(section).toContainText("counter-note");
    await expect(section.getByTestId("note-type-label")).toHaveText("Custom Note");
    await expect(section).toContainText("Script Root");
    await expect(section).toContainText("Package Digest");
    await expect(section).toContainText(/via web verifier/);
    await expect(section.getByTestId("verify-resource-link")).toHaveCount(0);
    await expect(page.getByText("On-chain Script")).toHaveCount(0);
  });

  test("standard note is labelled without a verify link", async ({ page }) => {
    const note = await findPublicNote((n) => n.verified_note !== null && !n.verified_note.is_custom);
    test.skip(!note, "no standard public note among the most recent notes");

    await page.goto(`/note/${note!.note_id}`);
    await openTab(page, "Script");

    const section = page.getByTestId("note-verification");
    await expect(section).toBeVisible();
    await expect(section.getByTestId("verification-status")).toHaveAttribute("data-status", "VERIFIED");
    await expect(section.getByTestId("note-type-label")).toHaveText("Standard Note");
    await expect(section).toContainText(note!.verified_note!.name);
    await expect(section.getByTestId("verify-resource-link")).toHaveCount(0);
  });

  test("unverified public note offers the verify link", async ({ page }) => {
    const note = await findPublicNote((n) => n.verified_note === null);
    test.skip(!note, "no unverified public note among the most recent notes");

    await page.goto(`/note/${note!.note_id}`);
    await openTab(page, "Script");

    const section = page.getByTestId("note-verification");
    await expect(section).toBeVisible();
    await expect(section.getByTestId("verification-status")).toHaveAttribute("data-status", "UNVERIFIED");
    await expect(section.getByTestId("note-type-label")).toHaveCount(0);
    const link = section.getByTestId("verify-resource-link");
    await expect(link).toHaveText(/Verify this note's source/);
    const params = verifierParams((await link.getAttribute("href")) ?? "");
    expect(params.origin).toBe(E2E.verifierOrigin);
    expect(params.resource).toBe(note!.note_id);
    expect(params.network).toBe(E2E.networkId);
    expect(params.source).toBe("midenscan");
  });
});

test("private account has neither a verification row nor a code tab", async ({ page }) => {
  const account = await findPrivateAccount();
  test.skip(!account, "no private account among the most recent accounts");

  await page.goto(`/account/${account}`);
  await expect(page.getByText("Account ID", { exact: true })).toBeVisible();

  const tabs = page.locator('nav[aria-label="Tabs"] div');
  await expect(tabs.filter({ hasText: /^Overview$/ })).toHaveCount(1);
  await expect(tabs.filter({ hasText: /^Code$/ })).toHaveCount(0);
  await expect(page.getByTestId("account-verification")).toHaveCount(0);
});
