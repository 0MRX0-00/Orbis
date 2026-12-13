use axum::{
    extract::{ConnectInfo, State},
    http::{HeaderMap, StatusCode},
    Json,
};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::net::SocketAddr;
use uuid::Uuid;

use crate::{error::ApiError, state::AppState};

#[derive(Debug, Deserialize)]
pub struct ContactRequest {
    pub name: String,
    pub email: String,
    pub business_name: Option<String>,
    pub project_type: String,
    pub budget: String,
    pub description: String,
    #[serde(default)]
    pub website: Option<String>,
}

#[derive(Debug, Serialize)]
pub struct ContactResponse {
    pub id: Uuid,
    pub message: String,
}

pub struct ValidatedContact {
    pub name: String,
    pub email: String,
    pub business_name: Option<String>,
    pub project_type: String,
    pub budget: String,
    pub description: String,
}

pub fn is_honeypot_triggered(website: Option<&str>) -> bool {
    website.is_some_and(|value| !value.trim().is_empty())
}

pub fn validate_contact_payload(
    payload: ContactRequest,
) -> Result<ValidatedContact, ApiError> {
    let mut fields = HashMap::new();

    let name = payload.name.trim().to_string();
    if name.len() < 2 || name.len() > 120 {
        fields.insert(
            "name".to_string(),
            "Name must be between 2 and 120 characters.".to_string(),
        );
    }

    let email = payload.email.trim().to_string();
    if !is_valid_email(&email) || email.len() > 255 {
        fields.insert(
            "email".to_string(),
            "Please provide a valid email address.".to_string(),
        );
    }

    let business_name = payload
        .business_name
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty());
    if let Some(ref b) = business_name {
        if b.len() > 160 {
            fields.insert(
                "business_name".to_string(),
                "Business name must be 160 characters or fewer.".to_string(),
            );
        }
    }

    let project_type = payload.project_type.trim().to_string();
    if project_type.is_empty() || project_type.len() > 80 {
        fields.insert(
            "project_type".to_string(),
            "Please choose a valid project type.".to_string(),
        );
    }

    let budget = payload.budget.trim().to_string();
    if budget.is_empty() || budget.len() > 80 {
        fields.insert(
            "budget".to_string(),
            "Please select a budget range.".to_string(),
        );
    }

    let description = payload.description.trim().to_string();
    if description.len() < 15 || description.len() > 4000 {
        fields.insert(
            "description".to_string(),
            "Description must be between 15 and 4000 characters.".to_string(),
        );
    }

    if !fields.is_empty() {
        return Err(ApiError::Validation {
            message: "Please fix the highlighted inquiry fields.".to_string(),
            fields,
        });
    }

    Ok(ValidatedContact {
        name,
        email,
        business_name,
        project_type,
        budget,
        description,
    })
}

fn is_valid_email(email: &str) -> bool {
    let parts: Vec<&str> = email.split('@').collect();
    if parts.len() != 2 {
        return false;
    }
    let (local, domain) = (parts[0], parts[1]);
    !local.is_empty()
        && !local.contains(' ')
        && domain.contains('.')
        && !domain.starts_with('.')
        && !domain.ends_with('.')
        && !domain.contains(' ')
}

fn extract_client_ip(headers: &HeaderMap, addr: SocketAddr) -> String {
    if let Some(forwarded) = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()) {
        if let Some(first) = forwarded.split(',').next().map(str::trim) {
            if !first.is_empty() {
                return first.to_string();
            }
        }
    }
    addr.ip().to_string()
}

pub async fn submit_contact(
    State(state): State<AppState>,
    ConnectInfo(addr): ConnectInfo<SocketAddr>,
    headers: HeaderMap,
    Json(payload): Json<ContactRequest>,
) -> Result<(StatusCode, Json<ContactResponse>), ApiError> {
    let client_ip = extract_client_ip(&headers, addr);

    if !state.rate_limiter.allow(&client_ip).await {
        tracing::warn!(ip = %client_ip, "Rate limit exceeded on /api/contact");
        return Err(ApiError::RateLimited);
    }

    if is_honeypot_triggered(payload.website.as_deref()) {
        tracing::info!(ip = %client_ip, "Honeypot triggered on /api/contact; ignoring spam");
        return Ok((
            StatusCode::OK,
            Json(ContactResponse {
                id: Uuid::nil(),
                message: "Inquiry received.".to_string(),
            }),
        ));
    }

    let validated = validate_contact_payload(payload)?;
    let inquiry_id = Uuid::new_v4();

    sqlx::query(
        r#"
        INSERT INTO contact_inquiries
            (id, name, email, business_name, project_type, budget, description, client_ip)
        VALUES
            ($1, $2, $3, $4, $5, $6, $7, $8)
        "#,
    )
    .bind(inquiry_id)
    .bind(&validated.name)
    .bind(&validated.email)
    .bind(&validated.business_name)
    .bind(&validated.project_type)
    .bind(&validated.budget)
    .bind(&validated.description)
    .bind(&client_ip)
    .execute(&state.db)
    .await
    .map_err(|err| {
        tracing::error!(error = %err, "Failed to persist contact inquiry");
        ApiError::Internal("Could not save inquiry right now.".to_string())
    })?;

    tracing::info!(id = %inquiry_id, project_type = %validated.project_type, "Saved contact inquiry");

    Ok((
        StatusCode::CREATED,
        Json(ContactResponse {
            id: inquiry_id,
            message: "Inquiry received and saved. We will get back to you shortly.".to_string(),
        }),
    ))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{Duration, Instant};

    #[test]
    fn validates_clean_contact_payload() {
        let req = ContactRequest {
            name: "  Maya Lin  ".to_string(),
            email: "maya@example.com".to_string(),
            business_name: Some("  Studio North ".to_string()),
            project_type: "Business Website".to_string(),
            budget: "$5,000 – $15,000".to_string(),
            description: "Looking to redesign our corporate website in Q1.".to_string(),
            website: None,
        };
        let valid = validate_contact_payload(req).expect("payload should validate");
        assert_eq!(valid.name, "Maya Lin");
        assert_eq!(valid.business_name.as_deref(), Some("Studio North"));
    }

    #[test]
    fn rejects_invalid_email_and_short_description() {
        let req = ContactRequest {
            name: "A".to_string(),
            email: "not-an-email".to_string(),
            business_name: None,
            project_type: "Landing Page".to_string(),
            budget: "$5,000".to_string(),
            description: "Too short".to_string(),
            website: None,
        };
        match validate_contact_payload(req) {
            Err(ApiError::Validation { fields, .. }) => {
                assert!(fields.contains_key("name"));
                assert!(fields.contains_key("email"));
                assert!(fields.contains_key("description"));
            }
            other => panic!("expected validation error, got: {:?}", other.err()),
        }
    }

    #[test]
    fn detects_honeypot_bots() {
        assert!(!is_honeypot_triggered(None));
        assert!(!is_honeypot_triggered(Some("   ")));
        assert!(is_honeypot_triggered(Some("https://spam.example")));
    }

    #[tokio::test]
    async fn enforces_rate_limit_window() {
        let limiter = RateLimiter::new(2, 60);
        let t0 = Instant::now();
        assert!(limiter.allow_at("127.0.0.1", t0).await);
        assert!(limiter.allow_at("127.0.0.1", t0 + Duration::from_secs(1)).await);
        assert!(!limiter.allow_at("127.0.0.1", t0 + Duration::from_secs(2)).await);
        assert!(limiter.allow_at("127.0.0.1", t0 + Duration::from_secs(61)).await);
    }
}
