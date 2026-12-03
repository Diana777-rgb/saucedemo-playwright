export interface User {
  username: string;
  password: string;
}

export const standardUser: User = {
  username: 'standard_user',
  password: 'secret_sauce',
};

export const customer = {
  firstName: 'Ivan',
  lastName: 'Petrov',
  postalCode: '123456',
};
