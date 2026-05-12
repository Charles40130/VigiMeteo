package com.example.starter;

import io.vertx.core.json.JsonArray;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.RowSet;

public class SetRequestDeleteObject {
    private final DatabaseService databaseService;

    // Le nom du constructeur doit correspondre au nom de la classe
    public SetRequestDeleteObject(DatabaseService dtbS) {
        this.databaseService = dtbS;
    }

    public void getAllDeletionRequests(RoutingContext context) {
        String query = "SELECT * FROM deletion_requests";
    
        databaseService.pool.query(query).execute(res -> {
            if (res.succeeded()) {
                RowSet<Row> results = res.result();
                JsonArray jsonArray = new JsonArray();
    
                results.forEach(row -> {
                    JsonObject json = new JsonObject()
                        .put("id", row.getInteger("id"))
                        .put("object_id", row.getInteger("object_id"))
                        .put("requested_by", row.getInteger("requested_by"))
                        .put("request_date", row.getLocalDateTime("request_date").toString()); // Assurez-vous que le type correspond
                    jsonArray.add(json);
                });
    
                context.response()
                    .putHeader("Content-Type", "application/json")
                    .end(jsonArray.encode());
            } else {
                res.cause().printStackTrace();
                context.response().setStatusCode(500).end(new JsonObject().put("error", "Erreur lors de la récupération des demandes").encode());
            }
        });
    }
}
