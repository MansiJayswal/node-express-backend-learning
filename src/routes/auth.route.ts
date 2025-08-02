import { authController } from '@/controllers/auth.controller';
import requestHandler from '@/utils/requestHandler';
import { Router } from 'express';
import passport from 'passport';

const authRouter = Router();

authRouter.post('/register', requestHandler(authController.register));

authRouter.post('/login', requestHandler(authController.login));

authRouter.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account',
  })
);

authRouter.get(
  '/google/callback',
  passport.authenticate('google', {
    successRedirect: '/api/v1/auth/dashboard',
    failureRedirect: '/api/v1/auth/failure',
  })
);

authRouter.get('/dashboard', (req, res) => {
  if (req.user) {
    const user = req.user as any;
    res.send(`
      <div style="text-align: center; padding: 20px;">
        <img src="${user.avatar}" alt="Profile Photo" style="width: 100px; height: 100px; border-radius: 50%; margin-bottom: 10px;">
        <h1>Welcome ${user.name}!</h1>
        <p>Email: ${user.email}</p>
        <a href="/api/v1/auth/logout" style="display: inline-block; padding: 10px 20px; background-color: #f44336; color: white; text-decoration: none; border-radius: 5px;">Logout</a>
      </div>
    `);
  } else {
    res.redirect('/login-with-google');
  }
});

authRouter.get('/failure', (req, res) => {
  res.send('Authentication failed');
});

authRouter.get('/logout', (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }
      res.clearCookie('connect.sid');
      res.redirect('/login-with-google');
    });
  });
});

export default authRouter;
