// By @fbongcam https://github.com/fbongcam

import { parse } from 'acorn';
import MagicString from 'magic-string';
import { simple as walk } from 'acorn-walk';

/**
 * Strip top-level properties from objects in the bundle.
 * @param {string[]} propNames - names of properties to remove
 */
export default function stripProps(propNames = []) {
    return {
        name: 'strip-props',
        transform(code, id) {
            // Only process JS files
            if (!id.endsWith('.js')) return null;

            const ast = parse(code, {
                ecmaVersion: 'latest',
                sourceType: 'module'
            });

            const ms = new MagicString(code);

            walk(ast, {
                ObjectExpression(node) {
                    node.properties.forEach((prop) => {
                        if (
                            prop.type === 'Property' &&
                            prop.key.type === 'Identifier' &&
                            propNames.includes(prop.key.name)
                        ) {
                            // Remove the property from source
                            ms.remove(prop.start, prop.end);

                            // Optional: remove trailing comma if present
                            if (code[prop.end] === ',') ms.remove(prop.end, prop.end + 1);
                        }
                    });
                }
            });

            return {
                code: ms.toString(),
                map: ms.generateMap({ hires: true })
            };
        }
    };
}