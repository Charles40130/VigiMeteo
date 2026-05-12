package com.example.starter;

import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import at.favre.lib.crypto.bcrypt.BCrypt;
import io.vertx.ext.auth.jwt.JWTAuth;
import io.vertx.sqlclient.Tuple;
import io.vertx.sqlclient.Row;

public class AuthHandler {
    private final DatabaseService databaseService;
    private final JWTAuth jwtAuth;

    public AuthHandler(DatabaseService databaseService, JWTAuth jwtAuth) {
        this.databaseService = databaseService;
        this.jwtAuth = jwtAuth;
    }

    public void handleSignup(RoutingContext context) {
        JsonObject body = context.body().asJsonObject();

        if (body == null) {
            context.response()
                .setStatusCode(400)
                .end(new JsonObject().put("error", "Requête invalide").encode());
            return;
        }

        String name = body.getString("name");
        String surname = body.getString("surname");
        String email = body.getString("email");
        String gender = body.getString("gender");
        String password = body.getString("password");
        String pseudo = body.getString("pseudo");

        if (name == null || surname == null || email == null || gender == null || password == null || pseudo == null) {
            context.response()
                .setStatusCode(400)
                .end(new JsonObject().put("error", "Tous les champs sont requis").encode());
            return;
        }

        String hashedPassword = BCrypt.withDefaults().hashToString(12, password.toCharArray());

        databaseService.pool
            .preparedQuery("INSERT INTO users (name, surname, email, gender, password, pseudo) VALUES (?, ?, ?, ?, ?, ?)")
            .execute(Tuple.of(name, surname, email, gender, hashedPassword, pseudo))
            .onSuccess(result -> {
                context.response()
                    .setStatusCode(201)
                    .end(new JsonObject().put("message", "Utilisateur inscrit avec succès").encode());
            })
            .onFailure(err -> {
                System.err.println("Erreur d'inscription : " + err.getMessage());
                context.response()
                    .setStatusCode(500)
                    .end(new JsonObject().put("error", "Erreur d'inscription").encode());
            });
    }

    public void handleLogin(RoutingContext context) {
        JsonObject body = context.body().asJsonObject();

        if (body == null) {
            context.response()
                .setStatusCode(400)
                .end(new JsonObject().put("error", "Requête invalide").encode());
            return;
        }

        String email = body.getString("email");
        String password = body.getString("password");

        if (email == null || password == null) {
            context.response()
                .setStatusCode(400)
                .end(new JsonObject().put("error", "Email et mot de passe requis").encode());
            return;
        }

        databaseService.pool
            .preparedQuery("SELECT id, name, surname, password, points FROM users WHERE email = ?")
            .execute(Tuple.of(email))
            .onSuccess(result -> {
                if (result.rowCount() == 0) {
                    context.response()
                        .setStatusCode(401)
                        .end(new JsonObject().put("error", "Email ou mot de passe incorrect").encode());
                    return;
                }

                // Récupération de la ligne de manière sécurisée
                Row row = null;
                try {
                    row = result.iterator().next();
                } catch (Exception e) {
                    context.response()
                        .setStatusCode(500)
                        .end(new JsonObject().put("error", "Erreur lors de la récupération des données utilisateur").encode());
                    return;
                }

                // Vérification que row n'est pas null avant d'y accéder
                if (row == null) {
                    context.response()
                        .setStatusCode(500)
                        .end(new JsonObject().put("error", "Données utilisateur introuvables").encode());
                    return;
                }

                // Récupération des champs de manière sécurisée
                Integer id = row.getInteger("id");
                String storedHashedPassword = row.getString("password");
                Integer nbPointsUser = row.getInteger("points");
                String name = row.getString("name");
                String surname = row.getString("surname");

                // Vérification des champs obligatoires
                if (id == null || storedHashedPassword == null) {
                    context.response()
                        .setStatusCode(500)
                        .end(new JsonObject().put("error", "Données utilisateur incomplètes").encode());
                    return;
                }

                // Valeur par défaut pour les points si null
                if (nbPointsUser == null) {
                    nbPointsUser = 0;
                }

                BCrypt.Result verification = BCrypt.verifyer().verify(password.toCharArray(), storedHashedPassword);

                if (verification.verified) {
                    JsonObject claims = new JsonObject()
                        .put("sub", email)
                        .put("id", id);
                    
                    // Ajout de name et surname seulement s'ils ne sont pas null
                    if (name != null) claims.put("name", name);
                    if (surname != null) claims.put("surname", surname);

                    // Attribution du rôle en fonction des points
                    String role = "user";
                    if (nbPointsUser >= 200) {
                        role = "admin";
                    } else if (nbPointsUser >= 100) {
                        role = "complexe";
                    }
                    claims.put("role", role);

                    String token = jwtAuth.generateToken(claims);

                    context.response()
                        .setStatusCode(200)
                        .end(new JsonObject().put("token", token).encode());
                } else {
                    context.response()
                        .setStatusCode(401)
                        .end(new JsonObject().put("error", "Email ou mot de passe incorrect").encode());
                }
            })
            .onFailure(err -> {
                System.err.println("Erreur de connexion : " + err.getMessage());
                context.response()
                    .setStatusCode(500)
                    .end(new JsonObject().put("error", "Erreur serveur").encode());
            });
    }
}