import { ToolInput, CompanyProfile, AuditResult } from '@/types';

/**
 * Analyzes AI tool spend and generates optimization recommendations
 */
export function auditEngine(
  tools: ToolInput[],
  profile: CompanyProfile
): AuditResult[] {
  const results: AuditResult[] = [];

  for (const tool of tools) {
    // ChatGPT specific logic
    if (tool.toolName === 'ChatGPT') {
      // If on Team plan but team size is less than 2, recommend downgrade to Plus
      if (tool.currentPlan === 'Team' && profile.teamSize < 2) {
        const currentCost = 25 * tool.numberOfSeats;
        const recommendedCost = 20 * tool.numberOfSeats;
        const savings = currentCost - recommendedCost;

        results.push({
          toolName: tool.toolName,
          recommendedAction: 'Downgrade from Team to Plus plan',
          estimatedSavings: savings,
          reasoning: `Team plan requires minimum 2 users and costs $25/user/month. Since your team has ${profile.teamSize} user(s), you can save $${savings}/month by switching to the Plus plan at $20/user/month.`,
        });
      }

      // If on Team plan with exactly 2 users, it's borderline - suggest evaluation
      if (tool.currentPlan === 'Team' && profile.teamSize === 2) {
        results.push({
          toolName: tool.toolName,
          recommendedAction: 'Consider downgrading to Plus plan',
          estimatedSavings: 10,
          reasoning: `With only 2 users, Team plan ($25/user) vs Plus plan ($20/user) costs $10/month more. Team plan offers collaboration features - evaluate if they're worth the premium.`,
        });
      }

      // If on Free plan but spending money, something is inconsistent
      if (tool.currentPlan === 'Free' && tool.monthlySpend > 0) {
        results.push({
          toolName: tool.toolName,
          recommendedAction: 'Verify plan configuration',
          estimatedSavings: 0,
          reasoning: `You've indicated a Free plan but reported $${tool.monthlySpend}/month spend. Please verify your current plan selection.`,
        });
      }
    }

    // Placeholder for future tool-specific logic
    // Additional audit rules will be added here for other tools
  }

  return results;
}
