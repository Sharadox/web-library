import { expect, test } from "vitest";
import { isLoopbackRequest } from "@sharadox/web-library/request/loopback-request";

const from = (address?: string) => new Headers(address === undefined ? {} : { "x-forwarded-for": address });

test("a request from this machine's own address, as Next.js records the connection's remote address", () => {
  for (const address of ["127.0.0.1", "127.8.9.10", "::1", "::ffff:127.0.0.1", " 127.0.0.1 "])
    expect(isLoopbackRequest(from(address)), address).toBe(true);
});

test("anything else: another machine, a proxy chain, no address at all", () => {
  for (const address of [
    "203.0.113.7",
    "10.0.0.1",
    "::ffff:203.0.113.7",
    "127.0.0.1, 203.0.113.7",
    "localhost",
    "",
    "128.0.0.1",
  ])
    expect(isLoopbackRequest(from(address)), address).toBe(false);
  expect(isLoopbackRequest(from())).toBe(false);
});

test("the Host header never counts (it names whatever the client writes)", () => {
  expect(isLoopbackRequest(new Headers({ host: "localhost:3210", "x-forwarded-for": "203.0.113.7" }))).toBe(false);
});
