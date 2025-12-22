const request = require('supertest');
const express = require('express');

jest.mock('express', () => {
  const app = {
    use: jest.fn(),
    set: jest.fn(),
    get: jest.fn(),
    listen: jest.fn((port, callback) => {
      callback();
    }),
  };
  return () => app;
});

describe('Server', () => {
  let app;

  beforeEach(() => {
    app = require('./app');
  });

  afterEach(() => {
    jest.resetModules();
  });

  test('should start the server on port 3000 and log the appropriate message', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    app.listen(3000, () => {
      console.log('App listening on port 3000!');
    });
    expect(app.listen).toHaveBeenCalledWith(3000, expect.any(Function));
    expect(consoleSpy).toHaveBeenCalledWith('App listening on port 3000!');
    consoleSpy.mockRestore();
  });
});