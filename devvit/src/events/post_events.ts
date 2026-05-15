import { PostSubmit, PostUpdate, TriggerContext } from '@devvit/public-api';
import { analyzeContent } from '../services/api_client.js';
import { applyDecision } from '../automation/decision_engine.js';
import { storeLog } from '../storage/redis_store.js';

export async function handlePostCreated(event: any, context: TriggerContext) {
  if (!event.post || !event.author) return;

  const user = await context.reddit.getUserById(event.author.id);
  if (!user) return;
  
  const payload = {
    title: event.post.title,
    body: event.post.selftext || '',
    author: user.username,
    karma: user.commentKarma + user.linkKarma,
    account_age_days: Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))
  };

  const analysis = await analyzeContent('post', payload, context);
  
  if (analysis) {
    await applyDecision(event.post.id, 'post', analysis, context);
    await storeLog(event.post.id, analysis, context);
  }
}

export async function handlePostEdited(event: any, context: TriggerContext) {
  if (!event.post || !event.author) return;

  const user = await context.reddit.getUserById(event.author.id);
  if (!user) return;
  
  const payload = {
    title: event.post.title,
    body: event.post.selftext || '',
    author: user.username,
    karma: user.commentKarma + user.linkKarma,
    account_age_days: Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))
  };

  const analysis = await analyzeContent('post', payload, context);
  
  if (analysis) {
    await applyDecision(event.post.id, 'post', analysis, context);
    await storeLog(event.post.id, analysis, context);
  }
}
