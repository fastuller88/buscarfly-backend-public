"use strict";

const config = require('../../config');
var mongoose = require("mongoose");
var _ = require("underscore");
const moment = require("moment");

let Tour = mongoose.model("Tours");
let CompanyModel = mongoose.model("Companies_");
const math = require("mathjs");

//listar todos los timetables por empresa
exports.listTimeTable = function(req, res) {
    console.log(
        "Intentando recuperar en company timetables de " + req.params.companyId
    );
    const companyId = mongoose.Types.ObjectId(req.params.companyId);
    CompanyModel.findOne({ _id: companyId }, (err, company) => {
        if (err) res.status(500).send({ message: "Error: ${err}" });
        else {
            let result = company ? company.timetables : [];
            let timetables = [];
            if (result.length == 0)
                res.status(200).send({ message: "OK", data: result });

            // var getTimeTables = new Promise(function(resolve, reject){
            //   resolve("hola")
            // });
            // getTimeTables.then((res)=>{
            //   console.log(res)
            // });

            let contador = 0;
            _.each(result, timetable => {
                getToursInTimeTable(companyId, timetable._id).then(function(tours) {
                    let now = moment().format("YYYY-MM-DD");
                    //console.log(now);
                    timetable.tours = _.filter(tours, tour => {
                        return tour.shortdate == now;
                    });
                    timetable.total = tours.length;
                    timetables.push(timetable);
                    contador++;
                    if (contador == result.length) {
                        let sortTimTab = _.sortBy(timetables, "date_created");
                        res.status(200).send({ message: "OK", data: sortTimTab.reverse() });
                    }
                });
            });
        }
    });
};

// obtener los tours de un determinado timetable
var getToursInTimeTable = function(companyId, timetableId) {
    return new Promise(function(resolve, reject) {
        Tour.find({
                $and: [{ id_company: companyId }, { id_timetable: timetableId }]
            },
            (err, tours) => {
                if (err) console.log(err);
                else {
                    resolve(tours);
                }
            }
        );
    });
};

//agregar nuevo timetable
exports.newTimeTable = function(req, res) {
    console.log("Intentando registrar nuevo timetable en company");
    const data = req.body;
    const companyId = data.companyId;
    const timetable = data.data;
    timetable._id = new mongoose.Types.ObjectId();
    timetable.date_created = moment().format();

    CompanyModel.update({ _id: companyId }, { $push: { timetables: timetable } }, { upsert: true },
        (err, msg) => {
            if (err) {
                res.status(500).send({ message: err });
                console.log(err);
            } else res.status(200).send({ message: "OK", data: timetable });
        }
    );
};

//Enconrtar tours de determinada empresa y template
exports.findTours = function(req, res) {
    //console.log(req.params)
    let companyId = req.params.id;
    let timeTableId = mongoose.Types.ObjectId(req.params.idTimeTable);
    console.log(
        "Intentando encontrar timetable " +
        timeTableId +
        " de la empresa " +
        companyId
    );
    Tour.find({
            $and: [{ id_company: companyId }, { id_timetable: timeTableId }]
        },
        function(err, tours) {
            if (err) {
                console.log(err);
                res.status(500).send({ message: err });
            } else {
                //console.log(tours)
                let data = {
                    id_company: companyId,
                    id_timetable: req.params.idTimeTable
                };
                findTemplate(data).then(function(template) {
                    let name = template[0].name;
                    let result = tours.length > 0 ? tours : [];
                    let objRes = {
                        name: name,
                        tours: result
                    };
                    res.status(200).send({ message: "OK", data: objRes });
                });
            }
        }
    );
};

//new tour para un template de una company
exports.newTour = function(req, res) {
    const data = req.body;
    const companyId = mongoose.Types.ObjectId(data.companyId);
    const timetableId = mongoose.Types.ObjectId(data.timetableId);
    console.log(
        "Intentando registrar tours in tours en company " +
        companyId +
        " timetable " +
        timetableId
    );

    configTours(data).then(function(tours) {
        //console.log(tours)
        Tour.insertMany(tours, function(err) {
            if (err) res.status(500).send({ message: err });
            else res.status(200).send({ message: "OK" });
        });
    });
};

// obtener los tours de un determinado timetable
var configTours = function(data) {
    return new Promise(function(resolve, reject) {
        const companyId = mongoose.Types.ObjectId(data.companyId);
        const timetableId = mongoose.Types.ObjectId(data.timetableId);
        let contador = 0;
        let listTours = [];
        _.each(data.data, tour => {
            CompanyModel.findOne({ $and: [{ _id: companyId }] }, function(
                err,
                company
            ) {
                if (err) console.log(err);
                else {
                    let result = _.filter(company.routes, route => {
                        return route._id == tour.route._id;
                    });
                    let ruta = result[0];

                    let rutaCustom = _.map(ruta.tracks, track => {
                        let priceCustom = _.filter(track.prices, price => {
                            return price._id == tour.prices._id;
                        });
                        let departure = sumOfTimes(
                            tour.departure,
                            track.tiempo_acumulado_salida
                        );
                        let departureSplit = departure.split(":");
                        departure = departureSplit[0] + ":" + departureSplit[1];
                        let amountDayDeparture = departureSplit[2];
                        let arrival_time = sumOfTimes(
                            departure,
                            track.duracion_horas + ":" + track.duracion_minutos
                        );
                        let shortdate = moment(tour.shortdate, "YYYY-MM-DD")
                            .add(amountDayDeparture, "d")
                            .format("YYYY-MM-DD");
                        track.arrival_time = arrival_time;
                        track.prices = priceCustom[0];
                        track.departure = departure;
                        track.shortdate = shortdate;
                        track.isbooking = priceCustom[0].isbooking;
                        return track;
                    });

                    //descomentar result.tracks si se qiere conservar solo el precio del track asignado
                    //se tiene que cambiar el update en ese caso
                    result.tracks = rutaCustom;
                    //console.log(result[0]);
                    //console.log(rutaCustom);

                    let tourCustom = {
                        _id: mongoose.Types.ObjectId(),
                        id_company: companyId,
                        id_timetable: timetableId,
                        date: tour.date,
                        date_created: moment().format(),
                        shortdate: tour.shortdate,
                        departure: tour.departure,
                        lead: tour.lead,
                        overbooking: tour.overbooking,
                        route: result[0],
                        prices: tour.prices,
                        unity: tour.unity
                    };

                    //console.log(tourCustom.route);
                    listTours.push(tourCustom);
                    if (listTours.length === data.data.length) {
                        //console.log(listTours)
                        resolve(listTours);
                    }
                    //res.status(200).send({ message: "OK", data: result });
                }
            });
        });
    });
};

//agregar tours in tours para un timetable de una company
exports.updateTours = function(req, res) {
    const data = req.body;
    const companyId = mongoose.Types.ObjectId(data.companyId);
    let timetableId = mongoose.Types.ObjectId(data.timetableId);
    console.log(
        "Intentando registrar tours in timetables en company " +
        companyId +
        " timetable " +
        timetableId
    );
    let tours = _.map(data.data, tour => {
        tour.id_company = companyId;
        tour.id_timetable = timetableId;
        tour._id = mongoose.Types.ObjectId();
        return tour;
    });
    //console.log(tours);
    if (_.has(data, "date")) {
        console.log("eliminado todos los tours para " + data.date);
        //elimina los tours del dia DATE
        deleteTours(data).then(function(result) {
            configTours(data).then(function(tours) {
                Tour.insertMany(tours, function(err) {
                    if (err) res.status(500).send({ message: err });
                    else res.status(200).send({ message: "OK" });
                });
            });
        });
    }
};

//retornar los tours de un dia especifico en el timetable
exports.findToursInTimeTable = function(req, res) {
    //console.log(req.params)
    let companyId = req.params.id;
    let date = req.params.date;
    let timeTableId = mongoose.Types.ObjectId(req.params.idTimeTable);
    console.log(
        "Intentando encontrar timetable " +
        timeTableId +
        " de la empresa " +
        companyId +
        "para la fecha " +
        date
    );
    Tour.findOne({
            $and: [{ id_company: companyId }, { id_timetables: timeTableId }]
        },
        function(err, company) {
            if (err) {
                console.log(err);
                res.status(500).send({ message: err });
            } else {
                //console.log(company)
                if (company.length == 0)
                    res.status(500).send({ message: "No se ecnuentra resultados" });
                else {
                    let result = _.filter(company.timetables, timetable => {
                        return timetable._id == req.params.idTimeTable;
                    });

                    let tours = _.filter(result.tours, tour => {
                        console.log(tour);
                        return moment(tour.date).format("DD-MM-YYYY") == date;
                    });

                    console.log(tours);
                    res.status(200).send({ message: "OK", data: tours });
                }
            }
        }
    );
};

// function updateAmountTours(data) {
//   CompanyModel.findOneAndUpdate(
//     {
//       $and: [
//         { id_company: data.companyId },
//         { "timetables._id": data.timeTableId }
//       ]
//     },
//     { $set: { tours: data.tours } },
//     (err, msg) => {
//       if (err) {
//         res.status(500).send({ message: err });
//         console.log(err);
//       } else res.status(200).send({ message: "OK", data: timetable });
//     }
//   );
// }

var findTemplate = function(data) {
    return new Promise(function(resolve, reject) {
        CompanyModel.findOne({ _id: data.id_company }, (err, company) => {
            if (err) console.log(err);
            else {
                let timetable = _.filter(company.timetables, timetable => {
                    return timetable._id == data.id_timetable;
                });
                resolve(timetable);
            }
        });
    });
};

var updateTours = function(data) {
    return new Promise(function(resolve, reject) {
        const companyId = mongoose.Types.ObjectId(data.companyId);
        const timeTableId = mongoose.Types.ObjectId(data.timetableId);
        let date = data.date;
        var tours = [];
        Tour.findOne({
                $and: [{ id_company: companyId }, { "timetables._id": timeTableId }]
            },
            function(err, company) {
                if (err) {
                    console.log(err);
                } else {
                    if (company.length == 0) console.log("Nada encontrado");
                    else {
                        let result = _.filter(company.timetables, timetable => {
                            return timetable._id == data.timetableId;
                        });
                        tours = _.filter(result[0].tours, tour => {
                            return moment(tour.date).format("DD-MM-YYYY") !== date;
                        });
                        if (tours.length > 0) {
                            Tour.findOneAndUpdate({
                                    $and: [
                                        { id_company: companyId },
                                        { "timetables._id": timeTableId }
                                    ]
                                }, { $set: { "timetables.$.tours": tours } },
                                (err, company) => {
                                    if (err) console.log(err);
                                    else {
                                        console.log("eliminados correctamente");
                                        resolve();
                                    }
                                }
                            );
                        }
                    }
                }
            }
        );
    });
};

/*
ejemplo de pull varios

var updateTours2 = function(data) {
  return new Promise(function(resolve, reject) {
    const companyId = mongoose.Types.ObjectId(data.companyId);
    const timeTableId = mongoose.Types.ObjectId(data.timetableId);
    let date = moment(data.date, "DD-MM-YYYY").format("YYYY-MM-DD");
    Tour.findOneAndUpdate(
      {
        $and: [{ id_company: companyId }, { "timetables._id": timeTableId }]
      },
      { $pull: { "timetables.$.tours": { shortdate: { $eq: date } } } },
      (err, company) => {
        if (err) console.log(err);
        else {
          console.log("eliminados correctamente");
          resolve();
        }
      }
    );
  });
};

*/

var deleteTours = function(data) {
    //console.log(data)
    return new Promise(function(resolve, reject) {
        const companyId = mongoose.Types.ObjectId(data.companyId);
        const timeTableId = mongoose.Types.ObjectId(data.timetableId);
        let date = moment(data.date, "DD-MM-YYYY").format("YYYY-MM-DD");
        Tour.deleteMany({
                $and: [
                    { id_company: companyId },
                    { id_timetable: timeTableId },
                    { shortdate: date }
                ]
            },
            err => {
                if (err) console.log(err);
                else {
                    console.log("eliminados correctamente");
                    resolve();
                }
            }
        );
    });
};

//eliminar tours en el rango de dias para un template de una company
exports.deleteTours = function(req, res) {
    console.log("eliminando todos los tours para las fechas");
    let data = req.body;
    const companyId = mongoose.Types.ObjectId(data.companyId);
    let timetableId = mongoose.Types.ObjectId(data.timetableId);

    let listDates = data.dates;
    _.each(listDates, actualDate => {
        data.date = actualDate;
        //console.log(data.date);
        deleteTours(data).then(function(result) {
            console.log("se ha elimnado dia " + actualDate);
            if (listDates.indexOf(actualDate) + 1 == listDates.length) {
                res.status(200).send({ message: "ok" });
            }
        });
    });
};

//eliminar tours en el rango de dias para un template de una company
exports.deleteTimeTable = function(req, res) {
    console.log("eliminando todos los tours de un timetable");
    let data = req.body;
    const companyId = mongoose.Types.ObjectId(data.companyId);
    let timetableId = mongoose.Types.ObjectId(data.timetableId);
    //TODO: hay que verificar que no tenga ticket antes de eliminar
    let listDates = data.dates;
    _.each(listDates, actualDate => {
        data.date = actualDate;
        //console.log(data.date);
        deleteTours(data).then(function(result) {
            console.log("se ha elimnado dia " + actualDate);
            if (listDates.indexOf(actualDate) + 1 == listDates.length) {
                res.status(200).send({ message: "ok" });
            }
        });
    });
};


//hay que borrar posiblmente
exports.createBooking = function(req, res) {
    const data = req.body;
    const tourId = mongoose.Types.ObjectId(data.tourId);
    console.log("registrando booking temporal en tour " + tourId);
    const trackId = data.trackId;
    const booking = data.booking;
    const endMoment = moment().add(config.MINUTES_ALLOW_FINISH_BOOKING, 'minutes').unix();
    booking._id = new mongoose.Types.ObjectId();
    booking.tiempo_fin = endMoment;
    booking.seats = [];
    Tour.updateOne({
            $and: [
                //{ _id: tourId}, {"route.tracks.id":trackId },
                { _id: tourId }
            ]
        }, { $push: { "route.tracks.$.bookings": booking } },
        (err, resp) => {
            if (err) {
                console.log(err);
                res.status(200).send({ message: err })
            } else {
                console.log(resp);
                res.status(200).send({ message: 'OK', id_booking: booking._id })
            }
        }
    );
};





//agregar seat al booking en un tour
exports.bookingSeat = function(req, res) {
    const data = req.body;
    const tourId = mongoose.Types.ObjectId(data.tourId);
    console.log("Intentando reservar asiento " + tourId);
    const track = data.track;
    const seat = data.seat;

    //const new_seat = {numero_asiento: numero_asiento, tramo_reservado: tramo_reser}

    Tour.findOne({ _id: tourId, "seats.number": seat.number },
        (err, tour) => {
            if (err) {
                console.log(err);
                res.status(200).send({ message: err })
            } else {
                console.log(tour);
                if (!tour)
                    createSeat(tourId, seat);
                //res.status(200).send({ message: 'OK', id_booking: booking._id })
            }
        }
    );

}


function createSeat(tourId, seat) {
    Tour.updateOne({ _id: tourId }, { $push: { "seats": seat } },
        (err, res) => {
            if (err) {
                console.log(err);
                res.status(200).send({ message: err })
            } else {
                console.log(res);
            }
        }
    );
}


//recueprar asientos disponibles para un tramo
exports.getSeatsOfTour = function(req, res) {
    const tourId = req.params.idTour;
    const tramo = req.params.tramo;
    const userId = req.params.idUser;

    //const data = req.body;
    //const tourId = mongoose.Types.ObjectId(data.tourId);
    console.log("Recuperando asientos de" + tourId + " para el tramo " + tramo);
    //const trackId = data.trackId;
    //const track = data.track
    cleanSeatsVentaillaNoPaymente(tourId, tramo, userId).then(function(result) {
        findTrack(tourId, tramo).then(function(track) {
            findSeatsForTrack(tourId, track.tramo_extendido).then(function(seats) {
                res.status(200).send({ seats: seats, tramo: track.tramo_extendido })
            });

        });    
    });



}

//obtener el nombre del tramo
var findTrack = function(tourId, trackId) {
    console.log("Recuperando track de" + tourId + " para el tramo " + trackId);
    tourId = mongoose.Types.ObjectId(tourId);
    return new Promise(function(resolve, reject) {
        Tour.findOne({
                $and: [{ _id: tourId }]
            },
            (err, tours) => {
                if (err) console.log(err);
                else {
                    let track = tours.route.tracks[trackId];
                    resolve(track);
                }
            }
        );
    });
};


// limpira los asientos que no se hayan aun pagado en ventailla
var cleanSeatsVentaillaNoPaymente = function(tourId, tramo, seller) {
    console.log("Limpinado seats de" + tourId + " para el tramo " + tramo);
    tourId = mongoose.Types.ObjectId(tourId);
    return new Promise(function(resolve, reject) {
        let filtro = {
            $and: [{ _id: tourId }]
        };
        Tour.updateMany(
            filtro, 
            { $pull: { "seats.$[].booking_tracks.$": { "seller": seller} }} ,
            function(err, company) {
                if (err) {
                    console.log(err);
                    
                } else {
                    console.log(company);
                    resolve(true)
                }
            }
        );
    });

}





//obtener asientos ocuapdos
var findSeatsForTrack = function(tourId, tramo) {
    console.log("Recuperando seats de" + tourId + " para el tramo " + tramo);
    tourId = mongoose.Types.ObjectId(tourId);

    return new Promise(function(resolve, reject) {
        Tour.findOne({
                $and: [{ _id: tourId }]
            },
            (err, tours) => {
                if (err) console.log(err);
                else {
                    let seats = _.map(tours.seats, seat => {
                        if (!isTrackPartOfPath(tramo, seat.booking_tracks))
                            return seat
                    });
                    console.log(seats);
                    resolve(seats);
                }
            }
        );
    });
};


function isTrackPartOfPath(track, bookingTracks) {
    const trackSplit = track.split(" - ");
    // Para saber si hay dos tramos coincidentes en una reserva, el tramo no esta disponible
    // Recorrer cada elemento del tramo buscado y tramos reservados
    let isBooking = true;
    _.each(bookingTracks, bkt => {
        const bktSplit = bkt.name.split(" - ");
        var contadorTramos = 0;
        _.each(bktSplit, sectionBookingTrack => {
            _.each(trackSplit, sectionTrack => {
                if (sectionTrack == sectionBookingTrack)
                    contadorTramos++;
                if (contadorTramos >= 2)
                    isBooking = false;
            });
        });

    });
    return isBooking;
}




function sumOfTimes(t1, t2) {
    let times = [0, 0];
    let time_split1 = (t1 || "").split(":");
    let time_split2 = (t2 || "").split(":");
    time_split1[0] = isNaN(parseInt(time_split1[0])) ?
        0 :
        parseInt(time_split1[0]);
    time_split1[1] = isNaN(parseInt(time_split1[1])) ?
        0 :
        parseInt(time_split1[1]);

    time_split2[0] = isNaN(parseInt(time_split2[0])) ?
        0 :
        parseInt(time_split2[0]);
    time_split2[1] = isNaN(parseInt(time_split2[1])) ?
        0 :
        parseInt(time_split2[1]);

    times[0] = time_split1[0] + time_split2[0];
    times[1] = time_split1[1] + time_split2[1];

    if (times[1] >= 60) {
        const hours = (times[1] / 60) << 0;
        console.log("hours" + hours);
        times[0] += hours;
        times[1] -= 60 * hours;
    }
    let days = 0;
    if (times[0] >= 24) {
        days = math.fix(times[0] / 24);
        let tmp = simplificarDays(times[0]);
        times[0] = tmp;
    }
    return (
        ("0" + times[0]).slice(-2) + ":" + ("0" + times[1]).slice(-2) + ":" + days
    );
}

function simplificarDays(t) {
    let dias = math.fix(t / 24);
    return t - dias * 24;
}