export const userSchema = {
    name: { required: true, min: 2 },
    email: { required: true, pattern: /^\S+@\S+$/ },
    role: { required: true, options: ['Admin', 'Manager', 'User'] },
};
