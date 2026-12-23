#!/usr/bin/env node
'use strict';

const CARD = {
  name: 'Jason',
  handle: '@sethacked',
  title: 'Founder of setHacked',
  bio: 'Jason (@sethacked), founder of setHacked — building AI, automation, and software projects from idea to finish.',
  stack: ['TypeScript', 'Node.js', 'React', 'Next.js', 'AWS', 'AI Agents & MCP'],
  favoriteCommand: 'git status',
  links: {
    website: 'https://sethacked.com',
    x: 'https://x.com/setHacked',
    github: 'https://github.com/jasondotsetHacked/hacker-card',
  },
};

const BANNER = [
  '    _   _            _            _',
  '___| |_| |_  __ _ __| |_____  __| |',
  '(_-<  _| \' \\/ _` / _| / / -_)/ _` |',
  '/__/\\__|_||_\\__,_\\__|_\\_\\___|\\__,_|',
];

const INNER_WIDTH = 66;
const CARD_WIDTH = INNER_WIDTH + 2;
const ANSI_RE = /\x1b\[[0-9;]*m/g;

function parseArgs(argv) {
  const flags = {
    compact: false,
    json: false,
    noColor: false,
    help: false,
  };

  for (const arg of argv) {
    switch (arg) {
      case '--compact':
        flags.compact = true;
        break;
      case '--json':
        flags.json = true;
        break;
      case '--no-color':
        flags.noColor = true;
        break;
      case '--help':
      case '-h':
        flags.help = true;
        break;
      default:
        return { error: `Unknown option: ${arg}` };
    }
  }

  return { flags };
}

function colorsEnabled(noColorFlag) {
  if (noColorFlag) return false;
  if (process.env.NO_COLOR) return false;
  return true;
}

function createPainter(enabled) {
  const wrap = (code) => (text) => (enabled ? `\x1b[${code}m${text}\x1b[0m` : String(text));
  return {
    enabled,
    bold: wrap('1'),
    dim: wrap('2'),
    cyan: wrap('36'),
    magenta: wrap('35'),
    green: wrap('32'),
    yellow: wrap('33'),
    white: wrap('37'),
    brightCyan: wrap('96'),
    brightMagenta: wrap('95'),
  };
}

function visibleLength(text) {
  return String(text).replace(ANSI_RE, '').length;
}

function padVisible(text, width) {
  const pad = Math.max(0, width - visibleLength(text));
  return text + ' '.repeat(pad);
}

function wrapText(text, width) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];

  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const next = `${current} ${words[i]}`;
    if (next.length <= width) {
      current = next;
    } else {
      lines.push(current);
      current = words[i];
    }
  }

  lines.push(current);
  return lines;
}

function boxLine(content, paint) {
  const inner = padVisible(`  ${content}`, INNER_WIDTH);
  return `${paint.cyan('│')}${inner}${paint.cyan('│')}`;
}

function boxTop(paint) {
  return paint.cyan(`╭${'─'.repeat(INNER_WIDTH)}╮`);
}

function boxBottom(paint) {
  return paint.cyan(`╰${'─'.repeat(INNER_WIDTH)}╯`);
}

function boxDivider(paint) {
  return paint.cyan(`├${'─'.repeat(INNER_WIDTH)}┤`);
}

function emptyLine(paint) {
  return boxLine('', paint);
}

function center(text, width) {
  const pad = Math.max(0, width - text.length);
  const left = Math.floor(pad / 2);
  return `${' '.repeat(left)}${text}`;
}

function renderBanner(paint) {
  const lines = [];
  for (const row of BANNER) {
    lines.push(paint.brightMagenta(center(row, CARD_WIDTH)));
  }
  lines.push(paint.dim(center('Tutorial Jam  ·  Hacker Card', CARD_WIDTH)));
  return lines.join('\n');
}

function renderFullCard(paint) {
  const lines = [
    boxTop(paint),
    emptyLine(paint),
    boxLine(`${paint.bold(paint.white(CARD.name))}  ${paint.brightCyan(CARD.handle)}`, paint),
    boxLine(paint.dim(CARD.title), paint),
    emptyLine(paint),
  ];

  for (const line of wrapText(CARD.bio, INNER_WIDTH - 4)) {
    lines.push(boxLine(line, paint));
  }

  lines.push(emptyLine(paint));
  lines.push(boxDivider(paint));
  lines.push(emptyLine(paint));
  lines.push(boxLine(paint.yellow('Stack'), paint));
  for (const line of wrapText(CARD.stack.join('  ·  '), INNER_WIDTH - 4)) {
    lines.push(boxLine(line, paint));
  }

  lines.push(emptyLine(paint));
  lines.push(boxLine(paint.yellow('Favorite command'), paint));
  lines.push(boxLine(`${paint.dim('$')} ${paint.green(CARD.favoriteCommand)}`, paint));

  lines.push(emptyLine(paint));
  lines.push(boxLine(paint.yellow('Links'), paint));
  lines.push(boxLine(paint.cyan(CARD.links.website), paint));
  lines.push(boxLine(paint.cyan(CARD.links.x), paint));
  lines.push(boxLine(paint.cyan(CARD.links.github), paint));
  lines.push(emptyLine(paint));
  lines.push(boxBottom(paint));

  return lines.join('\n');
}

function renderCompactCard(paint) {
  const lines = [
    boxTop(paint),
    boxLine(`${paint.bold(paint.white(CARD.name))}  ${paint.brightCyan(CARD.handle)}  ${paint.dim('·')}  ${paint.dim(CARD.title)}`, paint),
  ];

  for (const line of wrapText(CARD.stack.join(' · '), INNER_WIDTH - 4)) {
    lines.push(boxLine(paint.dim(line), paint));
  }

  lines.push(boxLine(`${paint.dim('$')} ${paint.green(CARD.favoriteCommand)}`, paint));
  lines.push(boxLine(paint.cyan(CARD.links.website), paint));
  lines.push(boxLine(paint.cyan(CARD.links.x), paint));
  lines.push(boxLine(paint.cyan(CARD.links.github), paint));
  lines.push(boxBottom(paint));

  return lines.join('\n');
}

function renderHelp(paint) {
  return [
    `${paint.bold('hacker-card')} — a tiny terminal card for ${paint.brightCyan('@sethacked')}`,
    '',
    paint.yellow('Usage'),
    '  hacker-card [options]',
    '  node ./bin/hacker-card.js [options]',
    '  npm start -- [options]',
    '  npx github:jasondotsetHacked/hacker-card -- [options]',
    '',
    paint.yellow('Options'),
    '  --compact     Print a compact card without the ASCII banner',
    '  --json        Print all card fields as pretty-printed JSON',
    '  --no-color    Disable ANSI colors',
    '  -h, --help    Show this help',
    '',
    paint.dim('Colors are also disabled when the NO_COLOR environment variable is set.'),
  ].join('\n');
}

function main(argv) {
  const parsed = parseArgs(argv);
  if (parsed.error) {
    const paint = createPainter(colorsEnabled(false));
    process.stderr.write(`${parsed.error}\n\n${renderHelp(paint)}\n`);
    process.exitCode = 1;
    return;
  }

  const { flags } = parsed;
  const paint = createPainter(colorsEnabled(flags.noColor));

  if (flags.help) {
    process.stdout.write(`${renderHelp(paint)}\n`);
    return;
  }

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(CARD, null, 2)}\n`);
    return;
  }

  const parts = [];
  if (!flags.compact) {
    parts.push(renderBanner(paint));
    parts.push('');
  }
  parts.push(flags.compact ? renderCompactCard(paint) : renderFullCard(paint));
  process.stdout.write(`${parts.join('\n')}\n`);
}

main(process.argv.slice(2));
