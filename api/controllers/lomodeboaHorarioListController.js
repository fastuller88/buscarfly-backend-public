'use strict';
const moment = require('moment');
let mongoose = require('mongoose');
var _ = require('underscore');
var _l = require('lodash');
let Tours = mongoose.model('Tours');
let tiempoHoraAntesSalida = 0
var _ = require("underscore");

exports.searchSchedules = function(req, res) {
    console.log('Intentando recuperar horarios')
    const data = req.body;
    const nowDate = moment().format("YYYY-MM-DD")

    let salida = data.salida
    let destino = data.destino

    let date_salida = data.date_salida
    let company = data.companyId
    let resultado_horarios = [];

    let horaSalida = "00:00"
    let dateSalidaConvert = moment(date_salida, "DD-MM-YYYY").format("YYYY-MM-DD")

    if (dateSalidaConvert.toString() == nowDate.toString()) {
        console.log("misma fecha")
        horaSalida = moment().add(tiempoHoraAntesSalida, "hour").format('HH:mm').toString();
    }

    let salidaCityOrElse = salida.type == 'city' ? 'city' : 'name';
    let destinoCityOrElse = destino.type == 'city' ? 'city' : 'name';

    let filter = []


    if (company == -1) {
        filter = [
            { "route.tracks.lugar_origen.city": salida.city },
            { "route.tracks.lugar_origen.country": salida.country },
            { "route.tracks.lugar_destino.city": destino.city },
            { "route.tracks.lugar_destino.country": destino.country },
        ]
    } else {
        filter = [
            { "route.tracks.lugar_origen.city": salida.city },
            { "route.tracks.lugar_origen.country": salida.country },
            { "route.tracks.lugar_destino.city": destino.city },
            { "route.tracks.lugar_destino.country": destino.country },
            { "id_company": company }
        ]
    }


    Tours.find({
            $and: filter
        },
        function(err, data) {
            if (err) {
                res.status(500).send({ message: 'Error al crear buscar horarios: ${err}' })
            } else {
                let len = data.length;
                console.log("Numero de empresas resultado :" + len)
                let tracks = [];
                _.each(data, (tour) => {
                    _.each(tour.route.tracks, track => {
                        track.idTour = tour._id;
                        if (track.isbooking && track.shortdate == dateSalidaConvert && track.departure >= horaSalida)
                            tracks.push(track);
                    });
                });

                let result = _.filter(tracks, track => {
                    return track.lugar_origen.city == salida.city && track.lugar_destino.city == destino.city
                });

                let resultado_ordenado = sortByKey(result, 'departure')
                //console.log(resultado_ordenado);
                res.send(resultado_ordenado)


                //rutaMasCorta(peticion_lorigen, peticion_ldestino)
                //let resultado_ordenado = sortByKey(resultado, 'hora_salida')
                //res.send(resultado_ordenado)

            }
        });
};


function sortByKey(array, key) {
    return array.sort(function(a, b) {
        let x = a[key];
        let y = b[key];
        return ((x < y) ? -1 : ((x > y) ? 1 : 0));
    });
}