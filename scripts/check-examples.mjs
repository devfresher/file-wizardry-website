// Compiles every published code example against the pinned express-file-wizardry releases.
//
// Fence metadata:
//   check=v2                 compile against v2.2.0 (the default inside docs/v2)
//   check=other library="..." code for another library, compiled against its pinned dev dependency
//   check=skip reason="..."  code that cannot be compiled here; a reason is required
//   context=none             do not add the shared fragment context
//   check=types [from=s3]    a listing of declarations that must match the package's exported types
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { versions } from '../src/config/versions.ts';

const root = path.resolve(import.meta.dirname, '..');
const only = process.argv[2];

const contexts = {
  v3: {
    imports: [
      ["import express, { type ErrorRequestHandler, type Request, type RequestHandler, type Response } from 'express';", ['express', 'ErrorRequestHandler', 'Request', 'RequestHandler', 'Response']],
      ["import { createUploader, defineFileType, disk, memory, UploadError, type StorageAdapter, type UploadedFile, type KeyFn } from 'express-file-wizardry';", ['createUploader', 'defineFileType', 'disk', 'memory', 'UploadError', 'StorageAdapter', 'UploadedFile', 'KeyFn']],
      ["import { s3 } from 'express-file-wizardry/s3';", ['s3']],
      ["import { cloudinary } from 'express-file-wizardry/cloudinary';", ['cloudinary']],
      ["import { azure } from 'express-file-wizardry/azure';", ['azure']],
      ["import { S3Client } from '@aws-sdk/client-s3';", ['S3Client']],
      ["import { v2 as cloudinaryClient } from 'cloudinary';", ['cloudinaryClient']],
      ["import { BlobServiceClient } from '@azure/storage-blob';", ['BlobServiceClient']],
    ],
    values: [
      ['app', 'declare const app: import("express").Express;'],
      ['upload', 'declare const upload: ReturnType<typeof import("express-file-wizardry").createUploader<ReturnType<typeof import("express-file-wizardry").disk>>>;'],
      ['req', 'declare const req: import("express").Request;'],
      ['res', 'declare const res: import("express").Response;'],
      ['requireUser', 'declare const requireUser: import("express").RequestHandler;'],
      ['key', 'declare const key: string;'],
      ['s3Client', 'declare const s3Client: import("@aws-sdk/client-s3").S3Client;'],
      ['container', 'declare const container: import("@azure/storage-blob").ContainerClient;'],
    ],
  },
  v2: {
    imports: [
      ["import express, { type Request, type RequestHandler, type Response } from 'express';", ['express', 'Request', 'RequestHandler', 'Response']],
      ["import { FileWizardry, mimeTypes, storage } from 'express-file-wizardry';", ['FileWizardry', 'mimeTypes', 'storage']],
    ],
    values: [
      ['app', 'declare const app: import("express").Express;'],
      ['fileWizardry', 'declare const fileWizardry: import("express-file-wizardry").FileWizardry;'],
      ['req', 'declare const req: import("express").Request;'],
      ['res', 'declare const res: import("express").Response;'],
    ],
  },
};

const declares = (code, name) =>
  new RegExp(`\\b(?:const|let|var|function|class|interface|type|enum)\\s+${name}\\b`).test(code) ||
  new RegExp(`\\b(?:const|let|var)\\s*[{\\[][^}\\]]*\\b${name}\\b`).test(code) ||
  new RegExp(`import[^;]*\\b${name}\\b[^;]*from`).test(code);

const withContext = (code, version) => {
  const { imports, values } = contexts[version];
  const lines = [];
  for (const [statement, names] of imports) {
    const missing = names.filter((name) => !declares(code, name));
    if (missing.length === names.length) lines.push(statement);
    else if (missing.length) {
      const source = statement.match(/from '(.+)'/)[1];
      const specs = statement.slice(statement.indexOf('import') + 6, statement.indexOf(' from ')).trim();
      const named = (specs.match(/{([^}]*)}/)?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
      const kept = named.filter((spec) => missing.includes(spec.split(' ').at(-1)));
      const def = specs.startsWith('{') ? '' : specs.split(',')[0].trim();
      const parts = [def && missing.includes(def) ? def : '', kept.length ? `{ ${kept.join(', ')} }` : ''].filter(Boolean);
      if (parts.length) lines.push(`import ${parts.join(', ')} from '${source}';`);
    }
  }
  for (const [name, declaration] of values) if (!declares(code, name)) lines.push(declaration);
  return lines.join('\n');
};

const exportedTypes = (module) => {
  const file = path.join(root, 'node_modules/express-file-wizardry/dist', module === '' ? 'index.d.ts' : module === 'testing' ? 'testing/index.d.ts' : `storage/${module}.d.ts`);
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest);
  const names = new Set();
  for (const node of source.statements) {
    if (ts.isExportDeclaration(node) && node.exportClause && ts.isNamedExports(node.exportClause)) {
      node.exportClause.elements.forEach((e) => names.add(e.name.text));
    } else if (node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) && node.name) {
      names.add(node.name.text);
    } else if (ts.isVariableStatement(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
      node.declarationList.declarations.forEach((d) => names.add(d.name.text));
    }
  }
  return names;
};

/** Checks a listing of declarations against the types the package exports. */
const typeListing = (code, meta) => {
  const subpath = meta.match(/from=(\w+)/)?.[1] ?? '';
  const module = `express-file-wizardry${subpath ? `/${subpath}` : ''}`;
  const exported = exportedTypes(subpath);
  const source = ts.createSourceFile('listing.ts', code, ts.ScriptTarget.Latest);
  const declared = new Set();
  const checks = [];
  for (const node of source.statements) {
    if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node) || ts.isClassDeclaration(node)) {
      const name = node.name.text;
      declared.add(name);
      if (exported.has(name) && !node.typeParameters) checks.push(`type _${name} = _Same<${name}, _Pkg.${name}>;`);
    } else if (ts.isFunctionDeclaration(node)) declared.add(node.name.text);
    else if (ts.isVariableStatement(node)) node.declarationList.declarations.forEach((d) => declared.add(d.name.text));
  }
  const sources = {
    'express-file-wizardry': [...exportedTypes('')],
    express: ['Request'],
    'node:http': ['IncomingMessage', 'ServerResponse'],
    'node:stream': ['Readable'],
    '@aws-sdk/client-s3': ['PutObjectCommandInput', 'S3Client'],
    cloudinary: ['UploadApiOptions', 'v2'],
    '@azure/storage-blob': ['BlobHTTPHeaders', 'BlockBlobUploadStreamOptions'],
  };
  const context = [`import type * as _Pkg from '${module}';`, 'type _Same<A extends B, B extends C, C = A> = true;'];
  for (const [from, names] of Object.entries(sources)) {
    const needed = names.filter((n) => !declared.has(n) && new RegExp(`\\b${n}\\b`).test(code));
    if (needed.length) context.push(`import type { ${needed.join(', ')} } from '${from}';`);
  }
  return { context: context.join('\n'), suffix: checks.join('\n') };
};

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => /\.mdx?$/.test(f)).map((f) => path.join(dir, f))
    : [];

const examples = { v3: [], v2: [], other: [] };
const failures = [];
let skipped = 0;

const homeDir = path.join(root, 'examples/v3');
for (const file of fs.readdirSync(homeDir, { recursive: true }).map(String).filter((f) => f.endsWith('.ts'))) {
  if (only) break;
  const full = path.join(homeDir, file);
  examples.v3.push({ origin: full, line: 1, code: fs.readFileSync(full, 'utf8'), context: '' });
}

for (const file of walk(path.join(root, 'src/content'))) {
  const relative = path.relative(root, file);
  if (only && !relative.includes(only)) continue;
  const fallback = relative.includes('docs/v2/') ? 'v2' : 'v3';
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^(\s*)```(\S*)\s*(.*)$/);
    if (!open) continue;
    const [, indent, lang, meta] = open;
    const start = i + 1;
    while (++i < lines.length && !lines[i].startsWith(`${indent}\`\`\``));
    const code = lines.slice(start, i).map((l) => l.slice(indent.length)).join('\n');
    const check = meta.match(/check=(\S+)/)?.[1];
    const where = `${relative}:${start}`;
    if (check === 'skip') {
      if (!/reason="[^"]+"/.test(meta)) failures.push(`${where}: check=skip needs a reason`);
      skipped++;
      continue;
    }
    if (check === 'other') {
      if (!/library="[^"]+"/.test(meta)) failures.push(`${where}: check=other needs a library`);
      examples.other.push({ origin: file, line: start + 1, code, context: '' });
    } else if (lang === 'json') {
      try {
        JSON.parse(code);
      } catch (error) {
        failures.push(`${where}: ${error.message}`);
      }
    } else if (check === 'types') {
      examples.v3.push({ origin: file, line: start + 1, code, ...typeListing(code, meta) });
    } else if (['ts', 'typescript'].includes(lang)) {
      const version = check ?? fallback;
      const context = /context=none/.test(meta) ? '' : withContext(code, version);
      examples[version].push({ origin: file, line: start + 1, code, context });
    } else if (['js', 'javascript', 'cjs'].includes(lang)) {
      try {
        new Function('require', 'module', 'exports', code);
      } catch (error) {
        failures.push(`${where}: ${error.message}`);
      }
      const esm = code
        .replace(/const\s+(\{[^}]*\}|\w+)\s*=\s*require\((['"][^'"]+['"])\);?/g, 'import $1 from $2;');
      examples[fallback].push({ origin: file, line: start + 1, code: esm, context: withContext(esm, fallback), js: true });
    }
  }
}

const out = path.join(root, '.astro/examples', String(process.pid));
for (const version of versions) {
  const installed = JSON.parse(fs.readFileSync(path.join(root, 'node_modules', version.installedAs, 'package.json'), 'utf8')).version;
  if (installed !== version.packageVersion) {
    console.error(`Expected express-file-wizardry ${version.packageVersion}, found ${installed}`);
    process.exit(1);
  }
}
for (const version of [...versions, { id: 'other' }]) {
  const list = examples[version.id];
  if (!list.length) continue;
  const dir = path.join(out, version.id);
  fs.mkdirSync(dir, { recursive: true });
  const files = new Map();
  list.forEach((example, index) => {
    const prefix = example.context ? `${example.context}\n` : '';
    const file = path.join(dir, `e${index}.ts`);
    fs.writeFileSync(file, `${prefix}${example.code}\n${example.suffix ?? ''}\nexport {};\n`);
    files.set(file, { ...example, offset: prefix ? prefix.split('\n').length - 1 : 0 });
  });
  const options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    skipLibCheck: true,
    noImplicitAny: true,
    types: version.id === 'v2' ? ['node', 'multer'] : ['node'],
    paths: version.installedAs ? { 'express-file-wizardry': [path.join(root, 'node_modules', version.installedAs, 'dist/index.d.ts')] } : undefined,
  };
  // Other libraries augment Express in conflicting ways, so each example compiles alone.
  const groups = version.id === 'other' ? [...files.keys()].map((file) => [file]) : [[...files.keys()]];
  const diagnostics = groups.flatMap((group) => ts.getPreEmitDiagnostics(ts.createProgram(group, options)));
  for (const diagnostic of diagnostics) {
    const example = diagnostic.file && files.get(diagnostic.file.fileName);
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    if (!example) {
      failures.push(message);
      continue;
    }
    // JavaScript callbacks are untyped by nature.
    if (example.js && [7006, 7031, 7034, 7005, 7053].includes(diagnostic.code)) continue;
    const { line } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
    failures.push(`${path.relative(root, example.origin)}:${example.line + line - example.offset}: ${message}`);
  }
  console.log(`${list.length} examples checked against ${version.packageVersion ? `express-file-wizardry ${version.packageVersion}` : 'other libraries'}`);
}
fs.rmSync(out, { recursive: true, force: true });
if (skipped) console.log(`${skipped} examples for other libraries skipped`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('ok');
