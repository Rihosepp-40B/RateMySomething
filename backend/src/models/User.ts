import { DataTypes, Model } from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    // Must have
    declare UserName: string;
    declare PasswordHASH: string;
    declare EmailAddress: string;

    // can have (võivad olla, aga ei pea)
    declare id: CreationOptional<string>
    declare SignupDate: CreationOptional<string>
    declare UserStatus: CreationOptional<string>
    declare UserCollectionID: CreationOptional<string | null>
    declare ReviewListID: CreationOptional<string | null>
    declare UserCommentsIDs: CreationOptional<string | null>

    //Süsteemi väljad, tekivad automaatselt
    declare createdAt: CreationOptional<Date>
    declare modifiedAt: CreationOptional<Date>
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
        SignupDate: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW
        },
        UserStatus: {
            type: DataTypes.STRING,
            defaultValue: "unverified"
        },
        UserCollectionID: {
            type: DataTypes.STRING,
            allowNull: true
        },
        ReviewListID: {
            type: DataTypes.STRING,
            allowNull: true
        },
        EmailAddress: {
            type: DataTypes.STRING,
            allowNull: false
        },
        UserCommentsIDs: {
            type: DataTypes.STRING,
            allowNull: true
        },
        createdAt: DataTypes.DATE,
        modifiedAt: DataTypes.DATE,
    },
    {
        sequelize,
        modelName: "User",
    })
    return User
}