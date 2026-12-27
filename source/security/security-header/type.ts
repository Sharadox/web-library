/** A response header, as Next.js's `headers()` configuration takes it. */
export interface SecurityHeader {
  key: string;
  value: string;
}

/** What `securityHeaders` lets the site do. */
export interface SecurityHeaderOptions {
  /** Browser features the site itself may use (`publickey-credentials-get` for passkeys); every other one is denied. */
  allowed?: readonly string[];
}
