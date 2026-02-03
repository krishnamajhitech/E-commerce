const http = require('http');

const data = JSON.stringify({
    email: 'admin@gmail.com',
    password: 'password'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);

    let body = '';
    res.on('data', (chunk) => {
        body += chunk;
    });

    res.on('end', () => {
        try {
            const json = JSON.parse(body);
            console.log('RESPONSE:', JSON.stringify(json, null, 2));
        } catch (e) {
            console.log('RESPONSE BODY:', body);
        }
    });
});

req.on('error', (error) => {
    console.error('ERROR:', error.message);
    if (error.code === 'ECONNREFUSED') {
        console.log("Server does not appear to be running on port 5000.");
    }
});

req.write(data);
req.end();
