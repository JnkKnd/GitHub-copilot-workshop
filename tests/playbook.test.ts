import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const sourceDirectory = new URL('../src/content/playbook/ja/', import.meta.url);
const outputDirectory = new URL('../dist/playbook/', import.meta.url);
const categoryIds = ['introduction', 'plan', 'develop', 'review', 'secure', 'operate', 'administration'];
const files = (await readdir(sourceDirectory)).filter((file) => file.endsWith('.md'));
const index = await readFile(new URL('index.html', outputDirectory), 'utf8');

test('日本語の全記事がカテゴリ別カードと詳細ページになる', async () => {
  for (const file of files) {
    const markdown = await readFile(new URL(file, sourceDirectory), 'utf8');
    const frontmatter = markdown.split('---', 3)[1];
    const category = frontmatter.match(/^category: (.+)$/m)?.[1];
    const color = frontmatter.match(/^color: (.+)$/m)?.[1];
    const icon = frontmatter.match(/^icon: (.+)$/m)?.[1];
    const id = file.slice(0, -3);
    assert.ok(category && categoryIds.includes(category), file);
    assert.ok(color && icon, file);
    const section = index.match(new RegExp(`<section[^>]*id="${category}"[\\s\\S]*?</section>`))?.[0];
    assert.ok(section, category);
    const card = section.match(new RegExp(`<a class="playbook-card"[^>]*href="/playbook/${id}"[\\s\\S]*?</a>`))?.[0];
    assert.ok(card, file);
    assert.ok(card.includes(`data-color="${color}"`), file);
    assert.ok(card.includes(`src="${icon}"`), file);
    assert.match(card, /<h3>.+?<\/h3><p>.+?<\/p>/);

    const detail = await readFile(new URL(`${id}/index.html`, outputDirectory), 'utf8');
    assert.match(detail, /href="\/playbook"[^>]*>← Playbook に戻る<\/a>/);
    assert.match(detail, /<article class="prose">[\s\S]+?<\/article>/);
    const diagramCount = (markdown.match(/^```mermaid\s*$/gm) ?? []).length;
    assert.equal((detail.match(/class="mermaid-source"/g) ?? []).length, diagramCount, file);
  }
  assert.equal((index.match(/class="playbook-card"/g) ?? []).length, files.length);
});

test('SDLC ナビゲーションが各カテゴリへリンクする', () => {
  for (const id of categoryIds.slice(1, 6)) {
    assert.match(index, new RegExp(`<a class="nav-button"[^>]*href="#${id}"`));
    assert.match(index, new RegExp(`<section[^>]*id="${id}"`));
  }
});
