export default [
    // ESM build
    {
        input: 'src/index.js',
        output: {
            file: 'dist/index.esm.js',
            format: 'esm',
        }
    },
    // CJS build
    {
        input: 'src/index.js',
        output: {
            exports: 'default',
            file: 'dist/index.cjs.js',
            format: 'cjs',
        }
    }
];