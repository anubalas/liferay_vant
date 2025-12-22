const request = require('supertest');
const express = require('express');
const path = require('path');

const app = express();

// set the view engine to ejs
app.set('view engine', 'ejs');
// use res.render to load up an ejs view file
app.use(express.static("public"));

// prepare server
app.use('/', express.static(__dirname + '/www')); // redirect root
app.use('/js', express.static(__dirname + '/node_modules/bootstrap/dist/js')); // redirect bootstrap JS
app.use('/js', express.static(__dirname + '/node_modules/jquery/dist')); // redirect JS jQuery
app.use('/css', express.static(__dirname + '/node_modules/bootstrap/dist/css')); // redirect CSS bootstrap

// index page
app.get('/', function(req, res) {
    res.render('page/index');
});

describe('GET /', () => {
    it('should render the index page with status 200', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        expect(res.text).toContain('index'); // Assuming the rendered HTML contains the word 'index'
    });
});

jest.mock('./app', () => {
  const originalModule = jest.requireActual('./app');
  return {
    ...originalModule,
    listen: jest.fn((port, callback) => {
      callback();
    }),
  };
});

describe('Server', () => {
  it('should start and listen on port 3000', (done) => {
    const consoleSpy = jest.spyOn(console, 'log');
    app.listen(3000, () => {
      expect(consoleSpy).toHaveBeenCalledWith('App listening on port 3000!');
      consoleSpy.mockRestore();
      done();
    });
  });
});
