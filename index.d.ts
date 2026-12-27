export interface Bank {
  /** The bank's code: Ghana's sort code, e.g. "040100". */
  code: string;
  name: string;
  /** The name people say: "GCB", "Fidelity". */
  short: string;
  category: "bank" | "savings_and_loans" | "rural_bank_apex";
  website: string | null;
  /** Path in this repo, or null when there is no logo yet. */
  logo: string | null;
}

export interface MomoNetwork {
  id: string;
  name: string;
  wallet: string;
  /** Paystack's bank code for the network, for account-name lookups. */
  paystack: string;
  /** Brand colour and text colour for a tile when there is no logo. */
  colour: string;
  text: string;
  initials: string;
  logo: string | null;
}

export interface Catalog {
  version: number;
  countries: Record<string, { name: string; banks: Bank[]; momo: MomoNetwork[] }>;
}

export declare const CDN: string;
export declare const catalog: Catalog;
export declare function banksOf(country?: string): Bank[];
export declare function momoOf(country?: string): MomoNetwork[];
export declare function bankLogoUrl(code: string, country?: string): string | null;
export declare function momoLogoUrl(id: string, country?: string): string | null;
