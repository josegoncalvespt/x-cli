import Conf from 'conf';

interface StoredConfig {
  apiKey?: string;
  apiSecret?: string;
  accessToken?: string;
  accessSecret?: string;
}

const config = new Conf<StoredConfig>({
  projectName: 'x-cli',
  schema: {
    apiKey: { type: 'string' },
    apiSecret: { type: 'string' },
    accessToken: { type: 'string' },
    accessSecret: { type: 'string' },
  },
});

export function getCredentials() {
  return {
    apiKey: config.get('apiKey'),
    apiSecret: config.get('apiSecret'),
    accessToken: config.get('accessToken'),
    accessSecret: config.get('accessSecret'),
  };
}

export function saveCredentials(
  apiKey: string,
  apiSecret: string,
  accessToken: string,
  accessSecret: string
) {
  config.set('apiKey', apiKey);
  config.set('apiSecret', apiSecret);
  config.set('accessToken', accessToken);
  config.set('accessSecret', accessSecret);
}

export function isLoggedIn(): boolean {
  const creds = getCredentials();
  return !!(creds.apiKey && creds.apiSecret && creds.accessToken && creds.accessSecret);
}

export function clearCredentials() {
  config.clear();
}
