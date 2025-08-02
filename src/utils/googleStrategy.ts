import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import dotenv from 'dotenv';
import { User } from '@/models/mongo/user.model';
import { hashPassword } from './auth';

dotenv.config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: process.env.GOOGLE_REDIRECT_URI!,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        console.log('Google Strategy invoked');
        const isUserExists = await User.findOne({ email: profile?.emails?.[0]?.value });
        if (isUserExists) {
          return done(null, isUserExists);
        }
        console.log('profile ****************', profile);
        const hashedPassword = await hashPassword('password@123');
        const newUser = await User.create({
          email: profile?.emails?.[0]?.value,
          name: profile?.displayName,
          password: hashedPassword,
          avatar:
            profile?.photos?.[0]?.value ??
            'https://icons.veryicon.com/png/o/miscellaneous/rookie-official-icon-gallery/225-default-avatar.png',
        });
        return done(null, newUser);
      } catch (error) {
        console.error('Error in Google Strategy:', error);
        return done(error);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user: Express.User, done) => {
  done(null, user);
});
