# Routes

too lazy to write this for all of them but if theres a 4xx or 5xx error itll return something like this
```js
{
    "error": "error message"
}
```

## `GET /`
returns an object, use to check server is working and such
```js
{
    "ok": true,
    "uptime": 1.23 // in seconds
}
```

## `POST /admin/setSetting`
sets the site_setting whatever

example body:
```js
{
    "key": "allow_create_accounts",
    "value": false
}
```

## `POST /admin/users/ban`
bans the user

example body:
```js
{
    "userId": "0",
    "reason": "ban reason",
    "duration": 60 * 60 * 1000 // in milliseconds, duration can be set to 0 to unban someone or made null to permanently ban
}
```

## `POST /admin/users/closeReport`
closes a user report

example body:
```js
{
    "reportId": "0"
}
```

returns 404 if report does not exist

## `GET /admin/users/getReports`
returns an array of UserReportObjects

## `POST /admin/users/setAvatar`
sets someones avatar picture, body must be a FormData with a image set in the `avatar` property & a id in the `userId` property.
acceptable image types are png, jpeg, webp, gif

## `POST /admin/users/setBio`
sets bio of selected user

example body:
```js
{
    "userId": "0",
    "bio": "asfdsjdffgdhdgjfb"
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

returns nothing (204) when successful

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

## `POST /users/reportUser`
reports the given user, you cannot report the same user more than once to prevent spam n stuff

example body:
```js
{
    "userId": "0", // user you want to report
    "reason": "i dont like them" // length between 3 and 200
}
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