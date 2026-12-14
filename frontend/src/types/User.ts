export interface UserSummary {
    id: string
    UserName: string
    EmailAddress: string
    UserStatus: string
}
export interface User extends UserSummary {
    SignupDate: string
    DateOfBirth: string
}
export interface USerRegister {
    UserName: string
    EmailAddress: string
    UserStatus: string | null
    SignupDate: Date

}