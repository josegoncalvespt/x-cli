#!/usr/bin/env node

process.on('SIGINT', () => {
  console.log('');
  process.exit(0);
});

import { Command } from 'commander';
import { loginCommand } from './commands/login.js';
import { logoutCommand } from './commands/logout.js';
import { postCommand } from './commands/post.js';
import { isLoggedIn } from './lib/config.js';

const program = new Command();

program
  .name('x-cli')
  .description('Twitter/X from your terminal')
  .version('0.1.0');

program.addCommand(loginCommand);
program.addCommand(logoutCommand);
program.addCommand(postCommand);

// Default: if no command given, login or post
program.action(async () => {
  if (isLoggedIn()) {
    await program.parseAsync(['post'], { from: 'user' });
  } else {
    await program.parseAsync(['login'], { from: 'user' });
  }
});

program.parse();
