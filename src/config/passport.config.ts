import passport from 'passport';
import { Strategy as LocalStrategy, VerifyFunction } from 'passport-local';

passport.use(new LocalStrategy(
    {
        usernameField: 'email',
        passwordField: 'password'
    },
    async (email: string, password: string, done: any) => {
        done(null, false, { message: 'Временно недоступно' });
    }
));

passport.serializeUser((user: any, done: any) => {
    done(null, user);
});

passport.deserializeUser((id: any, done: any) => {
    done(null, { id });
});

export default passport;