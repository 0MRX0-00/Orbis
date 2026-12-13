use axum::{extract::State, http::StatusCode, Json};
use serde::Serialize;
use crate::{error::ApiError, state::AppState};

#[derive(Serialize)]
pub struct HealthResponse {
    pub status: &'static str,
    pub database: &'static str,
}

pub async fn health_check(
    State(state): State<AppState>,
) -> Result<(StatusCode, Json<HealthResponse>), ApiError> {
    sqlx::query("SELECT 1")
        .execute(&state.db)
        .await
        .map_err(|err| {
            tracing::error!(error = %err, "PostgreSQL health probe failed");
            ApiError::ServiceUnavailable("Database connection unavailable".to_string())
        })?;

    Ok((
        StatusCode::OK,
        Json(HealthResponse {
            status: "ok",
            database: "connected",
        }),
    ))
}
