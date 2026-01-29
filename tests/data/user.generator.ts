import { faker } from '@faker-js/faker';

export class UserGenerator {

    static generateUsername(): string {
        return faker.internet.username();
    }

    static generateEmail(): string {
        return faker.internet.email();
    }

    static generateUniqueUsername(): string {
        const timestamp = Date.now();
        return `user_${faker.person.firstName().toLowerCase()}_${timestamp}`;
    }
}