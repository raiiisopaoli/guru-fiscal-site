// Gera dados.enc.json (memória criptografada) a partir da exportação do Guru e das fichas.
// Uso: node ferramentas/gerar-dados.mjs "SENHA" caminho/guru-memoria.json
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const [senha, arq] = process.argv.slice(2);
if (!senha || senha.length < 10 || !arq) { console.error('Uso: node ferramentas/gerar-dados.mjs "SENHA (mín. 10 caracteres)" guru-memoria.json'); process.exit(1); }
const aqui = dirname(fileURLToPath(import.meta.url));
const mem = JSON.parse(readFileSync(arq, 'utf8'));
const fichas = JSON.parse(readFileSync(join(aqui, 'fichas.json'), 'utf8'));
const campos = ['id','titulo','tipo','versao','tarefa','link','data','categorias','erp','resumo','status','substituiId','substituidoPor'];
const docs = mem.docs.map(d => Object.fromEntries(campos.map(k => [k, d[k] ?? ''])));
const ids = new Set(docs.map(d => d.id));
for (const f of fichas) for (const r of [...(f.refs||[]), ...(f.vf||[]), ...(f.configurar||[]).flatMap(x => x.f||[])]) if (!ids.has(r)) console.warn('Aviso: ficha', f.id, 'cita documento inexistente', r);
const textos = Object.fromEntries(Object.entries(mem.textos).filter(([k]) => ids.has(k)));
const plano = new TextEncoder().encode(JSON.stringify({ geradoEm: new Date().toISOString(), docs, textos, fichas }));
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 310000;
const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plano));
const b64 = u => Buffer.from(u).toString('base64');
writeFileSync(join(aqui, '..', 'guru-fiscal-site', 'dados.enc.json'), JSON.stringify({ v: 1, iter, salt: b64(salt), iv: b64(iv), ct: b64(ct) }));
console.log('dados.enc.json gerado:', docs.length, 'documentos,', fichas.length, 'fichas.');
