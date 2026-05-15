import { SettingsFormField } from '@devvit/public-api';

export const SETTINGS_SCHEMA: SettingsFormField[] = [
  {
    type: 'string',
    name: 'backendUrl',
    label: 'Python Backend URL',
    defaultValue: 'https://api.sentinel-moderation.com',
    helpText: 'The endpoint for the Sentinel AI API.'
  },
  {
    type: 'boolean',
    name: 'automationEnabled',
    label: 'Enable Automation Actions',
    defaultValue: false,
    helpText: 'If enabled, the app will automatically remove/flag content based on AI analysis.'
  },
  {
    type: 'boolean',
    name: 'spamDetection',
    label: 'Enable Spam Detection',
    defaultValue: true
  },
  {
    type: 'boolean',
    name: 'toxicityDetection',
    label: 'Enable Toxicity Detection',
    defaultValue: true
  },
  {
    type: 'boolean',
    name: 'autoRemove',
    label: 'Auto-Remove High Risk',
    defaultValue: false,
    helpText: 'Automatically remove posts/comments with a HIGH risk level.'
  },
  {
    type: 'boolean',
    name: 'autoComment',
    label: 'Auto-Comment Warning',
    defaultValue: false,
    helpText: 'Leave a distinguished comment when action is taken.'
  }
];
