# HTTP API reference

[README](../README.md) · [Booking contract](booking-workflow.md)

Nine routes are registered in the reviewed backend. Seven have call sites in the reviewed BuscarFly frontend; the two account-reset operations are documented separately from the passenger journey. Source paths retain `/lomodeboa`; deployment base URLs are not included.

The seven commercial routes declare `middleware.ensureAuthenticated(roles.super)`. The reset routes are registered without that middleware. These labels report route registration, not a security assessment. Parameters and response descriptions below come from source inspection; they are not a generated validation schema.

## `GET /lomodeboa/buscarfly/find/affiliate/:domain`

Find an enabled affiliate by domain and populate payment methods; use the default method when its configured method list is empty.

**Handler:** `lomodeboaAffiliateAndPaymentsController.getAffiliates`. **Declared access:** `roles.super` middleware.

**Path parameters:** `domain`.

**Response:** `{ payments, affiliate }`; affiliate contains name, domain, id and logo.

**Frontend references:** [src/components/booking/Booking.vue:934](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L934)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:15](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L15) · [api/controllers/admin/lomodeboaAffiliateAndPaymentsController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaAffiliateAndPaymentsController.js)

## `GET /lomodeboa/buscarfly/services`

Return the registered transport-service documents.

**Handler:** `lomodeboaTourServicesController.getAllTourServices`. **Declared access:** `roles.super` middleware.

**Response:** Array of `TourServices` documents.

**Frontend references:** [src/components/HomeBelowFold.vue:513](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L513), [src/components/booking/Booking.vue:950](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L950), [src/components/search/SearchMain.vue:398](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L398), [src/components/search/schedule/SearchSchedule.vue:927](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L927)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:19](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L19) · [api/controllers/admin/lomodeboaTourServicesController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaTourServicesController.js)

## `GET /lomodeboa/buscarfly/settings`

Return named settings used by the frontend fee summary.

**Handler:** `lomodeboaSettingsController.getSettings`. **Declared access:** `roles.super` middleware.

**Response:** Array of `Settings` documents.

**Frontend references:** [src/components/booking/SummaryTrip.vue:201](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/SummaryTrip.vue#L201), [src/components/booking/SummaryPricesTrip.vue:201](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/SummaryPricesTrip.vue#L201)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:23](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L23) · [api/controllers/admin/lomodeboaSettingsController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaSettingsController.js)

## `POST /lomodeboa/buscarfly/booking`

Receive the frontend booking context and invoke the booking coordinator.

**Handler:** `lomodeboaBookingController.booking`. **Declared access:** `roles.super` middleware.

**Body:** see the [booking request field table](booking-workflow.md#the-request-arrives-after-seat-selection). **Success response branch:** `{ message, data }`, where `data` is the returned passenger/ticket list.

**Frontend references:** [src/components/booking/Booking.vue:771](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L771)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:27](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L27) · [api/controllers/admin/lomodeboaBookingController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaBookingController.js)

## `GET /lomodeboa/buscarfly/booking/find/:idBooking`

Find a stored booking by its reservation reference.

**Handler:** `lomodeboaTicketsBookingController.getBooking`. **Declared access:** `roles.super` middleware.

**Path parameters:** `idBooking`.

**Response:** `Booking` document or a null lookup result.

**Frontend references:** [src/components/ticket/Tickets.vue:247](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ticket/Tickets.vue#L247)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:31](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L31) · [api/controllers/admin/lomodeboaTicketsBookingController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaTicketsBookingController.js)

## `GET /lomodeboa/buscarfly/trips`

Return journey-discovery content from Trips.

**Handler:** `lomodeboaTripsController.getTrips`. **Declared access:** `roles.super` middleware.

**Response:** Array of `Trips` documents.

**Frontend references:** [src/components/HomeBelowFold.vue:440](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L440)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:36](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L36) · [api/controllers/admin/lomodeboaTripsController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaTripsController.js)

## `GET /lomodeboa/buscarfly/createsitemapxmlbcf`

Build a sitemap using provider place information.

**Handler:** `lomodeboaPlacesController.createSiteMapXmlBCF`. **Declared access:** `roles.super` middleware.

**Response:** Message response from sitemap generation.

**Frontend references:** [src/components/search/SearchMain.vue:383](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L383)

**Source:** [api/routes/admin/lomodeboaAdminRoutes.js:41](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/admin/lomodeboaAdminRoutes.js#L41) · [api/controllers/admin/lomodeboaPlacesController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/admin/lomodeboaPlacesController.js)

## `POST /lomodeboa/user/auth/reset`

Handle the account password-reset submission.

**Handler:** `lomodeboaUserListController.reset_password_token`. **Declared access:** No route-level authentication middleware.

**Response:** Status/message response from the reset handler.

**Body fields read:** `isNew`, `password`, `token`.

**Frontend references:** No consumer mapped in the reviewed passenger frontend.

**Source:** [api/routes/users/lomodeboaUserListRoutes.js:9](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/users/lomodeboaUserListRoutes.js#L9) · [api/controllers/users/lomodeboaUserListController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/users/lomodeboaUserListController.js)

## `GET /lomodeboa/user/auth/reset_password/:email`

Initiate the email-based password-reset flow.

**Handler:** `lomodeboaUserListController.reset_password`. **Declared access:** No route-level authentication middleware.

**Path parameters:** `email`.

**Response:** Status/message response from the email-reset handler.

**Frontend references:** No consumer mapped in the reviewed passenger frontend.

**Source:** [api/routes/users/lomodeboaUserListRoutes.js:13](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/routes/users/lomodeboaUserListRoutes.js#L13) · [api/controllers/users/lomodeboaUserListController.js](https://github.com/fastuller88/buscarfly-backend-public/blob/4f6621227b1fc662a41d99d5c551bcf6635296e7/api/controllers/users/lomodeboaUserListController.js)
