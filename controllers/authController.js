const users = require('../data/users');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');



exports.login = async (req, res)=>{
    console.log('Login request body:', req.body);
    const { email, password } = req.body;

    const user = users.find(u=>u.email === email);

    if(!user){
        return res.status(400).json({message: "Envaild user or"});
    }

    console.log('incoming password:', password);
console.log('stored hash:', user.password);
    const match = await bcrypt.compare(password, user.password);
    console.log('bcrypt.compare result:', match);
    if(!match){
        return res.status(400).json({message: "Envaild "});
    }

    const token = jwt.sign(
       { id:user.id, email: user.email },
       'SECRET_KEY',
       { expiresIn: '1h' }
    );
      res.json({ message: "Login s", token });

}

