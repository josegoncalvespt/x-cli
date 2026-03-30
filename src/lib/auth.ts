import { TwitterApi } from 'twitter-api-v2';
import { getCredentials } from './config.js';

export function getClient(): TwitterApi {
  const { apiKey, apiSecret, accessToken, accessSecret } = getCredentials();

  if (!apiKey || !apiSecret || !accessToken || !accessSecret) {
    throw new Error('Not logged in. Run: x-cli login');
  }

  return new TwitterApi({
    appKey: apiKey,
    appSecret: apiSecret,
    accessToken,
    accessSecret,
  });
}
