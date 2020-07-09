'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var mongoose = require('mongoose');
const moment = require('moment')
const axios = require("axios");
var services = require('../../services/');
moment.locale('es');
var _ = require('underscore');
var fs = require('fs');
const config = require('../../../config');
var PATH_SITEMAP = config.PATH_SITEMAP;

const limitLinksPerXml = 50000



let TourServices = mongoose.model('TourServices');


exports.createSiteMapXmlBCF = function(req, res) {
    console.log("crear sitemap bcf")
    let data = req.body;
    createSiteMapXml(data, res);
}


async function createSiteMapXml(data, res) {
    try {
        console.log("Creando sitemap xml");
        let tourServices = await getTourServices();
        let places = await getPlacesFromService(tourServices[0]);
        let links = await builtLinks(places);
        let totalGroups = links.length > limitLinksPerXml ? links.length / limitLinksPerXml : 1
        console.log("Total de grupos ha crear :" + totalGroups)
        let groupsLinks = _.chunk(links, limitLinksPerXml) 
        // console.log(groupsLinks)
        let resw = await writeXmlFile(groupsLinks)
        console.log(resw)

        res.status(200).send({ message: 'OK' });
    } catch (e) {
        console.log(e)
        res.status(500).send({ message: e })
    }

}


function getTourServices() {
    return new Promise((resolve, reject) => {
        TourServices.find({}, function(err, tourServices) {
            if (err)
                reject({})
            resolve(tourServices)
        });
    })
}

function getPlacesFromService(service) {
    return new Promise((resolve, reject) => {
        try {
            console.log("recuperando lugares de " + service.url_service);
            let config = {
                headers: {
                    Authorization: 'Bearer ' + service.token_service
                }
            }
            axios.get(service.url_service + 'places', config)
                .then(response => {
                    let places = response.data
                    console.log("Lugares recuperados: " + places.length)
                    resolve(places)
                })
                .catch(e => {
                    console.log(e);
                    reject({})
                });
        } catch (e) {
            console.log(e);
            reject({})
        }
    });

}

function getSiteMapCompost(link, date) {
    return `<url><loc>https://www.buscarfly.com/${link}</loc><lastmod>${date}</lastmod></url>`
}

function builtLinks(places) {
    return new Promise((resolve, reject) => {
        let date = moment().format();
        let links = []
        let originPlaces = JSON.parse(JSON.stringify(places));
        let arrivalPlaces = JSON.parse(JSON.stringify(places));
        _.each(originPlaces, departure => {
            _.each(arrivalPlaces, arrival => {
                if (departure.name !== arrival.name) {
                    let ori = departure.name
                    let dest = arrival.name
                    ori = ori.split(' ').join('%20')
                    dest = dest.split(' ').join('%20')
                    let link = "bus/" + ori + "/" + dest
                    links.push(getSiteMapCompost(link, date))
                }
                if (originPlaces.indexOf(departure) + 1 == originPlaces.length) {
                    resolve(links)
                }                
            })
        })
    });
}

function writeXmlFile(groups) {
    return new Promise((resolve, reject) => {
    	let date = moment().format();
        console.log("ecribir xml, total de links: " + (groups.length * limitLinksPerXml))
        const head = "<?xml version='1.0' encoding='UTF-8'?><urlset xmlns='http://www.sitemaps.org/schemas/sitemap/0.9' xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance' xsi:schemaLocation='http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd'>"
        const basic = `<url><loc>https://www.buscarfly.com/</loc><lastmod>${date}</lastmod></url><url><loc>https://www.buscarfly.com/company/about-us</loc><lastmod>${date}</lastmod></url><url><loc>https://www.buscarfly.com/company/terms</loc><lastmod>${date}</lastmod></url><url><loc>https://www.buscarfly.com/company/privacy</loc><lastmod>${date}</lastmod></url>`
        const tail = "</urlset>";
        var fs = require('fs');

        _.each(groups, group => {
            var stream = fs.createWriteStream("sitemap" + groups.indexOf(group) + ".xml");
            stream.once('open', function(fd) {
            	 stream.write(head + "\n");
            	 stream.write(basic + "\n");
                    _.each(group, link => {
                        stream.write(link + "\n");
                        // console.log("write line: " + links.indexOf(link))
                        if (group.indexOf(link) + 1 == group.length) {
                            stream.write(tail);
                            stream.end();
                            console.log("Archivo sitemap" + groups.indexOf(group) + ".xml escrito")
                            if (groups.indexOf(group) + 1 == groups.length) {
                                console.log("todos los links procesados")
                                resolve("OK")
                            }                             
                        }  
                })
            });                                    
        });   
    });
}