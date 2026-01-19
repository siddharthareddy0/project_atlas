const request = require('supertest');
const app = require('../src/app');

test('Health endpoint should return success message', async () => {
  const response = await request(app).get('/health');
  expect(response.text).toBe('Application is running fine');
});
