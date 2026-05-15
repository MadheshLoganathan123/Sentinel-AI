import { TriggerContext } from '@devvit/public-api';

export interface AnalysisResponse {
  risk_score: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  toxicity_score: number;
  spam_score: number;
  triggered_rules: { id: string; name: string; action: string }[];
  suggested_action: string;
  reasoning: string;
}

export async function analyzeContent(
  type: 'post' | 'comment',
  payload: any,
  context: TriggerContext
): Promise<AnalysisResponse | null> {
  const backendUrl = await context.settings.get('backendUrl');
  if (!backendUrl) {
    console.error('Sentinel Backend URL not configured.');
    return null;
  }

  const endpoint = type === 'post' ? '/api/v1/analyze/post' : '/api/v1/analyze/comment';
  
  try {
    const response = await fetch(`${backendUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      console.error(`AI Analysis API failed: ${response.statusText}`);
      return null;
    }

    return await response.json() as AnalysisResponse;
  } catch (error) {
    console.error('Error connecting to Sentinel API:', error);
    return null;
  }
}
