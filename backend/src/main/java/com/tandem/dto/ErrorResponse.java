package com.tandem.dto;

public class ErrorResponse {

    private int status;
    private String error;
    private String mensaje;
    private String path;

    public ErrorResponse(int status, String error, String mensaje, String path) {
        this.status = status;
        this.error = error;
        this.mensaje = mensaje;
        this.path = path;
    }

    // Getters y Setters
    public int getStatus() {
        return status;
    }

    public String getError() {
        return error;
    }

    public String getMensaje() {
        return mensaje;
    }

    public String getPath() {
        return path;
    }
}