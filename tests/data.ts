// Облікові дані Swag Labs публічні й подані на сторінці входу.
// У реальному проєкті такі значення передаються через змінні середовища.
export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  slow: { username: 'performance_glitch_user', password: 'secret_sauce' },
} as const;
