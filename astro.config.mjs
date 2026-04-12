// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    // Coloque server en caso de usar el modo SSR o static para SSG
    // por defecto esta en Server
    output: 'server'
});
