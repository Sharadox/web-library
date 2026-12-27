/** What a page's Content-Security-Policy allows beyond the site itself. */
export interface ContentSecurityPolicyOptions {
  /** This response's nonce (`createNonce`): only scripts and style elements carrying it run. */
  nonce: string;
  /** Other origins the page may read from (`fetch`), each `https://host`: a sign-in site's session routes, for example. */
  connect?: readonly string[];
  /** Other origins pictures may come from: a sign-in site's profile pictures, for example. */
  image?: readonly string[];
  /** Other origins forms may send to. */
  form?: readonly string[];
  /** The local development server: evaluating code allowed (React's debugging), and no upgrade to https. */
  development?: boolean;
  /**
   * Allow the Vercel Toolbar (Vercel's documented sources; style elements by `'unsafe-inline'` instead of the nonce).
   * For preview deployments only, never production. Default false: the policy stays strict.
   */
  vercelToolbar?: boolean;
}
