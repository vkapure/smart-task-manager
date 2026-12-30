# API for the FastAPI backend

The frontend already sends every request listed here. Once the API answers them,
the app works with it without any frontend changes.

## Connecting the two

1. Install what the API needs:

   ```sh
   pip install "fastapi[standard]" pyjwt "pwdlib[argon2]"
   ```

2. Allow the frontend's address in FastAPI:

   ```py
   app.add_middleware(
       CORSMiddleware,
       allow_origins=["http://localhost:5173"],
       allow_methods=["*"],
       allow_headers=["*"],
   )
   ```

3. In the frontend, copy `.env.example` to `.env.local` and restart
   `npm run dev`. To go back to demo mode, leave `VITE_API_URL` empty.

## Requests

The first four work without logging in. All others are sent with an
`Authorization: Bearer <token>` header and get a `401` if the token is missing,
wrong or expired.

| Request | Sends | Success | Errors |
| --- | --- | --- | --- |
| `POST /auth/signup` | `UserCreate` | `201` `UserRead` | `409` email already used |
| `POST /auth/login` | form fields `username` (the email) and `password` | `200` `Token` | `401` wrong email or password |
| `POST /auth/forgot-password` | `ForgotPassword` | `202`, also for an unknown email | |
| `POST /auth/reset-password` | `PasswordReset` | `204` | `400` invalid or expired token |
| `GET /auth/me` | | `200` `UserRead` | |
| `PATCH /auth/me` | `UserUpdate` | `200` `UserRead` | `409` email already used |
| `POST /auth/change-password` | `PasswordChange` | `204` | `400` wrong current password |
| `GET /tasks` | | `200` list of `TaskRead` | |
| `POST /tasks` | `TaskCreate` | `201` `TaskRead` | |
| `PATCH /tasks/{id}` | `TaskUpdate`, only the changed fields | `200` `TaskRead` | `404` |
| `DELETE /tasks/{id}` | | `204` | `404` |

Everything except the login form is JSON. The login form is what FastAPI's
`OAuth2PasswordRequestForm` reads, so the "Authorize" button in `/docs` works too.

## Models

```python
from datetime import date, datetime
from enum import Enum

from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    name: str = Field(min_length=1)
    email: EmailStr
    password: str = Field(min_length=8)


class UserUpdate(BaseModel):
    name: str = Field(min_length=1)
    email: EmailStr


class UserRead(BaseModel):
    id: int
    name: str
    email: EmailStr


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ForgotPassword(BaseModel):
    email: EmailStr


class PasswordReset(BaseModel):
    token: str
    new_password: str = Field(min_length=8)


class PasswordChange(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)


class Priority(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"


class Status(str, Enum):
    todo = "todo"
    in_progress = "in-progress"
    done = "done"


class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str = Field(default="", max_length=1000)
    priority: Priority = Priority.medium
    status: Status = Status.todo
    due_date: date | None = None


class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=120)
    description: str | None = Field(default=None, max_length=1000)
    priority: Priority | None = None
    status: Status | None = None
    due_date: date | None = None


class TaskRead(TaskCreate):
    id: int
    created_at: datetime
```

The `id` fields can also be UUIDs. The frontend never looks inside them.

## Errors

Raise an `HTTPException` with a message the user can read. The frontend shows it
as it is:

```py
raise HTTPException(409, "An account with this email already exists.")
```

FastAPI's own `422` validation errors are shown too, so they need no extra work.

## Easy to get wrong

- **`401` logs the user out.** Only use it for a bad token or a failed login. A
  wrong current password must be a `400`.
- **`PATCH /tasks/{id}` gets only the changed fields.** Changing the status sends
  just `{"status": "done"}`. Use `body.model_dump(exclude_unset=True)`, or the
  other fields are wiped. `{"due_date": null}` removes the due date.
- **Only return the user's own tasks.** Answer `404` for someone else's task.
- **Put the user's id in the token's `sub`, not the email.** The email can change,
  and the user would then be logged out.
- **Never save plain passwords.** Save `PasswordHash.recommended().hash(password)`
  from `pwdlib`.
- **A CORS error in the browser can also mean the API crashed.** If CORS is set up
  as above, look for an error in the FastAPI terminal.

The reset email has to link to `http://localhost:5173/reset-password?token=...`.
It needs an email service, so it's easiest to build last. Until then, the forgot
password page shows an error and everything else works.
