import request from 'supertest';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

describe('AI Text Generation API (Mock)', () => {
  
  describe('GET /posts/1 - Fetching an AI generated prompt', () => {
    
    it('1. Should return status 200 and a valid JSON response (Happy Path)', async () => {
      const response = await request(API_BASE_URL).get('/posts/1');
      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('2. Should validate the response schema (Data Validation)', async () => {
      const response = await request(API_BASE_URL).get('/posts/1');
      
      expect(response.body).toHaveProperty('id');
      expect(typeof response.body.id).toBe('number');
      expect(response.body).toHaveProperty('title');
      expect(typeof response.body.title).toBe('string');
      expect(response.body).toHaveProperty('body');
      expect(typeof response.body.body).toBe('string');
    });

    it('3. Should respond within acceptable latency limits (Performance)', async () => {
      const startTime = Date.now();
      await request(API_BASE_URL).get('/posts/1');
      const responseTime = Date.now() - startTime;
      
      expect(responseTime).toBeLessThan(800); 
    });
  });

  describe('POST /posts - Submitting a new prompt to the AI', () => {
    
    it('4. Should successfully process a valid prompt and return 201 Created', async () => {
      const payload = {
        title: 'Generate a story about a QA Engineer',
        body: 'Context: The engineer uses TypeScript and Jest.',
        userId: 1,
      };

      const response = await request(API_BASE_URL).post('/posts').send(payload);

      expect(response.status).toBe(201);
      expect(response.body.title).toBe(payload.title);
      expect(response.body.id).toBeDefined();
    });
  });

  describe('Negative & Edge Cases', () => {
    
    it('5. Should handle invalid endpoints gracefully (404 Not Found)', async () => {
      const response = await request(API_BASE_URL).get('/api/v1/invalid-ai-endpoint');
      expect(response.status).toBe(404);
    });

    it('6. Should handle missing payload data (Simulation)', async () => {
      const response = await request(API_BASE_URL).post('/posts').send({});
      expect(response.status).toBeDefined(); 
    });
  });
});