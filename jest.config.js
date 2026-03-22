export default {
  testEnvironment: 'node',
  injectGlobals: false,
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {},
  testMatch: ['**/?(*.)+(test).js']
};