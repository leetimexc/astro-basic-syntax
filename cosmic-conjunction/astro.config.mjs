// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
    base: '/astro-demo-web',  // 子目录路径，不要用 './'
    outDir: './astro-demo-web',
    integrations: [vue(), react()]
});