# Cloud Firestore Guestbook Setup (Wishes & Blessings)

RSVP submissions remain on Google Sheets (`rsvpEndpoint` in `js/config.js`).  
The **Wishes & Blessings** guestbook is already configured for your **`anand-sharon`** Cloud Firestore project (`firestoreProjectId: 'anand-sharon'` in `js/config.js`).

## 1. Finish Creating Your Firestore Database
1. In Firebase Console (**Build → Firestore Database → Create database**):
   - **Select edition:** Choose **Standard edition** → click **Next**.
   - **Database ID & location:** Keep `(default)` and pick any nearby location (e.g. `asia-south1 (Mumbai)` or `asia-southeast1 (Singapore)`) → click **Next**.
   - **Configure:** Choose **Start in production mode** (or test mode) → click **Create**.

## 2. Set Firestore Security Rules
In **Firestore Database → Rules**, paste these rules so guests can read wishes and submit new wishes (up to 500 characters) without being able to edit or delete existing wishes:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /wishes/{wishId} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasAll(['wish', 'approved', 'createdAt'])
                    && request.resource.data.wish is string
                    && request.resource.data.wish.size() > 0
                    && request.resource.data.wish.size() <= 500;
      allow update, delete: if false;
    }
  }
}
```

Click **Publish** — and you're live!
