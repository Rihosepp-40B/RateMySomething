export interface UserSummary {
    id: string
    UserName: string
    EmailAddress: string
    UserStatus: string
}
export interface User extends UserSummary {
    SignupDate: Date
    DateOfBirth: Date
}
export interface UserRegister {
    UserName: string
    EmailAddress: string
    UserStatus: string | null
    SignupDate: Date
    DateOfBirth: Date
    Password: string
    PasswordConfirmation: string | null
}