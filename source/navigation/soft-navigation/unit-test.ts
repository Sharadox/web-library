import { afterEach, expect, test, vi } from "vitest";
import {
  beginSoftNavigation,
  endSoftNavigationDocument,
  isSoftNavigation,
  markSoftNavigationDocument,
  SOFT_NAVIGATION_ATTRIBUTE,
} from "@sharadox/web-library/navigation/soft-navigation";

afterEach(() => vi.useRealTimers());

test("before any soft navigation, the clock isn't read (a prerender with Cache Components refuses it)", () => {
  delete (globalThis as Record<symbol, unknown>)[Symbol.for("@sharadox/web-library/soft-navigation")];
  const now = vi.spyOn(Date, "now");
  expect(isSoftNavigation()).toBe(false);
  expect(now).not.toHaveBeenCalled();
  now.mockRestore();
});

test("a soft navigation lasts its window, then ends", () => {
  vi.useFakeTimers({ now: 1000 });
  expect(isSoftNavigation()).toBe(false);
  beginSoftNavigation(500);
  expect(isSoftNavigation()).toBe(true);
  vi.setSystemTime(1600);
  expect(isSoftNavigation()).toBe(false);
  beginSoftNavigation();
  vi.setSystemTime(3500);
  expect(isSoftNavigation()).toBe(true);
});

test("marks the document for CSS, and does nothing outside a browser", () => {
  markSoftNavigationDocument();
  endSoftNavigationDocument();
  const setAttribute = vi.fn();
  const removeAttribute = vi.fn();
  vi.stubGlobal("document", { documentElement: { setAttribute, removeAttribute } });
  markSoftNavigationDocument();
  expect(setAttribute).toHaveBeenCalledWith(SOFT_NAVIGATION_ATTRIBUTE, "");
  endSoftNavigationDocument();
  expect(removeAttribute).toHaveBeenCalledWith(SOFT_NAVIGATION_ATTRIBUTE);
  vi.unstubAllGlobals();
});
