const helmet = require('helmet');
app.use(helmet());

// Customize as needed:
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", 'https://trusted.cdn.com'],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  })
);

app.use(helmet.referrerPolicy({ policy: 'strict-origin-when-cross-origin' }));
app.use(helmet.permissionsPolicy({
  features: {
    geolocation: ["'none'"],
    microphone: ["'none'"],
    camera: ["'none'"],
  },
}));

