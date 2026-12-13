const bcrypt = require('bcrypt')

const User = require('../models/user')

let home = (req, res) => {
    res.render('home.ejs', {
        title: 'Home'
    })
}

const showSignUpForm = (req, res) => {
    res.render('auth/sign-up.ejs', {
        title: 'Sign Up'
    })
}

const signUp = async (req, res) => {
    
    const userInDatabase = await User.findOne({ username: req.body.username })
    
    if (userInDatabase) {
        return res.send('Username already taken')
    }
    
    if (req.body.password !== req.body.confirmPassword) {
        return res.send('Password and Confirm Password must match')
    }
    
    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword

    await User.create(req.body)
    res.send('Form submitted!')
}

const showSignInForm = (req, res) => {
    res.render('auth/sign-in.ejs', {
        title: 'Sign In'
    })
}


module.exports = {
    home,
    showSignUpForm,
    signUp,
    showSignInForm,
}