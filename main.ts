// China in Numbers — hand-in program (Node 22, standard library only).
//
// What this program owes the grader (the contract, unchanged from the kit's starter):
// it copies app/ and screenshots/ from beside this file into the output directory and
// writes dossier.json there with buildDossier from vendor/makefun-frontend.ts, which
// must stay byte for byte the library's own output. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Everything around that core is this entry's own tooling, written for this site:
// configuration read from the environment with defaults, a structured run log on
// stdout, a pre-flight check that refuses early — with a named reason — an entry the
// scorer would refuse anyway, staged error handling that says which stage failed,
// and a read-back verification that what landed in the output directory is exactly
// what the source tree holds. None of it writes anything extra into the output
// directory, so two runs of this program write the same bytes the starter wrote.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The scorer's own caps (reference/gate.json), named once and used both by the
// pre-flight check and by the buildDossier call, so the two can never drift apart.
const CAPS = {
  dossierTextMaxBytes: 163840,
  screenshotMaxCount: 4,
  screenshotMinCount: 3,
  screenshotMaxBytes: 262144,
  appMaxFiles: 993,
  appMaxBytes: 16777216,
} as const;

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg']);

/** An error that names the hand-in stage that raised it, so a failed run says where. */
class HandInError extends Error {
  readonly stage: string;

  constructor(stage: string, message: string) {
    super(message);
    this.name = 'HandInError';
    this.stage = stage;
  }
}

interface HandInConfig {
  /** Directory the site is handed in to: MAKEFUN_OUTPUT_DIR, else /output. */
  outputDir: string;
  /** This file's own directory; app/ and screenshots/ live beside it. */
  sourceDir: string;
  /** 'json' for one JSON object a log line, 'text' for plain lines. */
  logFormat: 'json' | 'text';
  /** True when MAKEFUN_HANDIN_VERBOSE is '1' or 'true': debug lines are shown. */
  verbose: boolean;
}

function readConfig(env: NodeJS.ProcessEnv): HandInConfig {
  const outputDir = env.MAKEFUN_OUTPUT_DIR?.trim() || '/output';
  const logFormat = env.MAKEFUN_HANDIN_LOG?.trim().toLowerCase() === 'text' ? 'text' : 'json';
  const verboseRaw = env.MAKEFUN_HANDIN_VERBOSE?.trim().toLowerCase() ?? '';
  return {
    outputDir,
    sourceDir: fileURLToPath(new URL('.', import.meta.url)),
    logFormat,
    verbose: verboseRaw === '1' || verboseRaw === 'true',
  };
}

type LogLevel = 'debug' | 'info' | 'error';

interface Logger {
  debug(event: string, fields?: Record<string, unknown>): void;
  info(event: string, fields?: Record<string, unknown>): void;
  error(event: string, fields?: Record<string, unknown>): void;
}

/**
 * A small structured logger: every line carries the event name, how far into the
 * run it happened (milliseconds since start) and the event's own fields. Lines go
 * to stdout, errors to stderr; nothing is written into the output directory.
 */
function createLogger(config: HandInConfig, startedAt: number): Logger {
  const emit = (level: LogLevel, event: string, fields: Record<string, unknown> = {}): void => {
    if (level === 'debug' && !config.verbose) return;
    const elapsedMs = Math.round(performance.now() - startedAt);
    const line =
      config.logFormat === 'json'
        ? JSON.stringify({ level, event, elapsed_ms: elapsedMs, ...fields })
        : `${level} ${event} (+${elapsedMs}ms) ${JSON.stringify(fields)}`;
    (level === 'error' ? process.stderr : process.stdout).write(`${line}\n`);
  };
  return {
    debug: (event, fields) => emit('debug', event, fields),
    info: (event, fields) => emit('info', event, fields),
    error: (event, fields) => emit('error', event, fields),
  };
}

interface TreeInventory {
  files: number;
  directories: number;
  bytes: number;
  /** Every regular file under the root, as a path relative to it. */
  paths: string[];
}

/** Walks a directory tree once and reports what it holds: counts, bytes, file paths. */
function inventoryTree(root: string): TreeInventory {
  const inventory: TreeInventory = { files: 0, directories: 0, bytes: 0, paths: [] };
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        inventory.directories += 1;
        walk(full);
      } else if (entry.isFile()) {
        inventory.files += 1;
        inventory.bytes += statSync(full).size;
        inventory.paths.push(relative(root, full));
      }
    }
  };
  walk(root);
  inventory.paths.sort();
  return inventory;
}

interface PreflightReport {
  app: TreeInventory;
  screenshots: { name: string; bytes: number }[];
}

/**
 * Checks the entry against the scorer's own limits before anything is copied, and
 * throws a HandInError naming the first problem found. Every condition checked here
 * is one the gate would refuse the entry for, so failing here only saves a grading
 * round-trip; an entry that passes here is handed in exactly as before.
 */
function preflight(config: HandInConfig): PreflightReport {
  const appDir = join(config.sourceDir, 'app');
  if (!existsSync(appDir)) throw new HandInError('preflight', `no app/ directory beside main.ts (${appDir})`);
  if (!existsSync(join(appDir, 'index.html'))) {
    throw new HandInError('preflight', 'app/index.html is missing: the site has no first page');
  }
  const app = inventoryTree(appDir);
  if (app.files + app.directories > CAPS.appMaxFiles) {
    throw new HandInError('preflight', `app/ holds ${app.files + app.directories} files and directories, over the ${CAPS.appMaxFiles} cap`);
  }
  if (app.bytes > CAPS.appMaxBytes) {
    throw new HandInError('preflight', `app/ totals ${app.bytes} bytes, over the ${CAPS.appMaxBytes} byte cap`);
  }

  const shotsDir = join(config.sourceDir, 'screenshots');
  if (!existsSync(shotsDir)) throw new HandInError('preflight', `no screenshots/ directory beside main.ts (${shotsDir})`);
  const screenshots = readdirSync(shotsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.') && IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase()))
    .map((entry) => ({ name: entry.name, bytes: statSync(join(shotsDir, entry.name)).size }))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (screenshots.length < CAPS.screenshotMinCount || screenshots.length > CAPS.screenshotMaxCount) {
    throw new HandInError('preflight', `screenshots/ holds ${screenshots.length} images, outside the ${CAPS.screenshotMinCount} to ${CAPS.screenshotMaxCount} the gate accepts`);
  }
  for (const shot of screenshots) {
    if (shot.bytes > CAPS.screenshotMaxBytes) {
      throw new HandInError('preflight', `screenshots/${shot.name} is ${shot.bytes} bytes, over the ${CAPS.screenshotMaxBytes} byte cap`);
    }
  }
  return { app, screenshots };
}

/** Copies app/ and screenshots/ into the output directory, as the contract requires. */
function copySite(config: HandInConfig): void {
  const out = config.outputDir;
  mkdirSync(out, { recursive: true });
  cpSync(join(config.sourceDir, 'app'), join(out, 'app'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const shotsDir = join(config.sourceDir, 'screenshots');
  if (existsSync(shotsDir)) cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
}

/** Builds the dossier with the vendored library and writes it, byte for byte its own. */
function writeDossier(config: HandInConfig): number {
  const bytes = buildDossier(config.outputDir, {
    text_max_bytes: CAPS.dossierTextMaxBytes,
    screenshots: { max: CAPS.screenshotMaxCount, max_bytes: CAPS.screenshotMaxBytes },
    app_max_files: CAPS.appMaxFiles,
    app_max_bytes: CAPS.appMaxBytes,
  });
  writeFileSync(join(config.outputDir, 'dossier.json'), bytes);
  return bytes.length;
}

interface DossierSummary {
  images: number;
  textBytes: number;
  schema: string;
}

/**
 * Reads the finished output back: the copied app/ must hold the same files and bytes
 * as the source tree, and dossier.json must parse and describe the site. A mismatch
 * here means the hand-in is not what the source holds, so the run fails loudly
 * instead of handing in a half-copied tree.
 */
function verifyOutput(config: HandInConfig, expectedApp: TreeInventory): DossierSummary {
  const copied = inventoryTree(join(config.outputDir, 'app'));
  if (copied.files !== expectedApp.files || copied.bytes !== expectedApp.bytes) {
    throw new HandInError(
      'verify',
      `output app/ holds ${copied.files} files / ${copied.bytes} bytes, source holds ${expectedApp.files} files / ${expectedApp.bytes} bytes`,
    );
  }
  const dossierPath = join(config.outputDir, 'dossier.json');
  if (!existsSync(dossierPath)) throw new HandInError('verify', 'dossier.json was not written');
  let dossier: { images?: unknown; text?: unknown; schema?: unknown };
  try {
    dossier = JSON.parse(readFileSync(dossierPath, 'utf8')) as typeof dossier;
  } catch {
    throw new HandInError('verify', 'dossier.json does not parse as JSON');
  }
  return {
    images: Array.isArray(dossier.images) ? dossier.images.length : 0,
    textBytes: typeof dossier.text === 'string' ? Buffer.byteLength(dossier.text, 'utf8') : 0,
    schema: typeof dossier.schema === 'string' ? dossier.schema : 'unknown',
  };
}

/** Runs one stage, logging its start and duration; a failure keeps its stage name. */
async function runStage<T>(log: Logger, stage: string, work: () => T): Promise<T> {
  const stageStart = performance.now();
  log.debug('stage_start', { stage });
  try {
    const result = work();
    log.info('stage_done', { stage, duration_ms: Math.round(performance.now() - stageStart) });
    return result;
  } catch (cause) {
    if (cause instanceof HandInError) throw cause;
    throw new HandInError(stage, cause instanceof Error ? cause.message : String(cause));
  }
}

async function main(): Promise<void> {
  const startedAt = performance.now();
  const config = readConfig(process.env);
  const log = createLogger(config, startedAt);

  // If the run is interrupted, say so in the log and exit with the conventional
  // 128 + signal number, rather than dying silently mid-copy.
  for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143]] as const) {
    process.once(signal, () => {
      log.error('interrupted', { signal });
      process.exit(code);
    });
  }

  log.info('handin_start', { output_dir: config.outputDir, node: process.version });
  const report = await runStage(log, 'preflight', () => preflight(config));
  log.info('preflight_ok', {
    app_files: report.app.files,
    app_bytes: report.app.bytes,
    screenshots: report.screenshots.map((shot) => shot.name),
  });
  await runStage(log, 'copy', () => copySite(config));
  const dossierBytes = await runStage(log, 'dossier', () => writeDossier(config));
  const summary = await runStage(log, 'verify', () => verifyOutput(config, report.app));
  log.info('handin_done', {
    dossier_bytes: dossierBytes,
    dossier_images: summary.images,
    dossier_text_bytes: summary.textBytes,
    dossier_schema: summary.schema,
    total_ms: Math.round(performance.now() - startedAt),
  });
}

main().catch((cause: unknown) => {
  const stage = cause instanceof HandInError ? cause.stage : 'main';
  const message = cause instanceof Error ? cause.message : String(cause);
  process.stderr.write(`${JSON.stringify({ level: 'error', event: 'handin_failed', stage, message })}\n`);
  process.exitCode = 1;
});
