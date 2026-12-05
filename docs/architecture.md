# Backend architecture

[README](../README.md) · [Workflow](booking-workflow.md) · [Models](data-model.md)

## Service boundaries

BuscarFly Backend manages commercial configuration and booking documents. Tururuta manages operational transport data. BuscarFly Frontend uses both: it calls Tururuta for places, schedules and seats while using BuscarFly for service definitions, affiliate payment methods, fee settings and booking lookup.

| Layer | Source | Responsibility |
| --- | --- | --- |
| Application registration | `app.js` | Load model and route modules |
| HTTP startup | `server.js` | Start the application server |
| Commercial routes | `api/routes/admin/lomodeboaAdminRoutes.js` | Seven commercial/configuration operations |
| Account routes | `api/routes/users/lomodeboaUserListRoutes.js` | Two password-reset operations |
| Controllers | `api/controllers/admin/` | Read configuration and coordinate booking-related operations |
| Models | `api/models/` | Nine registered MongoDB document models |
| Service helpers | `api/services/` | Authentication and message preparation/delivery |

## Responsibility matrix

| Step | BuscarFly Frontend | BuscarFly Backend | Tururuta Backend |
| --- | --- | --- | --- |
| Discover transport services | Select returned service context | Read `TourServices` | Provide transport endpoints |
| Search schedules | Build query and filter results | Supply service directory | Search places and dated journeys |
| Select seats | Manage state and emit socket events | — | Persist hold/release requests; host socket rooms |
| Review price | Calculate category fares and fee summary | Supply affiliate methods and settings | Supply journey fare data |
| Request booking | Assemble passengers, payment and journey context | Declare booking coordination and record helpers | Transport booking operation |
| Retrieve booking | Present booking/tickets | Query `Booking.id_booking` | — |

## Additional integration

The sitemap controller obtains transport services and queries their `places` endpoint to construct route-discovery links. This is a server-to-server place lookup, separate from the browser's own place requests.

## Source references

- [app.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/app.js)
- [api/routes/admin/lomodeboaAdminRoutes.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js)
- [api/routes/users/lomodeboaUserListRoutes.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/users/lomodeboaUserListRoutes.js)
- [api/controllers/admin/lomodeboaPlacesController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaPlacesController.js)
- [api/controllers/admin/lomodeboaBookingController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaBookingController.js)
