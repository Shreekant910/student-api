
const logger = (req,res,next) => {
    console.log(`${req.method} ${req.url} and Time : ${new Date().toISOString()} shree`);
    next();
}
// function logger(req,res,next){
//      console.log(${req.method} ${req.url} and Time : ${new Date().toISOString()});
//       next(); } 
//       module.exports = logger;
// this is function declartion it is hoisted arrow function is not hoisted
module.exports = logger;