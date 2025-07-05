#!/usr/bin/env node

import inquirer from 'inquirer';
import chalk from 'chalk';
import { getHindiShlok, getMotivationalQuote } from './utils.js';

console.clear();
console.log(chalk.blueBright.bold('\n💬 Motivation Booster CLI\n'));

const { feelsLow } = await inquirer.prompt([
  {
    type: 'confirm',
    name: 'feelsLow',
    message: 'Do you feel unmotivated?',
    default: false,
  },
]);

if (!feelsLow) {
  console.log(chalk.green('\n💪 Awesome! Keep up the great energy!\n'));
  process.exit(0);
}

const { language } = await inquirer.prompt([
  {
    type: 'list',
    name: 'language',
    message: 'Choose language for the motivational quote:',
    choices: ['Hindi', 'English'],
    default: 'Hindi',
  },
]);

console.log(chalk.yellow('\n✨Fetching some motivation for you...'));

try {
  if (language.toLowerCase() === 'hindi') {
    const quote = getHindiShlok();
    console.log(chalk.cyanBright('\n✨ श्लोक:'));
    console.log(`"${quote.text}"`);
    console.log(chalk.magenta('\n🧠 अर्थ:'));
    console.log(`${quote.meaning}\n`);
  } else {
    const quote = await getMotivationalQuote();
    console.log(chalk.cyanBright(`\n✨ "${quote.text}"`));
    if (quote.author) {
      console.log(chalk.magenta(`– ${quote.author}\n`));
    }
  }

  const { helped } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'helped',
      message: 'Did that help you feel a bit better?',
      default: true,
    },
  ]);

  if (helped) {
    console.log(
      chalk.greenBright('\n🚀 That’s the spirit! Keep going — you’ve got this!\n')
    );
  } else {
    console.log(
      chalk.gray('\n🫂 Remember: It’s okay to have down days. You’re not alone.\n')
    );
  }
} catch (err) {
  console.error(chalk.red('\n❌ Failed to fetch quote. Try again later.\n'));
}
