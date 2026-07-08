import passport from 'passport';
import {
  Strategy as JwtStrategy,
  ExtractJwt,
  type StrategyOptions,
  type VerifyCallback,
} from 'passport-jwt';
import { userModel } from '@/models/user.model.js';

import APP_CONFIG from '@/config/app.config.js';

const options: StrategyOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: APP_CONFIG.JWT_SECRET,
};

const strategy: VerifyCallback = async (payload, done) => {
  try {
    const user:any = await userModel.findOne({
      _id: payload.id,
      email: payload.email,
      isDeleted: false,
    }).lean();

    user.id = user._id;
    const excludedFields = ["__v", "_id"];
    excludedFields.forEach((field) => delete user[field]);

    if (user) return done(null, user);

    return done(null, false);
  } catch (error) {
    return done(error, false);
  }
};

passport.use(new JwtStrategy(options, strategy));

export default passport;
