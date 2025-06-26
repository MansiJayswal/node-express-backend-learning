import { createUsersTable } from "@/config/initDb";
import { createUser, deleteUser, getUserById, getUsers, updateUser } from "@/models/user.model";
import { Request, Response, Router } from "express";

createUsersTable();

const userRouter = Router();

userRouter.get('/', async (req: Request, res: Response) => {
    try {
        const users = await getUsers();
        res.status(200).json({
            status: 200,
            message: 'Users retrieved successfully',
            data: users
        });
    } catch (error) {
        console.error('Error in GET /users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

userRouter.get('/:id',async (req: Request, res: Response) => {
   try {
       const {id} = req.params;
       const user = await getUserById(Number(id));
       res.status(200).json({
           status: 200,
           message: 'User retrieved successfully',
           data: user
       });
   } catch (error) {
       console.error('Error in GET /users/:id:', error);
       res.status(500).json({ error: 'Internal server error' });
   }
});

userRouter.post('/', async (req: Request, res: Response) => {
    try {
        const { name, email } = req.body;
        console.log('POST request body:', req.body);
        const userDetails = {name, email};
        const createdUser = await createUser(userDetails);
        res.status(200).json({
            status: 200,
            message: 'User created successfully',
            data: createdUser
        });
    } catch (error) {
        console.error('Error in POST /users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}); 

userRouter.put('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        
        if (!name || !email) {
            return res.status(400).json({ 
                error: 'Missing required fields', 
                received: { name, email },
                body: req.body 
            });
        }
        
        const userDetails = {name, email};
        const updatedUser = await updateUser(Number(id), userDetails);
        res.status(200).json({
            status: 200,
            message: 'User updated successfully',
            data: updatedUser
        });
    } catch (error) {
        console.error('Error in PUT /users/:id:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

userRouter.delete('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        
        const existingUser = await getUserById(Number(id));
        
        if (!existingUser || (Array.isArray(existingUser) && existingUser.length === 0)) {
            return res.status(404).json({
                status: 404,
                message: 'User not found',
                error: `User with id ${id} does not exist`
            });
        }
        
        await deleteUser(Number(id));
        res.status(200).json({
            status: 200,
            message: 'User deleted successfully'
        });
    } catch (error) {
        console.error('Error in DELETE /users/:id:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default userRouter;