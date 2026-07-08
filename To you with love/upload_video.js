// Upload video using Firebase Storage REST API
const https = require('https');
const fs = require('fs');
const path = require('path');

const Configstore = require('C:\\Users\\raira\\AppData\\Roaming\\npm\\node_modules\\firebase-tools\\node_modules\\configstore');
const configstore = new Configstore('firebase-tools');
const tokens = configstore.get('tokens');
const accessToken = tokens.access_token;

const filePath = path.join(__dirname, 'assets', 'video', 'honeybee_vinyl_record.mp4');
const fileBuffer = fs.readFileSync(filePath);
const fileSize = fileBuffer.length;

// Try Firebase Storage REST API (different from GCS API)
// Firebase Storage URL format
const bucket = 'jeanne-letter-64eea.firebasestorage.app';
const objectName = encodeURIComponent('videos/honeybee_vinyl_record.mp4');
const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o?name=${objectName}&uploadType=media`;

console.log('Uploading to:', uploadUrl);
console.log('File size:', fileSize);

const options = {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'video/mp4',
    'Content-Length': fileSize,
    'X-Goog-Upload-Content-Length': fileSize,
  },
};

const req = https.request(uploadUrl, options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    if (res.statusCode === 200 || res.statusCode === 201) {
      const obj = JSON.parse(data);
      const token = obj.downloadTokens;
      const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o/${objectName}?alt=media&token=${token}`;
      console.log('\nSUCCESS!');
      console.log('Download URL:', publicUrl);
    } else {
      console.error('Failed:', res.statusCode);
      console.error(data.substring(0, 500));
    }
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
  process.exit(1);
});

req.write(fileBuffer);
req.end();
