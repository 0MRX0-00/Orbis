use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde::Serialize;
use std::collections::HashMap;

#[derive(Serialize)]
struct ErrorBody {
    error: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    fields: Option<HashMap<String, String>>,
}

#[derive(Debug)]
pub enum ApiError {
    Validation {
        message: String,
        fields: HashMap<String, String>,
    },
    RateLimited,
    ServiceUnavailable(String),
    Internal(String),
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        match self {
            ApiError::Validation { message, fields } => (
                StatusCode::BAD_REQUEST,
                Json(ErrorBody {
                    error: message,
                    fields: Some(fields),
                }),
            )
                .into_response(),
            ApiError::RateLimited => (
                StatusCode::TOO_MANY_REQUESTS,
                Json(ErrorBody {
                    error: "Too many inquiry requests. Please wait a minute before trying again."
                        .to_string(),
                    fields: None,
                }),
            )
                .into_response(),
            ApiError::ServiceUnavailable(msg) => (
                StatusCode::SERVICE_UNAVAILABLE,
                Json(ErrorBody {
                    error: msg,
                    fields: None,
                }),
            )
                .into_response(),
            ApiError::Internal(msg) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(ErrorBody {
                    error: msg,
                    fields: None,
                }),
            )
                .into_response(),
        }
    }
}
