import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";

export class Content extends Model<InferAttributes<Content>,InferCreationAttributes<Content>> {

    //Must have
    declare Title: string;
    declare ImageData: Buffer;

    //Can have
    declare id: CreationOptional<string>;
    declare UserID: CreationOptional<string>
    declare CategoryID: CreationOptional<string>
    declare TotalRatingScore: CreationOptional<number>;
    declare RateCounter: CreationOptional<number>;

    //dbHas
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}


export default function initContentModel(sequelize: Sequelize) {
    Content.init(
        {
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
            Title: {
                type: DataTypes.STRING,
                allowNull: false
            },
            CategoryID: {
                type: DataTypes.UUID,
                allowNull: true,
                // references: {
                //     model: 'category',
                //     key: 'id'
                // },
                // onUpdate: 'CASCADE',
                // onDelete: 'SET NULL',
            },
            ImageData: {
                type: DataTypes.BLOB,
            },
            TotalRatingScore: {
                type: DataTypes.INTEGER,
            },
            RateCounter: {
                type: DataTypes.INTEGER,
            },
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: "Content"
        }
    )
    return Content;
}