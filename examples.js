#!/usr/bin/env node

/**
 * Examples of how to use the TikTok Warmup Bot with different platforms
 * 
 * Run these examples with:
 * node examples.js
 */

const { exec } = require('child_process');
const chalk = require('chalk');

console.log(chalk.magenta.bold('\n♨️ TIKTOK WARMUP BOT - EXAMPLES'));
console.log(chalk.gray('────────────────────────────────────────────\n'));

const examples = [
  {
    title: 'iOS Default Session (30 minutes)',
    command: 'npm start',
    description: 'Run a standard 30-minute warmup session on iOS'
  },
  {
    title: 'Android Default Session (30 minutes)',
    command: 'npm start -- --platform=android',
    description: 'Run a standard 30-minute warmup session on Android'
  },
  {
    title: 'iOS Custom Duration (20 minutes)',
    command: 'npm start -- --duration=20',
    description: 'Run a 20-minute warmup session on iOS'
  },
  {
    title: 'Android Custom Duration (45 minutes)',
    command: 'npm start -- --platform=android --duration=45',
    description: 'Run a 45-minute warmup session on Android'
  },
  {
    title: 'iOS Custom Sequence',
    command: 'npm start -- --sequence=swipeNext,swipeNext,likePost,swipeNext,openComments',
    description: 'Run a custom sequence of actions on iOS (openProfile, openShop, openInbox are disabled by default)'
  },
  {
    title: 'Android Custom Sequence',
    command: 'npm start -- --platform=android --sequence=swipeNext,likePost,openComments',
    description: 'Run a custom sequence of actions on Android (simplified action set)'
  },
  {
    title: 'Quick Test Sequence (iOS)',
    command: 'npm start -- --sequence=swipeNext,likePost,swipeNext',
    description: 'Quick test with just a few actions on iOS'
  },
  {
    title: 'Quick Test Sequence (Android)',
    command: 'npm start -- --platform=android --sequence=swipeNext,likePost,swipeNext',
    description: 'Quick test with just a few actions on Android'
  }
];

examples.forEach((example, index) => {
  console.log(chalk.cyan.bold(`${index + 1}. ${example.title}`));
  console.log(chalk.gray(`   ${example.description}`));
  console.log(chalk.yellow(`   Command: ${example.command}`));
  console.log('');
});

console.log(chalk.green.bold('💡 Tips:'));
console.log(chalk.gray('• iOS supports all actions including profile, shop, and inbox'));
console.log(chalk.gray('• Android uses a simplified action set for better reliability'));
console.log(chalk.gray('• Make sure your device\'s Voice Control is properly configured'));
console.log(chalk.gray('• Keep an eye on the bot to handle any TikTok popups or modals'));
console.log('');

console.log(chalk.blue.bold('🔧 Configuration:'));
console.log(chalk.gray('• Edit config.js to customize action timings and intervals'));
console.log(chalk.gray('• Add new audio files to voice-actions/ios/ or voice-actions/android/'));
console.log(chalk.gray('• Modify action sequences in config.js for different behaviors'));
console.log(''); 