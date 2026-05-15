import { TriggerContext } from '@devvit/public-api';
import { AnalysisResponse } from '../services/api_client.js';

export async function applyDecision(
  itemId: string,
  type: 'post' | 'comment',
  analysis: AnalysisResponse,
  context: TriggerContext
) {
  const automationEnabled = await context.settings.get('automationEnabled');

  if (!automationEnabled) {
    console.log(`Automation disabled. Skipping actions for ${itemId}. Analysis: ${analysis.risk_level}`);
    return;
  }

  const autoRemove = await context.settings.get('autoRemove');
  const autoComment = await context.settings.get('autoComment');

  if (analysis.risk_level === 'HIGH' || analysis.suggested_action === 'REMOVE') {
    if (autoRemove) {
      // In Devvit, it's often safer to use the ID directly if the API supports it, 
      // but tsc says it wants Comment | Post. 
      // We can use context.reddit.remove(itemId) if itemId is the full name or if we fetch it.
      await context.reddit.remove(itemId as any, true);
      console.log(`Auto-removed ${itemId} (Risk: ${analysis.risk_level})`);

      if (autoComment) {
        const warning = `This ${type} was automatically removed by Sentinel due to high risk of rule violations.\n\nReasoning: ${analysis.reasoning}`;
        await context.reddit.submitComment({
          id: itemId as any,
          text: warning
        });
      }
    } else {
      await context.reddit.report(itemId as any, { reason: `Sentinel Flag: HIGH Risk - ${analysis.reasoning}` });
    }
  } else if (analysis.risk_level === 'MEDIUM' || analysis.suggested_action === 'FLAG') {
    await context.reddit.report(itemId as any, { reason: `Sentinel Flag: MEDIUM Risk - ${analysis.reasoning}` });
    console.log(`Flagged ${itemId} (Risk: ${analysis.risk_level})`);
  }
}
