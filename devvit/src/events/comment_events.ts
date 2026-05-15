import { CommentSubmit, CommentUpdate, TriggerContext } from '@devvit/public-api';
import { analyzeContent } from '../services/api_client.js';
import { applyDecision } from '../automation/decision_engine.js';
import { storeLog } from '../storage/redis_store.js';

export async function handleCommentCreated(event: any, context: TriggerContext) {
  if (!event.comment || !event.author) return;

  const user = await context.reddit.getUserById(event.author.id);
  if (!user) return;
  
  const payload = {
    body: event.comment.body,
    author: user.username,
    karma: user.commentKarma + user.linkKarma,
    account_age_days: Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))
  };

  const analysis = await analyzeContent('comment', payload, context);
  
  if (analysis) {
    await applyDecision(event.comment.id, 'comment', analysis, context);
    await storeLog(event.comment.id, analysis, context);
  }
}

export async function handleCommentEdited(event: any, context: TriggerContext) {
  if (!event.comment || !event.author) return;

  const user = await context.reddit.getUserById(event.author.id);
  if (!user) return;
  
  const payload = {
    body: event.comment.body,
    author: user.username,
    karma: user.commentKarma + user.linkKarma,
    account_age_days: Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))
  };

  const analysis = await analyzeContent('comment', payload, context);
  
  if (analysis) {
    await applyDecision(event.comment.id, 'comment', analysis, context);
    await storeLog(event.comment.id, analysis, context);
  }
}
