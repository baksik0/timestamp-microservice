// index.js
// where your node app starts

// init project
process.env.TZ = 'UTC';

var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static(__dirname + '/public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


app.get('/api/:date?', function (req, res) {
  const input = req.params.date;
  let date = new Date();

  if (input !== undefined) {
    const value = /^[+-]?\d+$/.test(input.trim()) ? Number(input) : input;
    date = new Date(value);
  }

  const unix = date.getTime();
  if (Number.isNaN(unix)) {
    return res.json({ error: 'Invalid Date' });
  }

  res.json({ unix, utc: date.toUTCString() });
});



// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
