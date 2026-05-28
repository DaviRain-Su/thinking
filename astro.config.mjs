import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://reading.davirain.xyz',
  integrations: [
    starlight({
      title: '阅读 Wiki',
      description: '个人阅读知识库：书籍笔记、主题思考、精彩摘录与阅读随笔。',
      defaultLocale: 'zh-CN',
      locales: {
        'zh-CN': {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      sidebar: [
        { label: '首页', link: '/' },
        { label: '阅读清单', link: '/reading-list/' },
        {
          label: '书籍笔记',
          items: [{ autogenerate: { directory: 'books' } }],
        },
        {
          label: '主题思考',
          items: [{ autogenerate: { directory: 'topics' } }],
        },
        {
          label: '精彩摘录',
          items: [{ autogenerate: { directory: 'quotes' } }],
        },
        {
          label: '阅读随笔',
          items: [{ autogenerate: { directory: 'thoughts' } }],
        },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/davirian',
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
