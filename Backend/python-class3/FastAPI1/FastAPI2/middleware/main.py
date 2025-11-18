from fastapi import FastAPI
from starlette.middleware.base import BaseHTTPMiddleware

class EmptyMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        path = request.url.path
        print("Path: "+str(path))

        print("Before endpoint")
        response = await call_next(request)

        print("After endpoint")
        return response
    
app = FastAPI()
app.add_middleware(EmptyMiddleware)

@app.get("/")
def root():
    return {"message": "Middleware example. Check your terminal for logs."}

@app.get("/hello")
def read_root():
    return {"message": "Hello World"}

