package com.example.starter;

import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.RowSet;
import io.vertx.sqlclient.Tuple;
import io.vertx.core.json.JsonArray;
import io.vertx.core.json.JsonObject;

import java.time.format.DateTimeFormatter;

import io.vertx.ext.web.RoutingContext;

public class QueryObjects {
  private DatabaseService databaseService;

  public QueryObjects(DatabaseService dtbS) {
    this.databaseService = dtbS;
  }

  private SetUser setUser;

  public void setUserHandler(SetUser setUser) {
    this.setUser = setUser;
  }

  public void getObjects(RoutingContext context) {
    databaseService.pool
        .query("SELECT * FROM weather_objects;")
        .execute()
        .onFailure(e -> {
          System.err.println("Erreur de récupération de la BDD :" + e.getMessage());
          context.response()
              .setStatusCode(500)
              .end(new JsonObject().put("error", "Erreur de récupération de la BDD").encode());
        })
        .onSuccess(rows -> {
          context.response()
              .putHeader("content-type", "application/json; charset=UTF-8")
              .end(getInfosObjects(rows).encode());
        });
  }

  public void getLocations(RoutingContext context) {
    databaseService.pool
        .query("SELECT DISTINCT location FROM weather_objects;")
        .execute()
        .onFailure(e -> {
          System.err.println("Erreur de récupération de la BDD :" + e.getMessage());
          context.response()
              .setStatusCode(500)
              .end(new JsonObject().put("error", "Erreur de récupération de la BDD").encode());
        })
        .onSuccess(rows -> {
          if (!rows.iterator().hasNext()) {
            context.response()
                .setStatusCode(404)
                .end(new JsonObject().put("error", "Aucun lieu trouvé dans la base de données").encode());
            return;
          }

          JsonArray types = new JsonArray();
          rows.forEach(row -> types.add(row.getString("location")));

          context.response()
              .putHeader("content-type", "application/json; charset=UTF-8")
              .end(types.encode());
        });
  }

  public void getCategories(RoutingContext context) {
    databaseService.pool
        .query("SELECT name FROM categories;")
        .execute()
        .onFailure(e -> {
          System.err.println("Erreur de récupération de la BDD :" + e.getMessage());
          context.response()
              .setStatusCode(500)
              .end(new JsonObject().put("error", "Erreur de récupération de la BDD").encode());
        })
        .onSuccess(rows -> {
          if (!rows.iterator().hasNext()) {
            context.response()
                .setStatusCode(404)
                .end(new JsonObject().put("error", "Aucun type trouvé dans la base de données").encode());
            return;
          }

          JsonArray types = new JsonArray();
          rows.forEach(row -> types.add(row.getString("name")));

          context.response()
              .putHeader("content-type", "application/json; charset=UTF-8")
              .end(types.encode());
        });
  }

  public void getParticularObject(RoutingContext context) {
    JsonObject body = context.body().asJsonObject();
    if (body == null) {
      context.response()
          .setStatusCode(400)
          .end(new JsonObject().put("error", "Corps de la requête manquant").encode());
      return;
    }
    String id = body.getString("id");

    String idUser = body.getString("userId");
    if (id == null) {
      context.response()
          .setStatusCode(400)
          .end(new JsonObject().put("error", "Paramètre 'id' manquant").encode());
      return;
    }
    databaseService.pool
        .preparedQuery("SELECT * FROM weather_objects WHERE id=?")
        .execute(Tuple.of(Integer.parseInt(id)))
        .onFailure(e -> {
          System.err.println("Erreur de récupération de la BDD :" + e.getMessage());
          context.response()
              .setStatusCode(500)
              .end(new JsonObject().put("Erreur", "Erreur de récupération de la BDD").encode());
        })
        .onSuccess(rows -> {
          if (rows.size() == 0) {
            context.response()
                .setStatusCode(404)
                .end(new JsonObject().put("error", "Objet non trouvé").encode());
            return;
          }

          Boolean shouldUpdatePoints = body.getBoolean("shouldUpdatePoints", false);

          if (Boolean.TRUE.equals(shouldUpdatePoints) && idUser != null) {
            setUser.updateUserPoints(Integer.parseInt(idUser), 1);
          }
          context.response()
              .putHeader("content-type", "application/json: charset=UTF-8")
              .end(getInfosObjects(rows).encode());
        });

  }

  private JsonArray getInfosObjects(RowSet<Row> rows) {
    JsonArray objects = new JsonArray();
    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
    for (Row row : rows) {
      JsonObject object = new JsonObject()
          .put("id", row.getInteger("id"))
          .put("name", row.getString("name"))
          .put("description", row.getString("description"))
          .put("type", row.getString("type"))
          .put("location", row.getString("location"))
          .put("last_update", row.getLocalDateTime("last_update").format(formatter))
          .put("status", row.getString("status"))
          .put("batterie", row.getInteger("batterie"))
          .put("type_batterie", row.getString("type_batterie"))
          .put("proprio_id", row.getInteger("proprio_id"));
      objects.add(object);
    }
    return objects;
  }
}
