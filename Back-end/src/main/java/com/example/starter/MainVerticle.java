package com.example.starter;

import io.vertx.core.AbstractVerticle;
import io.vertx.core.Promise;
import io.vertx.core.http.HttpMethod;
import io.vertx.ext.web.Router;
import io.vertx.ext.web.handler.BodyHandler;
import io.vertx.ext.web.handler.CorsHandler;
import io.vertx.ext.auth.jwt.JWTAuth;
import io.vertx.ext.web.handler.JWTAuthHandler;

public class MainVerticle extends AbstractVerticle {
    private DatabaseService databaseService;
    private Router router;

    @Override
    public void start(Promise<Void> startPromise) throws Exception {
        databaseService = new DatabaseService(vertx);

        // Initialisation du fournisseur JWT
        JWTAuth jwtAuth = JwtAuthProvider.createJwtAuth(vertx);

        // Initialisation du routeur
        router = Router.router(vertx);
        router.route().handler(BodyHandler.create());
        router.route().handler(CorsHandler.create()
                .addOrigin("*")
                .allowedMethod(HttpMethod.GET)
                .allowedMethod(HttpMethod.POST)
                .allowedHeader("Content-Type")
                .allowedHeader("Authorization"));

        // Initialisation des handlers de requêtes
        QueryObjects queryObjects = new QueryObjects(databaseService);
        QueryWeatherData queryWeather = new QueryWeatherData(databaseService);
        SetObjects setObjects = new SetObjects(databaseService);
        SetWeatherData setWeatherData = new SetWeatherData(databaseService);
        AuthHandler authHandler = new AuthHandler(databaseService, jwtAuth);
        QueryUsers queryUsers = new QueryUsers(databaseService);
        SetUser setUser = new SetUser(databaseService);
        setObjects.setUserHandler(setUser);
        queryObjects.setUserHandler(setUser);
        setWeatherData.setUserHandler(setUser);
        QueryDeleteObject RequestDeleteObject = new QueryDeleteObject(databaseService);

        SetRequestDeleteObject DeleteObject = new SetRequestDeleteObject(databaseService);

        // ✅ Routes publiques EN PREMIER (avant le JWT)
        router.post("/api/signup").handler(authHandler::handleSignup);
        router.post("/api/login").handler(authHandler::handleLogin);
        router.post("/api/getMeteoHome").handler(queryWeather::getMeteoInfosHomePage);
        router.get("/api/meteo").handler(queryWeather::getMeteoInfos);
        router.get("/api/wind").handler(queryWeather::getWindInfos);
        router.get("/api/getCategories").handler(queryObjects::getCategories);
        router.get("/api/getLocations").handler(queryObjects::getLocations);

        // ✅ Handler JWT ensuite
        router.route("/api/*").handler(JWTAuthHandler.create(jwtAuth));

        // ✅ Routes protégées après
        router.post("/api/addObject").handler(setObjects::newObject);
        router.post("/api/deleteObject").handler(setObjects::deleteObject);
        router.get("/api/objets").handler(queryObjects::getObjects);
        router.post("/api/objet").handler(queryObjects::getParticularObject);
        router.post("/api/modifObjet").handler(setObjects::setInfoObjet);
        router.post("/api/addObject").handler(setObjects::newObject);
        router.get("/api/getRange").handler(queryWeather::getRangeData);
        router.post("/api/modifRangeData").handler(setWeatherData::setRangeData);
        router.get("/api/users").handler(queryUsers::getUsers);
        router.post("/api/user").handler(queryUsers::getUser);
        router.post("/api/setUserPoints").handler(setUser::setUserPoints);
        router.post("/api/deleteUser").handler(setUser::deleteUser);
        router.post("/api/updateProfil").handler(setUser::updateUserProfile);
        router.post("/api/changePassword").handler(setUser::changeUserPassword);
        router.post("/api/publicUser").handler(queryUsers::getPublicUser);
        router.get("/api/getCategories").handler(queryObjects::getCategories);
        router.get("/api/getLocations").handler(queryObjects::getLocations);
        router.post("/api/addCategories").handler(setObjects::newCategorie);
        router.post("/api/deleteCategories").handler(setObjects::deleteCategories);
        router.post("/api/requestDeleteObject").handler(RequestDeleteObject::deleteObject);
        router.get("/api/getDemandeSuppression").handler(DeleteObject::getAllDeletionRequests);
        router.post("/api/reject").handler(RequestDeleteObject::rejectDemande);

        // Création du serveur HTTP
        vertx.createHttpServer()
                .requestHandler(router)
                .listen(8888)
                .onSuccess(server -> {
                    System.out.println("HTTP server started on port " + server.actualPort());
                    startPromise.complete();
                })
                .onFailure(throwable -> {
                    throwable.printStackTrace();
                    startPromise.fail(throwable);
                });
    }
}
