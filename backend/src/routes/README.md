# Routes

## `GET /`
returns an object, use to check server is working and such
```js
{
    "ok": true,
    "uptime": 1.23 // in seconds
}
```

## `POST /auth/createAccount/`
creates an account

example body:
```js
{
    "username": "username", // length between 3-20
    "password": "password123*" // length between 8-64, must contain special characters
}
```

example responses:
```js
// 201
{
    "created": true
}

// 400/409
{
    "created": false,
    "error": "error message"
}
```

## `POST /auth/login/`
logs in

example body:
```js
{
    "username": "username",
    "password": "password123*"
}
```

example responses:
```js
// 201
{ /* SessionUserObject */ }
// also sets sessionId cookie

// 400/401
{
    "error": "error message"
}
```

## `GET /auth/logout`
logs the user out & clears sessionId cookie

returns 204 regardless if sessionId was valid or not

## `GET /users/me/info`
returns info of the current user

```js
{
    "username": "username"
}
```