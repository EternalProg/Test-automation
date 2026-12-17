import { test, expect } from '@playwright/test';

// Рівень API піраміди тестування: швидкі HTTP-перевірки контракту вебзастосунку без запуску браузера
test.describe('API та HTTP-контракт вітрини Swag Labs', () => {
  test('головна сторінка повертає HTTP 200 та HTML із заголовком Swag Labs', async ({
    request,
  }) => {
    const response = await request.get('/');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
    const body = await response.text();
    expect(body).toContain('<title>Swag Labs</title>');
  });

  test('manifest.json повертає валідний JSON із назвою застосунку', async ({
    request,
  }) => {
    const response = await request.get('/manifest.json');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const manifest = (await response.json()) as {
      short_name?: string;
      name?: string;
    };
    expect(manifest.short_name).toBe('Swag Labs');
  });

  test('HEAD-запит до кореня повертає HTTP 200 без тіла відповіді', async ({
    request,
  }) => {
    const response = await request.head('/');
    expect(response.status()).toBe(200);
    expect((await response.body()).length).toBe(0);
  });

  test('статичний ресурс favicon.ico доступний зі статусом 200', async ({
    request,
  }) => {
    const response = await request.get('/favicon.ico');
    expect(response.status()).toBe(200);
    expect((await response.body()).length).toBeGreaterThan(0);
  });
});
