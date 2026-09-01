export interface User {
    _id: string;
    email: string;
    passwordHash: string;
    name: string;
    contactPhone?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface CreateUserDTO {
    email: string;
    password: string;
    name: string;
    contactPhone?: string;
}
//# sourceMappingURL=user.interface.d.ts.map