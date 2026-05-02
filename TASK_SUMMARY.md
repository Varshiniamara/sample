Campus Notifications App

How to run

cd notification_app_fe
npm install
npm run dev

Open http://localhost:3000

API Setup in Postman

Step 1: Register
POST http://20.207.122.201/evaluation-service/auth/register
Content-Type: application/json

{
  "email": "your@email.com",
  "name": "Your Name",
  "rollNo": "AP23110010755",
  "accessCode": "QkpxPxH",
  "clientId": "05d7a28e-2e82-4362-a7a4-e256036bbdb1",
  "clientSecret": "XwxSvpNnRpYqEQmd"
}

Step 2: Get Token
POST http://20.207.122.201/evaluation-service/auth/token
Content-Type: application/json

{
  "email": "your@email.com",
  "clientId": "05d7a28e-2e82-4362-a7a4-e256036bbdb1",
  "clientSecret": "XwxSvpNnRpYqEQmd"
}

Copy the token from the response.

Step 3: Use in App
Paste the token in the login screen and click View Notifications.

Features

Priority Inbox tab shows top N notifications sorted by type priority and recency.
All Notifications tab shows all notifications filtered by type.
Filter by type: All, Placement, Result, Event.
Choose N: show 10, 15, or 20 notifications.
Click a card to mark it as read. Gray cards are read.

Priority Order

Placement is highest priority.
Result is medium priority.
Event is lowest priority.
Within same type, newer notifications come first.
