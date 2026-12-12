import type { Config } from 'jest';
import nextJest from 'next/jest.js';

// next/jest wires the Next compiler, CSS/font mocks and .env loading (not .env.local: tests stay deterministic).
const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
};

export default createJestConfig(config);
