import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  // React Compiler advisory rules added in eslint-plugin-react-hooks 7.
  // They were not part of the project's previous lint setup and flag
  // intentional patterns (lazy store init in a ref, PDF layout counters,
  // effect-driven export state), so keep them off.
  {
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/immutability': 'off',
    },
  },
  globalIgnores(['.next/**', 'node_modules/**', 'next-env.d.ts']),
]);
