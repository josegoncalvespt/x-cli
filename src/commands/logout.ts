import { Command } from 'commander';
import chalk from 'chalk';
import { clearCredentials } from '../lib/config.js';

export const logoutCommand = new Command('logout')
  .description('Log out and clear stored API keys')
  .action(() => {
    clearCredentials();
    console.log(chalk.green('\n  Logged out. API keys cleared.\n'));
  });
