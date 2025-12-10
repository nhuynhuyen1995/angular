import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

export const environment = {
  production: false,
  application: {
    baseUrl,
    name: 'BookStore Admin',
    logoUrl: '',
  },
  oAuthConfig: {
    issuer: 'https://localhost:5000',
    redirectUri: baseUrl,
    clientId: 'AbpTest_BookStore_Admin',
    responseType: 'code',
    scope: 'offline_access AbpTest.BookStore.Admin',
    requireHttps: true,
  },
  apis: {
    default: {
      url: 'https://localhost:5003',
      rootNamespace: 'AbpTest.BookStore.Admin',
    },
  },
} as Environment;
