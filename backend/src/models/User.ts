import { DataTypes, Model } from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    // Must have
    declare UserName: string;
    declare PasswordHASH: string;
    declare EmailAddress: string;
    declare DateOfBirth: string;

    // can have (võivad olla, aga ei pea)
    declare id: CreationOptional<string>
    declare SignupDate: CreationOptional<string>
    declare UserStatus: CreationOptional<string>

    //Süsteemi väljad, tekivad automaatselt
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default function initUserModel(sequelize: Sequelize) {
    User.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4, //UUIDV4 on see mis genereerib uue id
            primaryKey: true
        },
        UserName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        PasswordHASH: {
            type: DataTypes.STRING,
            allowNull: false
        },
        DateOfBirth: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW
        },
        SignupDate: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW
        },
        UserStatus: {
            type: DataTypes.STRING,
            defaultValue: "unverified"
        },
        EmailAddress: {
            type: DataTypes.STRING,
            allowNull: false
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    },
    {
        sequelize,
        modelName: "User",
    })
    return User
}