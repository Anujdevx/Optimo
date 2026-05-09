/**
 * Represents a single AI tool's usage and spend information
 */
export interface ToolInput {
  toolName: string;
  currentPlan: string;
  monthlySpend: number;
  numberOfSeats: number;
}

/**
 * Represents the company's profile and usage context
 */
export interface CompanyProfile {
  teamSize: number;
  primaryUseCase: 'coding' | 'writing' | 'data' | 'research' | 'mixed';
}

/**
 * Represents the result of an audit for a specific tool
 */
export interface AuditResult {
  toolName: string;
  recommendedAction: string;
  estimatedSavings: number;
  reasoning: string;
}
