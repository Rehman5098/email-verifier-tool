
export type VerificationStatus = 'Valid' | 'Invalid' | 'Unverifiable';

export interface EmailResult {
  email: string;
  status: VerificationStatus;
  domain: string;
}

export interface User {
    email: string;
}

export interface PricingPlan {
    credits: number;
    pkr: number;
    usd: number;
    featured: boolean;
}
