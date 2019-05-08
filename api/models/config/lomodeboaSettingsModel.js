'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var SettingsSchema = new Schema({
    name: String,
    value: String,

});

module.exports = mongoose.model('Settings', SettingsSchema);