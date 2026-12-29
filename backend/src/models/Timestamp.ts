import { DataTypes, Model, UUIDV4 } from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";

export class Timestamp extends Model<InferAttributes<Timestamp>, InferCreationAttributes<Timestamp>> {

    //Can have
    declare id: CreationOptional<string>;
    declare UserID: CreationOptional<string>;
    declare ContentID: CreationOptional<string>;
    declare expiresAt: CreationOptional<Date>;

    //db Has
    declare createdAt: CreationOptional<Date>;
}

export default function initTimestampModel(sequelize: Sequelize) {
    Timestamp.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            primaryKey:true
        },
        UserID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE',
        },
        ContentID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'Contents',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE',
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        expiresAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: () => new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
    },
    {
        sequelize,
        modelName: "Timestamp",
        timestamps: true,
        updatedAt: false,
        indexes: [
            {
                name: "idx_expires_at",
                fields: ["expiresAt"],
            }
        ]
    })
    
    return Timestamp
}