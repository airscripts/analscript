import fs from 'node:fs';

import { checker } from './utils.js';
import { ERROR, SUCCESS } from './dictionary.js';
import { ANAL_CHARACTERS } from './constants.js';
import { matcher, sequence } from './regexp.js';

const FILE_OPTIONS = { encoding: 'utf-8' };

export function anallify(string) {
  if (!checker(string)) {
    throw new Error(ERROR.notString);
  }

  if (!string) {
    throw new Error(ERROR.missingArgument);
  }

  let anal = '';
  const characters = string.split('');

  for (let index = 0; index < characters.length; index += 1) {
    const character = characters[index];
    const fragment = ANAL_CHARACTERS.repeat(character.charCodeAt(0));
    anal = anal.concat(fragment).concat(' ');
  }

  return anal.trimEnd();
}

export function stringify(anal) {
  if (!checker(anal)) {
    throw new Error(ERROR.notString);
  }

  if (!anal) {
    throw new Error(ERROR.missingArgument);
  }

  if (!matcher.test(anal)) {
    throw new Error(ERROR.notAcceptedByGrammar);
  }

  let string = '';
  const fragments = anal.split(' ');

  for (let index = 0; index < fragments.length; index += 1) {
    const fragment = fragments[index];
    const character = String.fromCharCode(((fragment.match(sequence)).length));
    string = string.concat(character);
  }

  return string;
}

function read(file) {
  try {
    return fs.readFileSync(file, FILE_OPTIONS);
  } catch (error) {
    throw new Error(ERROR.fileNotFound, { cause: error });
  }
}

export function run(file) {
  return stringify(read(file));
}

export function compile(file) {
  const contents = read(file);

  let filename = file.split('.');
  filename = filename.filter((element, index) => index < filename.length - 1);
  filename = filename.join('.');

  fs.writeFileSync(`${filename}.anal`, anallify(contents), FILE_OPTIONS);
  process.stdout.write(`${SUCCESS.compileSuccess}`);
  return true;
}
