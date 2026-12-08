import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";

export class Content extends Model<InferAttributes<Content>,InferCreationAttributes<Content>> {

    //Must have
    declare Title: string;
    declare ImageFile: string;
    declare Category: string

    //Can have
    declare id: CreationOptional<string>;
    declare ImageId: CreationOptional<string>
    declare TotalRatingScore: CreationOptional<number>;
    declare RateCounter: CreationOptional<number>;

    //dbHas
    declare createdAt: CreationOptional<Date>;
    declare modifiedAt: CreationOptional<Date>;
}


export default function initContentModel(sequelize: Sequelize) {
    Content.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },
            Title: {
                type: DataTypes.STRING,
                allowNull: false
            },
            ImageId: {
                type: DataTypes.STRING,
            },
            ImageFile: {
                type: DataTypes.STRING,
                allowNull: false
            },
            Category: {
                type: DataTypes.STRING,
                allowNull: false
            },
            TotalRatingScore: {
                type: DataTypes.INTEGER,
            },
            RateCounter: {
                type: DataTypes.INTEGER,
            },
            createdAt: DataTypes.DATE,
            modifiedAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: "Content"
        }
    )
    return Content;
}