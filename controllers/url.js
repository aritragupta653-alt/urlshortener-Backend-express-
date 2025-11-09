const express = require('express');
const {urlModel} = require('../models/url');    
const shortid = require('shortid');
const generateShortId = async(req,res)=>{
    try{
    const url = req.body.url;
    if(!url){
        return res.status(400).json({message:"URL is required"})
    }
    const shortId =shortid.generate();
    await urlModel.create({
        shortId:shortId,
        redirectUrl:url,
        visitHistory:[],

    })
    res.status(201).json({ shortId, message: "Short URL created successfully" });



    }catch(error){
        res.status(500).json({message:error.message})
    }


}
const getAnalytics = async(req,res)=>{
    try{
        const {shortId}=req.params; 
        if(!shortId){
            return res.status(400).json({message:"ShortId not found in the database"})
        }
        const urlData= await urlModel.findOne({shortId});
        res.status(200).json({totalClicks:urlData.visitHistory.length,visitHistory:urlData.visitHistory});


    }catch(error){
        res.status(500).json({message:error.message})   
    }
}

const redirectToUrl = async(req,res)=>{
    try{
        const {shortId}=req.params;
        const urlData = await urlModel.findOneAndUpdate(
            {shortId},
            {$push:{visitHistory:{timeStamp:Date.now()}}},
            {new:true}
        );
        res.redirect(urlData.redirectUrl);
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

module.exports={generateShortId,redirectToUrl,getAnalytics};