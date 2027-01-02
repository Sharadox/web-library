/** A deployment's target and branch. */
export interface VercelDeployment {
  /** `production`, `preview`, or `development` for anything else (a local server), never production by mistake. */
  target: "production" | "preview" | "development";
  /** The git branch it was built from (`index`, `development`, `<feature>.development`), or empty. */
  branch: string;
}

const TARGETS = new Set(["production", "preview"]);

/**
 * Which deployment this is, the one way every site and library reads it: the target from `VERCEL_TARGET_ENV` (Vercel
 * sets it at build and at run time), else `VERCEL_ENV`, and the branch from `VERCEL_GIT_COMMIT_REF`. A local test
 * server given a build's target and branch (the shared Playwright configuration does, from `.vercel/build.json`) then
 * renders on request the same addresses the build's prerendered pages carry, with none of the markers (`VERCEL`,
 * `VERCEL_ENV`, `VERCEL_URL`) that keep test routes closed.
 *
 * @example
 * vercelDeployment(process.env); // { target: "preview", branch: "menu.development" } on that branch's preview
 */
export function vercelDeployment(environment: Record<string, string | undefined> = process.env): VercelDeployment {
  const value = environment.VERCEL_TARGET_ENV || environment.VERCEL_ENV || "";
  return {
    target: TARGETS.has(value) ? (value as VercelDeployment["target"]) : "development",
    branch: environment.VERCEL_GIT_COMMIT_REF ?? "",
  };
}
