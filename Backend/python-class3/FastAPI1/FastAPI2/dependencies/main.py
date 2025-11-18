from fastapi import FastAPI, Depends, Request

async def auth_dependency(request: Request):
    # Authentication logic here
    print("Auth middleware executed")
    return {
        "message": "User authenticated",
        "username": "authenticated_user",
        "role": "user"
    }

async def admin_dependency(request: Request):
    # Admin verification logic here
    print("Admin middleware executed")
    return {
        "message": "Admin access verified",
        "username": "admin_user",
        "role": "admin"
    }

app = FastAPI()

@app.get("/public")
async def public_endpoint():
    return {
        "message": "This is a public endpoint - no authentication required."
    }

@app.get("/admin")
async def admin_endpoint(
    # auth: str = Depends(auth_dependency),
    # admin: str = Depends(admin_dependency)
    user_details: dict = Depends(admin_dependency)
):
    return {
        "message": f"This is an admin endpoint. Status: {user_details}",
        "user": user_details.get("username", "N/A"),   
        "role": user_details.get("role", "N/A")
    }

@app.get("/protected")
async def protected_endpoint(
    # auth: str = Depends(auth_dependency)
    user_details: dict = Depends(auth_dependency)
):
    return {
        "message": "This is a protected endpoint - authentication required.",
        "user": user_details.get("username", "N/A"),   
        "role": user_details.get("role", "N/A")
    }   