from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.routing import APIRoute
from fastapi.openapi.utils import get_openapi
from fastapi.responses import JSONResponse

from fastapi_jwt_auth import AuthJWT
from fastapi_jwt_auth.exceptions import InvalidHeaderError
from pydantic import BaseModel

from auth_routes import auth_router
from order_routes import order_router

import inspect
import re

# ---------------------------------------------------
# JWT Settings
# ---------------------------------------------------

class Settings(BaseModel):
    authjwt_secret_key: str = (
        "b4bb9013c1c03b29b9311ec0df07f3b0d8fd13edd02d5c45b2fa7b86341fa405"
    )

@AuthJWT.load_config
def get_config():
    return Settings()

# ---------------------------------------------------
# Create FastAPI app
# ---------------------------------------------------

app = FastAPI(
    title="Pizza Delivery API",
    version="1.0",
    description="An API for a Pizza Delivery Service"
)

# ---------------------------------------------------
# Exception Handler for InvalidHeaderError
# ---------------------------------------------------

@app.exception_handler(InvalidHeaderError)
async def invalid_header_exception_handler(request, exc):
    return JSONResponse(
        status_code=422,
        content={"detail": "Invalid or missing authorization header"}
    )

# ---------------------------------------------------
# CORS Middleware
# ---------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------
# Custom OpenAPI (JWT Bearer Support)
# ---------------------------------------------------

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema

    openapi_schema = get_openapi(
        title=app.title,
        version=app.version,
        description=app.description,
        routes=app.routes,
    )

    # Add Bearer Auth
    openapi_schema["components"]["securitySchemes"] = {
        "BearerAuth": {
            "type": "apiKey",
            "in": "header",
            "name": "Authorization",
            "description": "Enter **Bearer &lt;JWT&gt;**"
        }
    }

    # Apply security to protected routes
    for route in app.routes:
        if isinstance(route, APIRoute):
            endpoint = route.endpoint
            source = inspect.getsource(endpoint)

            if any(
                keyword in source
                for keyword in ["jwt_required", "fresh_jwt_required", "jwt_optional"]
            ):
                for method in route.methods:
                    method = method.lower()
                    openapi_schema["paths"][route.path][method]["security"] = [
                        {"BearerAuth": []}
                    ]

    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi

# ---------------------------------------------------
# Routers
# ---------------------------------------------------

app.include_router(auth_router, prefix="/auth", tags=["Auth"])
app.include_router(order_router, prefix="/orders", tags=["Orders"])
