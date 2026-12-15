import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";

export class Comment extends Model<InferAttributes<Comment>, InferCreationAttributes<Comment>> {

    // Must have
    declare Comment: string;

    //Can have
    declare id: CreationOptional<string>;
    declare UserID: CreationOptional<string>
    declare ContentID: CreationOptional<string>
        
    //dbHas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default function initReportModel(sequelize: Sequelize) {
    Comment.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            primaryKey: true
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
        Comment: {
            type: DataTypes.STRING,
            allowNull: false
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    },
    {
        sequelize,
        modelName: "Comment",
    })
    return Comment;
}