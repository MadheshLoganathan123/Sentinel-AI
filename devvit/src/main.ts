import { Devvit } from '@devvit/public-api';
import { handlePostCreated, handlePostEdited } from './events/post_events.js';
import { handleCommentCreated, handleCommentEdited } from './events/comment_events.js';
import { SETTINGS_SCHEMA } from './storage/settings.js';

Devvit.configure({
  redditAPI: true,
  redis: true,
  http: true
});

// Configure App Settings
Devvit.addSettings(SETTINGS_SCHEMA);

// Event Triggers
Devvit.addTrigger({
  event: 'PostSubmit',
  onEvent: handlePostCreated
});

Devvit.addTrigger({
  event: 'PostUpdate',
  onEvent: handlePostEdited
});

Devvit.addTrigger({
  event: 'CommentSubmit',
  onEvent: handleCommentCreated
});

Devvit.addTrigger({
  event: 'CommentUpdate',
  onEvent: handleCommentEdited
});

export default Devvit;
