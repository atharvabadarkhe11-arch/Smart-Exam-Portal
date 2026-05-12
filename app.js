const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const path = require("path");
const mongoose = require("mongoose");
const passport = require("passport");
const flash = require("connect-flash");
const session = require("express-session");
const methodOverride = require("method-override");
const seedDB = require("./seeds");
const ActivityLog = require("./models/ActivityLog");

try {
  require("fs")
    .readFileSync(path.join(__dirname, ".env"), "utf8")
    .split(/\r?\n/)
    .forEach((line) => {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (match && !process.env[match[1].trim()]) {
        process.env[match[1].trim()] = match[2].trim();
      }
    });
} catch (err) {}

const app = express();
//database
const db = process.env.MONGO_URI || require("./config/keys").mongoURI;
const PORT = process.env.PORT || 3000;

// passport config
require("./config/passport")(passport);

//mongoose connection
mongoose
  .connect(db, {
    useCreateIndex: true,
    useFindAndModify: false,
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000,
  })
  .then(() => {
    console.log("Database connected successfully");
    seedDB();
  })
  .catch((err) => {
    console.log("Database connection failed:", err.message);
    console.log("Set MONGO_URI to a working MongoDB connection string, then restart the app.");
  });

// app.use(cors);
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

const rateBuckets = {};
app.use((req, res, next) => {
  const key = req.ip;
  const now = Date.now();
  rateBuckets[key] = (rateBuckets[key] || []).filter((time) => now - time < 60000);
  rateBuckets[key].push(now);
  if (rateBuckets[key].length > 180) {
    return res.status(429).send("Too many requests. Please wait and try again.");
  }
  next();
});

app.use((req, res, next) => {
  if (["POST", "PUT", "DELETE"].includes(req.method)) {
    const origin = req.get("origin");
    if (origin && !origin.includes(req.get("host"))) {
      return res.status(403).send("Invalid request origin");
    }
  }
  next();
});

//EJS
app.use(expressLayouts);
app.set("view engine", "ejs");
// flash
app.use(flash());
//BodyParser
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
//public
app.use(express.static(path.join(__dirname, "public")));
// Express session
app.use(
  session({
    secret: process.env.SESSION_SECRET || "change-this-secret",
    resave: true,
    saveUninitialized: true,
  })
);

// Passport MiddleWare
app.use(passport.initialize());
app.use(passport.session());
//global vars
app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  res.locals.error = req.flash("error");
  res.locals.User = req.user;
  // req.session.lastAccess = new Date().getTime();
  next();
});
//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  function clean(value) {
    if (typeof value === "string") return value.trim();
    if (Array.isArray(value)) return value.map(clean);
    if (value && typeof value === "object") {
      Object.keys(value).forEach((key) => {
        if (key.startsWith("$") || key.includes(".")) {
          delete value[key];
        } else {
          value[key] = clean(value[key]);
        }
      });
    }
    return value;
  }
  req.body = clean(req.body);
  next();
});
app.use((req, res, next) => {
  if (req.user && ["POST", "PUT", "DELETE"].includes(req.method)) {
    ActivityLog.create({
      userId: req.user._id,
      userType: req.user.userType,
      action: `${req.method} ${req.path}`,
      ip: req.ip,
    }).catch(() => {});
  }
  next();
});


//Routes
app.use(require("./Routes/index"));
app.use(require("./Routes/user"));
 
app.use("/signup", require("./Routes/signup"));
app.use("/courses", require("./Routes/courses"));
app.use("/question", require("./Routes/question"));
app.use("/exam", require("./Routes/exam"));
app.use("/results", require("./Routes/results"));
app.use("/students", require("./Routes/students"));
app.use("/logs", require("./Routes/logs"));
app.use("/bank", require("./Routes/bank"));
app.use("/notifications", require("./Routes/notifications"));
app.use("/attendance", require("./Routes/attendance"));
app.use("/exports", require("./Routes/exports"));
app.use("/docs", require("./Routes/docs"));
app.use("/password", require("./Routes/password"));

app.listen(PORT, () => console.log(`listening at http://localhost:${PORT}`));
