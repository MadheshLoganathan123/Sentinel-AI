import { TriggerContext } from '@devvit/public-api';
import { AnalysisResponse } from '../services/api_client.js';

export async function storeLog(
  itemId: string,
  analysis: AnalysisResponse,
  context: TriggerContext
) {
  const logKey = `sentinel:log:${itemId}`;
  const logData = {
    timestamp: new Date().toISOString(),
    risk_score: analysis.risk_score,
    risk_level: analysis.risk_level,
    action_suggested: analysis.suggested_action
  };

  try {
    await context.redis.set(logKey, JSON.stringify(logData));
    
    // Also store a reference in a sorted set for recent logs (score = timestamp)
    await context.redis.zAdd('sentinel:logs:recent', {
      member: itemId,
      score: Date.now()
    });
    
  } catch (err) {
    console.error('Failed to store Sentinel log in Redis', err);
  }
}
