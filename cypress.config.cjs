const { defineConfig } = require('cypress')
const coverageTask = require('@cypress/code-coverage/task')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:5174',
    viewportWidth: 1360,
    viewportHeight: 800,
    defaultCommandTimeout: 12000,
    video: false,
    setupNodeEvents(on, config) {
      coverageTask(on, config)
      return config
    },
  },
})
