import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import { visit } from 'unist-util-visit';
import type { Root } from 'mdast';

function remarkMermaid() {
  return (tree: Root) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'mermaid' || index === undefined || !parent) return;
      const source = node.value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      parent.children[index] = {
        type: 'html',
        value: `<div class="mermaid-diagram"><pre class="mermaid-source">${source}</pre></div>`,
      };
    });
  };
}

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  markdown: { processor: unified({ remarkPlugins: [remarkMermaid] }) },
});
