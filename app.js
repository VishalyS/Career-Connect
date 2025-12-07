require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const connectDB = require('./src/config/db');

const app = express();

<<<<<<< HEAD
// Connect to MongoDB
connectDB();
=======
// Connect to MongoDB only when running the server directly
>>>>>>> b73eb81 (Initial commit)

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  session({
    secret: process.env.JWT_SECRET || 'secret',
    resave: false,
    saveUninitialized: true,
  })
);

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Static files
app.use(express.static(path.join(__dirname, 'src/public')));

// Routes
app.get('/', (req, res) => {
  res.render('landing', { 
    title: 'CareerConnect - Choose Your Path',
    user: null,
    isStudent: false,
    isMentor: false
  });
});

app.use('/auth', require('./src/routes/authRoutes'));
app.use('/', require('./src/routes/generalRoutes'));
app.use('/assessment', require('./src/routes/assessmentRoutes'));
app.use('/learning', require('./src/routes/learningRoutes'));
app.use('/community', require('./src/routes/communityRoutes'));
app.use('/jobs', require('./src/routes/jobRoutes'));
app.use('/resume', require('./src/routes/resumeRoutes'));

// 404 Error handler
app.use((req, res) => {
  res.status(404).render('error', { 
    title: '404 - Not Found', 
    message: 'Page not found',
    user: req.session?.user || null,
    isStudent: req.session?.user?.role === 'student',
    isMentor: req.session?.user?.role === 'mentor'
  });
});


// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { 
    title: 'Server Error', 
    message: err.message || 'Something went wrong!',
    user: req.session?.user || null,
    isStudent: req.session?.user?.role === 'student',
    isMentor: req.session?.user?.role === 'mentor'
  });
});


<<<<<<< HEAD
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
=======
const PORT = parseInt(process.env.PORT, 10) || 5000;
if (require.main === module) {
  // Connect to MongoDB and start server when running directly.
  (async () => {
    try {
      await connectDB();

      const maxRetries = 10;
      let port = PORT;
      let started = false;

      for (let attempt = 0; attempt < maxRetries && !started; attempt++) {
        try {
          await new Promise((resolve, reject) => {
            const server = app.listen(port);
            server.on('listening', () => {
              console.log(`Server running on http://localhost:${port}`);
              started = true;
              resolve();
            });
            server.on('error', (err) => {
              reject(err);
            });
          });
        } catch (err) {
          if (err && err.code === 'EADDRINUSE') {
            console.warn(`Port ${port} is in use. Trying port ${port + 1}...`);
            port += 1;
          } else {
            console.error('Failed to start server:', err);
            process.exit(1);
          }
        }
      }

      if (!started) {
        console.error(`Unable to start server after ${maxRetries} attempts.`);
        process.exit(1);
      }
    } catch (err) {
      console.error('Startup error:', err);
      process.exit(1);
    }
  })();
}

module.exports = app;
>>>>>>> b73eb81 (Initial commit)
