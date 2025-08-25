Rollup plugin to remove any props and its contents in the file matching the prop names provided. (*Only .js files*)

```bash
npm install --save-dev rollup-plugin-strip-props
```

### Example usage
```javascript
import stripProps from 'rollup-plugin-strip-props';
```
I want to remove props named *"foo"* and *"this"*.
```javascript
export default [
    {
        input: 'index.js',
        output: [
            {
                file: 'dist/index.js',
                format: 'es',
                sourcemap: false,
                banner
            }
        ],
        plugins: [
            resolve(),
            commonjs(),
            stripProps([
                'foo', 'this'
            ]),
        ]
    }
];
```
#### Result
```javascript
const object = {
    randomProp: 'some content...',
    foo: 'some content...',
    this: 'some more random content...'
}
```
To
```javascript
const object = {
    randomProp: 'some content...',
}
```

---

### Changelog
##### 1.0.6 (Initial)
- Fixed imports for CommonJS and ESM modules
- Added README.md