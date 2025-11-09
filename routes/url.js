const express = require('express');
const {generateShortId,redirectToUrl,getAnalytics} = require('../controllers/url');    

const router = express.Router();

router.post('/',generateShortId);

router.get('/:shortId',redirectToUrl)

router.get('/analytics/:shortId',getAnalytics)


module.exports=router