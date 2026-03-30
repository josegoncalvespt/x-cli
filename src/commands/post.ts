import { Command } from 'commander';
import chalk from 'chalk';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { getClient } from '../lib/auth.js';

export const postCommand = new Command('post')
  .description('Post a tweet')
  .argument('[text...]', 'Tweet text (or omit to type interactively)')
  .action(async (textParts: string[]) => {
    let text = textParts.join(' ').trim();

    if (!text) {
      const rl = createInterface({ input: stdin, output: stdout });
      rl.on('SIGINT', () => {
        rl.close();
        console.log(chalk.dim('\n\n  Cancelled.'));
        process.exit(0);
      });
      text = (await rl.question(chalk.dim('\n  What\'s happening?\n\n  '))).trim();
      rl.close();
    }

    if (!text) {
      console.log(chalk.red('\n  Tweet cannot be empty.\n'));
      process.exit(1);
    }

    const suffix = '\n\nposted from x-cli';
    const fullText = text + suffix;

    if (fullText.length > 280) {
      console.log(chalk.red(`\n  Tweet too long (${fullText.length}/280 characters).\n`));
      process.exit(1);
    }

    try {
      const client = getClient();
      const { data } = await client.v2.tweet(fullText);
      console.log(chalk.green(`\n  Posted!`));
      console.log(chalk.dim(`  https://x.com/i/status/${data.id}\n`));
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error) {
        const apiError = error as { code: number; message?: string };
        if (apiError.code === 403) {
          console.error(chalk.red('\n  Cannot post. Check your API access.\n'));
        } else {
          console.error(chalk.red(`\n  Error (${apiError.code}): ${apiError.message || 'Unknown'}\n`));
        }
      } else if (error instanceof Error) {
        console.error(chalk.red(`\n  ${error.message}\n`));
      }
      process.exit(1);
    }
  });
