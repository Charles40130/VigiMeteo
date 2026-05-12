package com.example.starter;

import io.vertx.core.Vertx;
import io.vertx.jdbcclient.JDBCConnectOptions;
import io.vertx.jdbcclient.JDBCPool;

import io.vertx.sqlclient.PoolOptions;

public class DatabaseService {
    JDBCPool pool;

    public DatabaseService(Vertx vertx) {
        pool = JDBCPool.pool(vertx,
                new JDBCConnectOptions()
                        .setJdbcUrl("jdbc:postgresql://" + (System.getenv("DB_HOST") != null ? System.getenv("DB_HOST") : "localhost") + ":" + (System.getenv("DB_PORT") != null ? System.getenv("DB_PORT") : "5432") + "/" + (System.getenv("DB_NAME") != null ? System.getenv("DB_NAME") : "postgres") + "?useUnicode=true&characterEncoding=UTF-8")
                        .setUser(System.getenv("DB_USER") != null ? System.getenv("DB_USER") : "postgres")
                        .setPassword(System.getenv("DB_PASSWORD") != null ? System.getenv("DB_PASSWORD") : "admin"),
                new PoolOptions()
                        .setName("")
                        .setMaxSize(16)
        );
    }
}
