import { Command } from 'commander';
import chalk from 'chalk';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { saveCredentials, isLoggedIn } from '../lib/config.js';
import { getClient } from '../lib/auth.js';

async function prompt(question: string): Promise<string> {
  const rl = createInterface({ input: stdin, output: stdout });

  rl.on('SIGINT', () => {
    rl.close();
    console.log(chalk.dim('\n\n  Cancelled.'));
    process.exit(0);
  });

  const answer = await rl.question(question);
  rl.close();
  return answer.trim();
}

export const loginCommand = new Command('login')
  .description('Authenticate with your Twitter/X account')
  .action(async () => {
    console.log(chalk.bold('\n  Welcome to x-cli!\n'));

    if (isLoggedIn()) {
      try {
        const client = getClient();
        const { data: me } = await client.v2.me();
        console.log(chalk.green(`  Already logged in as @${me.username}\n`));
        return;
      } catch {
        console.log(chalk.dim('  Saved credentials are invalid. Let\'s re-authenticate.\n'));
      }
    }

    console.log('  Setup:\n');
    console.log(`  1. Go to ${chalk.cyan('https://console.x.com')}`);
    console.log('  2. Activate Pay-as-you-go (min $5 credit)');
    console.log('  3. Click your app → "Keys and tokens"');
    console.log('  4. Copy the 4 values below\n');
    console.log(chalk.dim('  Press Ctrl+C to cancel.\n'));

    console.log(chalk.dim('  ── Consumer Keys ──'));
    const apiKey = await prompt('  API Key: ');
    const apiSecret = await prompt('  API Key Secret: ');

    console.log('');
    console.log(chalk.dim('  ── Authentication Tokens ──'));
    const accessToken = await prompt('  Access Token: ');
    const accessSecret = await prompt('  Access Token Secret: ');

    if (!apiKey || !apiSecret || !accessToken || !accessSecret) {
      console.log(chalk.red('\n  All 4 keys are required.\n'));
      process.exit(1);
    }

    // Save first, then verify
    saveCredentials(apiKey, apiSecret, accessToken, accessSecret);

    console.log(chalk.dim('\n  Verifying credentials...'));

    try {
      const client = getClient();
      const { data: me } = await client.v2.me();
      console.log(chalk.green(`\n  Logged in as @${me.username}\n`));
    } catch (error: unknown) {
      console.log(chalk.red('\n  Could not verify credentials.\n'));
      if (error && typeof error === 'object') {
        const err = error as Record<string, unknown>;
        if (err.code === 403) {
          console.log(chalk.yellow('  403 Forbidden — make sure you have activated'));
          console.log(chalk.yellow('  Pay-as-you-go credits at https://console.x.com\n'));
        } else if (err.data) {
          console.log(chalk.dim(`  ${JSON.stringify(err.data)}\n`));
        } else if (err.message) {
          console.log(chalk.dim(`  ${err.message}\n`));
        }
      }
      process.exit(1);
    }
  });
