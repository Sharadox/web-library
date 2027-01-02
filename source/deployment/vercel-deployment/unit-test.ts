import { expect, test } from "vitest";
import { vercelDeployment } from "@sharadox/web-library/deployment/vercel-deployment";

test("a deployment's target and branch, as Vercel sets them at build and at run time", () => {
  expect(vercelDeployment({ VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "menu.development" })).toEqual({
    target: "preview",
    branch: "menu.development",
  });
  expect(vercelDeployment({ VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "index" })).toEqual({
    target: "production",
    branch: "index",
  });
});

test("VERCEL_TARGET_ENV comes first: a local test server takes a build's target from it, with no Vercel marker set", () => {
  // The test routes stay closed wherever VERCEL, VERCEL_ENV or VERCEL_URL is set; VERCEL_TARGET_ENV is none of them.
  expect(vercelDeployment({ VERCEL_TARGET_ENV: "preview", VERCEL_GIT_COMMIT_REF: "menu.development" })).toEqual({
    target: "preview",
    branch: "menu.development",
  });
  expect(vercelDeployment({ VERCEL_TARGET_ENV: "production", VERCEL_ENV: "preview" }).target).toBe("production");
});

test("anything else is development, never production by mistake; no branch is an empty one", () => {
  expect(vercelDeployment({})).toEqual({ target: "development", branch: "" });
  expect(vercelDeployment({ VERCEL_TARGET_ENV: "staging", VERCEL_ENV: "prod" }).target).toBe("development");
  expect(vercelDeployment({ VERCEL_TARGET_ENV: "", VERCEL_ENV: "preview" }).target).toBe("preview");
});

test("reads the process's own variables by default", () => {
  expect(vercelDeployment()).toEqual(vercelDeployment(process.env));
});
