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
{ /* Database.safeUserObject(SessionUserObject) */ }
// also sets sessionId cookie

// 400/401
{
    "error": "error message"
}
```

## `GET /auth/logout`
logs the user out & clears sessionId cookie

returns 204 regardless if sessionId was valid or not

## `GET /users/getAvatar?userId={ID}`
returns an image of the avatar, possible formats are png, jpeg, webp, gif.
a valid user id that is not currently assigned to a user will return the default profile picture, however one that is considered invalid will return a 400

## `GET /users/getUser?userId={ID}`
returns a UserObject from the given id

```js
{ /* Database.safeUserObject(UserObject) */ }
```

## `GET /users/me/getSession`
returns session of the current user

```js
{ /* Database.safeUserObject(SessionUserObject) */ }
```

## `POST /users/me/setAvatar`
sets your avatar picture, body must be a FormData with a image set in the `avatar` property.
acceptable image types are png, jpeg, webp, gif

## `POST /users/me/setBio`
sets your bio

example body:
```js
{
    "bio": "hello this is my biography" // max length 1000
}
```

## `POST /users/me/setCountry`
sets your country

example body:
```js
{
    "country": "XX" // check @goofans/shared for possible countries
}
```