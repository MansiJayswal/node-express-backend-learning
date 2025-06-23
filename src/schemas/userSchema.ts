import { z } from "zod";


//required error is used to set the error message for the required fields
// i.e not providing key in the request body
//nonempty is used to set the error message for the empty fields
// i.e providing empty string as value for the key

export const userSchema = z.object({
  name: z.string({ required_error: "Name is required" }).nonempty("Name cannot be empty"),
  email: z.string({ required_error: "Email is required" }).email("Invalid email address"),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters long"),
});

export type User = z.infer<typeof userSchema>;
