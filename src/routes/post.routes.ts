import { Router } from 'express';
import { PostController } from '../controllers/post.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { schemas } from '../../shared/utils/validator';

const router = Router();
const postController = new PostController();


router.use(authenticate);

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);

router.get('/user/me', postController.getUserPosts);

router.post('/', validate(schemas.createPost), postController.createPost);
router.patch('/:id', validate(schemas.updatePost), postController.updatePost);
router.delete('/:id', postController.deletePost);

export default router;
