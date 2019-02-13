"use strict";
var uuid = require("uuid");
var mongoose = require("mongoose");
var _ = require("underscore");
let pathImageLogo = "";
//const pathImageLogo = 'D:/ProjectsWeb/ext/bus/ProjectsWebextbus/static/img/upload/'
//const pathImageLogo = '/Users/terra/lomodeboa/frontend/upload'

if (process.env.NODE_ENV === "production") {
    pathImageLogo = "/usr/local/nginx/html/buscarfly.com/img/upload/";
} else {
    //pathImageLogo = "D:/ProjectsWeb/ext/bus/ProjectsWebextbus/upload/"
    pathImageLogo = "/Users/terra/lomodeboa/frontend/upload/";
}

let CompanyModel = mongoose.model("Companies_");

