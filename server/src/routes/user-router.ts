import { Router } from 'express'
import User from '../models/User.model';
import ResourceAlreadyExistsError from '../exceptions/ResourceAlreadyExistsError';

const userRouter = Router();



userRouter.get('/', async (req, res, next) => {
  User.find()
    .then((users) => {
      return res.json(users);
    })
    .catch((err) => {
      next(err);
    })
})

userRouter.post('/', async (req, res, next) => {
  const { username } = req.body;

  try {
    // String() keeps an object in the body from being used as a Mongo query
    const existing = await User.findOne({ username: String(username) });
    if (existing) {
      return next(new ResourceAlreadyExistsError);
    }

    await new User({ username }).save();
    return res.status(201).json({
      status: "Created"
    });
  } catch (err) {
    return next(err);
  }
})


export default userRouter;
