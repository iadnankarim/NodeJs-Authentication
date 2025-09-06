# MERN Authentication App

A Node.js Express application for user registration, login, and profile management with image upload using Cloudinary and MongoDB.

## Features

- User registration with profile image upload
- User login and profile page
- View all registered users
- Image uploads stored on Cloudinary
- EJS templating and Bootstrap styling

## Project Structure

```
package.json
server.js
Models/
  User.js
public/
  uploads/
Views/
  login.ejs
  profile.ejs
  Register.ejs
  user.ejs
```

## Installation

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd Mern_Auth
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Set up environment variables:**
   - Update your Cloudinary credentials in `server.js`.
   - Update your MongoDB connection string in `server.js`.

4. **Start the server:**
   ```sh
   node server.js
   ```

5. **Open in browser:**
   - Visit [http://localhost:1000](http://localhost:1000)

## Usage

- **Register:** Go to `/register` to create a new user with a profile image.
- **Login:** Use your email and password on the home page to log in.
- **Profile:** After login, view your profile.
- **All Users:** Visit `/users` to see all registered users.

## Dependencies

- express
- mongoose
- multer
- cloudinary
- ejs

## License

ISC