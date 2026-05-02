var express = require('express') ;
var router = express.Router();

router.get('/',sum)

function sum(request, response) {
const {a,b}=request.query;
console. log("sum of two numbers",a,b)
const result = parseInt(a) + parseInt(b);
return response.send(result.toString());
}

module.exports=router