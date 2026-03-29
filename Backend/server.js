const express = require('express');  // Creates a Server
const mongoose = require('mongoose'); //Connects to Database
const cors = require('cors'); // allow frontend to talk to backend
const multer = require('multer'); //Handles the image Uploads
const path = require('path') //help with file paths like.jpg ,png

const app = express(); //app = my server

//Middleware
app.use(cors()); //Lets frontedn access backend
app.use(express.json()); //lets server understand server data
app.use('/uploads', express.static('uploads')); //Makes uploaded image accessible (FIXED PATH)

//Routes
app.use('/api/builds' , require('./routes/builds'));


const storage = multer.diskStorage(
    {
        destination : './uploads', //Save images in uplaods folder
        filename : ( req , file , cb ) =>
        {
            cb( null , Date.now() + path.extname(file.originalname)); //prevents dublicate image name
        }
    }
);

//Handles file type validation (only images)
const upload = multer({ 
    storage,
    fileFilter : (req , file , cb) =>
    {
        const allowed = ['.jpg', '.jpeg', '.png'];
        const ext = path.extname(file.originalname).toLowerCase();

        if (allowed.includes(ext))
        {
            cb(null , true);
        }
        else
        {
            cb(new Error('Only images are allowed'));
        }
    }
}); //you can use upload in routes

//MongoDb connection
mongoose.connect( 'mongodb://localhost:27017/minecraft' )
    .then( () => console.log("Connected to MongoDB"))
    .catch( err => console.log(err) );

const buildSchema = new mongoose.Schema(  //Defined how data looks in database
    {
        title : String,
        description : String,
        category : String,
        imageUrl : String,
        createdAt : { type : Date , default : Date.now }
    }
);
const Build = mongoose.models.Build || mongoose.model('Build', buildSchema); //This is your Table

app.get( '/api/builds' , async (req , res) =>
    {
        try 
        {
            const builds = await Build.find().sort(
                {
                    createdAt : -1
                }
            ); //FIXED sorting
            res.json(builds);
        }
        catch (err)
        {
            res.status(500).json({ error : err.message});
        }
    }
);

app.post( '/api/builds' , upload.single('image') , async (req ,res) =>
    {
        try {
            const { title, description, category } = req.body;
            const imageUrl = req.file ? `/uploads/${req.file.filename}` : ''; //FIXED crash issue
            
            const build = new Build({ title, description, category, imageUrl });
            await build.save();
            
            res.json(build);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
)

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});