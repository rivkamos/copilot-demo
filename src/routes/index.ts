import { Router } from 'express';

import { AuthController } from '../controllers/authController.js';
import { HealthController } from '../controllers/healthController.js';
import { TodoController } from '../controllers/todoController.js';
import { UserController } from '../controllers/userController.js';
import { todoRepository } from '../models/todoRepository.js';
import { userRepository } from '../models/userRepository.js';
import { AuthService } from '../services/authService.js';
import { HealthService } from '../services/healthService.js';
import { TodoService } from '../services/todoService.js';
import { UserService } from '../services/userService.js';
import { createAuthRoutes } from './authRoutes.js';
import { createHealthRoutes } from './healthRoutes.js';
import { createTodoRoutes } from './todoRoutes.js';
import { createUserRoutes } from './userRoutes.js';

const authService = new AuthService(userRepository);
const userService = new UserService(userRepository);
const todoService = new TodoService(todoRepository);
const healthService = new HealthService();

const authController = new AuthController(authService);
const userController = new UserController(userService);
const todoController = new TodoController(todoService);
const healthController = new HealthController(healthService);

export const apiRouter = Router();

apiRouter.use('/health', createHealthRoutes(healthController));
apiRouter.use('/auth', createAuthRoutes(authController));
apiRouter.use('/users', createUserRoutes(userController));
apiRouter.use('/todos', createTodoRoutes(todoController));
