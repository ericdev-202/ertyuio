const express = require('express');
const mysql = require('mysql')
const cors = require('cors')
const multer = require('multer');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
const router = express.Router();




const db = mysql.createConnection({
    host: "localhost",
    user: 'root',
    password: 'Root@1234q',
    database: 'Geomird'
})
 
// Check if the database connection works
db.connect((err) => {
    if (err) {
        console.error("Database Connection Failed:", err);
    } else {
        console.log("Connected to MySQL Database");
    }
});


// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads');
  },
  filename: (req, file, cb) => {
    cb(null, `${file.originalname}`);
  }
});

const upload = multer({ storage });

// LOGIN Route
// app.post('/login', (req, res) => {
//   const { email, password } = req.body;
//   const q = "SELECT id, name, email, national_id FROM users WHERE email = ? AND password = ?";
  
//   db.query(q, [email, password], (err, data) => {
//       if (err) return res.json({ error: "Database error", details: err });
      
//       if (data.length > 0) {
//           return res.json({ status: "Success", user: data[0] });
//       } else {
//           return res.json({ status: "Failed", message: "Invalid email or password" });
//       }
//   });
// });

// LOGIN Route
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  // Include the role in the SELECT query
  const q = "SELECT id, name, email, national_id, role FROM users WHERE email = ? AND password = ?";
  
  db.query(q, [email, password], (err, data) => {
      if (err) return res.json({ error: "Database error", details: err });
      
      if (data.length > 0) {
          const user = data[0];
          // Add redirect URL based on role
          let redirectUrl = '';
          if (user.role === 'admin') {
              redirectUrl = '/home';
          } else if (user.role === 'client') {
              redirectUrl = '/client';
          } else {
              redirectUrl = '/'; // fallback or handle unknown role
          }
          return res.json({ status: "Success", user, redirect: redirectUrl });
      } else {
          return res.json({ status: "Failed", message: "Invalid email or password" });
      }
  });
});


//signup function
app.post("/signup", (req, res) => {
    const q = "INSERT INTO users (`name`,`email`,`password`,national_id) VALUES (?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.password,
        req.body.national_id
    ];
    db.query(q, [values], (err, data) => {
        if(err){
            return res.json("Error");
        }
        return res.json("user has been n added");
    });
});


//login function
// app.post("/login", (req, res) => {
//     const q = "SELECT * FROM users WHERE `email` = ? AND `password`= ?";

//     db.query(q, [req.body.email,req.body.password], (err, data) => {
//         if(err){
//             return res.json("Error");
//         }
//         if(data.length > 0){
//             return res.json("Success");
//         }else{
//             return res.json("Failed")
//         }
//     })
// })



// FETCH Related Process Records
app.get('/client-related/:userId', (req, res) => {
  const userId = req.params.userId;
  const q = "SELECT * FROM process WHERE user_id = ?";
  
  db.query(q, [userId], (err, data) => {
      if (err) return res.json({ error: "Database error", details: err });
      
      return res.json(data);
  });
});

//get clients
app.get("/clients", (req, res) => {
  const q = "SELECT id, national_id,password, name FROM users ORDER BY id DESC LIMIT 10";
  db.query(q, (err, data) => {
    if (err) return res.json("Error fetching clients");
    return res.json(data);
  });
});



//get users function
app.get('/get', (req, res)=>{
    const sql = "SELECT id, name, national_id FROM users";
    db.query(sql, (err, data)=>{
        if(err) return res.json(err);
        return res.json(data);
    })
})
//saving process function
// app.post('/process', async (req, res) => {
//     const { search, consent, mutation_nw_no, compliance_cert, valuation, title_deed, userId } = req.body;
  
//     try {
//       const result = await db.query(
//         'INSERT INTO process (search, consent, mutation_nw_no, compliance_cert, valuation, title_deed, user_id) VALUES (?,?,?,?,?,?,?)',
//         [search, consent, mutation_nw_no, compliance_cert, valuation, title_deed, userId]
//       );
//       res.status(201).json({ message: 'Subject created' });
//     } catch (err) {
//       res.status(500).json({ error: err.message });
//     }
//   });
  

app.post('/creates', upload.fields([
  { name: 'search', maxCount: 1 },
  { name: 'consent', maxCount: 1 },
  { name: 'mutation_nw_no', maxCount: 1 },
  { name: 'compliance_cert', maxCount: 1 },
  { name: 'valuation', maxCount: 1 },
  { name: 'title_deed', maxCount: 1 }
]), (req, res) => {
  const userId = req.body.users;
  const jobDescription = req.body.Job_Description;

  const search = req.files['search']?.[0]?.filename || null;
  const consent = req.files['consent']?.[0]?.filename || null;
  const mutation_nw_no = req.files['mutation_nw_no']?.[0]?.filename || null;
  const compliance_cert = req.files['compliance_cert']?.[0]?.filename || null;
  const valuation = req.files['valuation']?.[0]?.filename || null;
  const title_deed = req.files['title_deed']?.[0]?.filename || null;

  // You can optionally check if at least one file is uploaded
  if (!jobDescription && !search && !consent && !mutation_nw_no && !compliance_cert && !valuation && !title_deed) {
    return res.status(400).json({ Error: "Job description or at least one file is required." });
  }

  const sql = `INSERT INTO process 
    (Job_Description,search, consent, mutation_nw_no, compliance_cert, valuation, title_deed, user_id) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  const values = [
    jobDescription,
    search,
    consent,
    mutation_nw_no,
    compliance_cert,
    valuation,
    title_deed,
    userId
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.json({ Error: "Insert failed" });
    }
    return res.json({ Status: "Success" });
  });
});

  
  app.get('/processes', (req, res) => {
    const sql = `
      SELECT 
        p.id,
        p.Job_Description,
        p.search,
        p.consent,
        p.mutation_nw_no,
        p.compliance_cert,
        p.valuation,
        p.title_deed,
        u.id as user_id,
        u.name AS name
      FROM process p
      JOIN users u ON p.user_id = u.id
    `;
  
    db.query(sql, (err, data) => {
      if (err) return res.status(500).json(err);
      return res.json(data);
    });
  });

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// app.use('/uploads', express.static('uploads'));

// PATCH endpoint to update process files
app.patch('/update-process/:id', upload.any(), (req, res) => {
  const id = req.params.id;

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const file = req.files[0]; // Only one file expected
  const fieldName = file.fieldname;
  const fileName = file.filename;

  const allowedFields = ['search', 'consent', 'mutation_nw_no', 'compliance_cert', 'valuation', 'title_deed'];

  // Validate field
  if (!allowedFields.includes(fieldName)) {
    return res.status(400).json({ error: 'Invalid file field uploaded' });
  }

  // Prepare query
  let sql = `UPDATE process SET ${fieldName} = ?`;
  const values = [fileName];

  if (req.body.users) {
    sql += `, user_id = ?`;
    values.push(req.body.users);
  }

  sql += ` WHERE id = ?`;
  values.push(id);

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Database update error:", err);
      return res.status(500).json({ Error: "Update failed" });
    }

    return res.json({ Status: "Success" });
  });
});





app.listen(8800,'10.10.3.6',()=> {
    console.log("listening");
})