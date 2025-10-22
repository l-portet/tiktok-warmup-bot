const path = require('path');
const { exec } = require('child_process');
const chalk = require('chalk');
const ora = require('ora');
const Table = require('cli-table3');
const { PLATFORM_ACTIONS } = require('./config');

const args = process.argv.slice(2);
const sequenceArg = args.find((arg) => arg.startsWith('--sequence='));
const durationArg = args.find((arg) => arg.startsWith('--duration='));
const platformArg = args.find((arg) => arg.startsWith('--platform='));
const duration = durationArg ? parseInt(durationArg.split('=')[1]) : 30;
const sequence = sequenceArg ? sequenceArg.split('=')[1].split(',') : null;
const platform = platformArg ? platformArg.split('=')[1].toLowerCase() : 'ios';

// Validate platform
if (!['ios', 'android'].includes(platform)) {
  console.error(chalk.red('Error: Platform must be either "ios" or "android"'));
  process.exit(1);
}



const VOICE_ACTIONS = PLATFORM_ACTIONS[platform];

const TOTAL_SESSION_MS = duration * 60 * 1000;
const VOICE_DIR = path.join(__dirname, 'voice-actions', platform);

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

// Modified play function to handle multiple audio files with optional delays
const play = async (audioFiles, audioDelays = null) => {
  if (!audioDelays) {
    // Play all audio files concurrently (original behavior)
    const playPromises = audioFiles.map(fileName => {
      const filePath = path.join(VOICE_DIR, fileName);
      return new Promise((resolve) => {
        exec(`afplay "${filePath}"`, (error) => {
          if (error) {
            console.warn(chalk.yellow(`Warning: Could not play ${fileName}: ${error.message}`));
          }
          resolve();
        });
      });
    });
    
    await Promise.all(playPromises);
  } else {
    // Play audio files sequentially with delays
    for (let i = 0; i < audioFiles.length; i++) {
      const fileName = audioFiles[i];
      const delay = audioDelays[i] || 0;
      
      if (delay > 0) {
        await wait(delay);
      }
      
      const filePath = path.join(VOICE_DIR, fileName);
      await new Promise((resolve) => {
        exec(`afplay "${filePath}"`, (error) => {
          if (error) {
            console.warn(chalk.yellow(`Warning: Could not play ${fileName}: ${error.message}`));
          }
          resolve();
        });
      });
    }
  }
};

const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateThresholds = (swipeCount) => {
  const thresholds = {};
  for (const [key, action] of Object.entries(VOICE_ACTIONS)) {
    // Skip disabled actions and actions without intervals
    if (action.minInterval && action.maxInterval && action.enabled !== false) {
      thresholds[key] =
        swipeCount + random(action.minInterval, action.maxInterval);
    }
  }
  return thresholds;
};

const stats = {
  swipeNext: 0,
  likePost: 0,
  swipePrevious: 0,
  finalAction: 0,
};

const renderTable = () => {
  const table = new Table({
    head: [chalk.bold('Action'), 'Count'],
    colWidths: [20, 10],
  });

  for (const [actionKey, count] of Object.entries(stats)) {
    const emoji = VOICE_ACTIONS[actionKey]?.emoji || '';
    table.push([`${emoji} ${chalk.cyan(actionKey)}`, chalk.green(count)]);
  }

  console.log(table.toString());
};

const perform = async (actionKey, swipeCount, spinner) => {
  const action = VOICE_ACTIONS[actionKey];
  stats[actionKey] += 1;

  spinner.stop();
  console.log(
    `${chalk.gray(`[${new Date().toLocaleTimeString()}]`)} ${chalk.yellow(
      action.emoji,
    )} ${chalk.bold(actionKey.toUpperCase())} ${chalk.gray(
      `(Swipe #${swipeCount})`,
    )} ${chalk.gray(`[${platform.toUpperCase()}]`)}`,
  );



  await play(action.audioFiles, action.audioDelays);
  const totalWait = action.duration + random(1000, 4000);

  let elapsed = 0;
  spinner.text = `${chalk.blue(
    '⏱',
  )} ${new Date().toLocaleTimeString()} | ${chalk.gray(
    'Swipes:',
  )} ${chalk.green(swipeCount)} | ${chalk.gray('Pause')} ${chalk.yellow(
    `${totalWait}ms`,
  )}`;
  spinner.start();

  while (elapsed < totalWait) {
    await wait(100);
    elapsed += 100;
  }

  spinner.stop();
};

const runWarmup = async () => {
  console.clear();
  console.log(chalk.magenta.bold('\n♨️ TIKTOK WARMUP BOT'));
  console.log(chalk.gray('────────────────────────────────────────────\n'));
  console.log(chalk.blue(`Platform: ${chalk.bold(platform.toUpperCase())}`));
  console.log(chalk.gray('────────────────────────────────────────────\n'));

  const start = Date.now();
  let swipeCount = 0;
  let thresholds = generateThresholds(swipeCount);

  const spinner = ora({
    text: chalk.gray('Warming up...'),
    spinner: 'dots',
  }).start();

  while (Date.now() - start < TOTAL_SESSION_MS) {
    swipeCount++;
    spinner.text = `${chalk.blue(
      '⏱',
    )} ${new Date().toLocaleTimeString()} | ${chalk.gray(
      'Swipes:',
    )} ${chalk.green(swipeCount)}`;

    await perform('swipeNext', swipeCount, spinner);

    let didAction = false;
    for (const [actionKey, threshold] of Object.entries(thresholds)) {
      if (swipeCount === threshold && !didAction) {
        await perform(actionKey, swipeCount, spinner);
        thresholds = generateThresholds(swipeCount);
        didAction = true;
      }
    }
  }

  // Final action to exit cleanly (if configured for the platform)
  if (VOICE_ACTIONS.finalAction) {
    spinner.stop();
    console.log(chalk.blue.bold('\n🏠 Executing final action to exit cleanly...\n'));
    await perform('finalAction', swipeCount + 1, spinner);
  }

  spinner.stop();
  console.log(chalk.green.bold('\n✅ Warmup session complete!\n'));
  renderTable();
};

const runSequence = async (sequence) => {
  console.clear();
  console.log(chalk.magenta.bold('\n♨️ TIKTOK WARMUP BOT (CUSTOM SEQUENCE)'));
  console.log(chalk.gray('────────────────────────────────────────────\n'));
  console.log(chalk.blue(`Platform: ${chalk.bold(platform.toUpperCase())}`));
  console.log(chalk.gray('────────────────────────────────────────────\n'));

  const spinner = ora().start();
  let swipeCount = 0;

  for (const actionKey of sequence) {
    swipeCount++;
    if (!VOICE_ACTIONS[actionKey]) {
      console.log(chalk.red(`Unknown action: ${actionKey}`));
      continue;
    }
    if (VOICE_ACTIONS[actionKey].enabled === false) {
      console.log(chalk.yellow(`Skipping disabled action: ${actionKey}`));
      continue;
    }
    await perform(actionKey, swipeCount, spinner);
  }

  spinner.stop();
  console.log(chalk.green.bold('\n✅ Custom sequence complete!\n'));
  renderTable();
};

if (sequence) {
  runSequence(sequence);
} else {
  runWarmup();
}
