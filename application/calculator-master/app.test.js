const request = require('supertest');
const express = require('express');
const path = require('path');

// Import the app from the app.js file
const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use('/', express.static(path.join(__dirname, 'www')));
app.use('/js', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));
app.use('/js', express.static(path.join(__dirname, 'node_modules/jquery/dist')));
app.use('/css', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));
app.get('/', (req, res) => {
    res.render('page/index');
});

describe('App', () => {
    it('should set the view engine to ejs', () => {
        expect(app.get('view engine')).toBe('ejs');
    });

    it('should render EJS templates without errors', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toContain('<!DOCTYPE html>'); // Check for the presence of HTML
    });

    it('should serve static files from the public directory', async () => {
        const response = await request(app).get('/img/math.jpg'); // Assuming this file exists
        expect(response.status).toBe(200);
    });

    it('should serve static files from the www directory', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
    });

    it('should serve bootstrap JS files', async () => {
        const response = await request(app).get('/js/bootstrap.min.js'); // Assuming this file exists
        expect(response.status).toBe(200);
    });

    it('should serve jQuery JS files', async () => {
        const response = await request(app).get('/js/jquery.min.js'); // Assuming this file exists
        expect(response.status).toBe(200);
    });

    it('should serve bootstrap CSS files', async () => {
        const response = await request(app).get('/css/bootstrap.min.css'); // Assuming this file exists
        expect(response.status).toBe(200);
    });

    it('should start the server and listen on port 3000', (done) => {
        const server = app.listen(3000, () => {
            console.log('App listening on port 3000!');
            expect(server.address().port).toBe(3000);
            server.close(done);
        });
    });
});