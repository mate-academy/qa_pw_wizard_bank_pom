import { faker } from '@faker-js/faker';

/*
 * A random suffix keeps the generated values different from the default
 * customers, so the search always returns only the created customer.
 */
export function generateCustomer() {
  return {
    firstName: `${faker.person.firstName()}${faker.string.alpha(5)}`,
    lastName: `${faker.person.lastName()}${faker.string.alpha(5)}`,
    postCode: faker.location.zipCode(),
  };
}
