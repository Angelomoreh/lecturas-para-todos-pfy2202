module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/tests/**/*.test.{js,jsx}'],
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  setupFiles: ['<rootDir>/tests/polyfills.cjs'],
  setupFilesAfterEnv: ['<rootDir>/tests/setupTests.js'],
  moduleNameMapper: { '\\.(css)$': '<rootDir>/tests/styleMock.cjs' },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/data/**',
    '!src/mocks/**',
    '!src/store/index.js',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'html', 'lcov'],
  coverageThreshold: { global: { statements: 70, functions: 70, lines: 70 } },
}
