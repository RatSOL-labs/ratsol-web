/** Where the site is served. Set NEXT_PUBLIC_SITE_URL when deploying, so links in metadata are absolute. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const GITHUB_ORG = "https://github.com/RatSOL-labs";

export const X_URL = "https://x.com/RatSOL_dev";

/** The address shown in the support banner and on the Support page. Placeholder: replace it with the full address before deploying. */
export const SUPPORT_ADDRESS = "0x.....";

/** Where that address links. Until the token exists, Etherscan's home page; then the page where it can be bought. */
export const SUPPORT_URL = "https://etherscan.io/";

/** The release the site describes, without its patch number. */
export const RELEASE = "beta 0.1";

/** The tag of ratsol-examples that goes with that release. The docs name it too, where they clone the examples and link to them. */
export const EXAMPLES_TAG = "v0.1.0";

export const SITE_TITLE = "RatSOL: Solidity, with a proof attached";
export const SITE_DESCRIPTION =
  "RatSOL proves that the Yul solc produces from a Solidity contract meets its specification, and reports PROVED only when the Lean 4 kernel accepts the proof. In public beta.";
