import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";

export class Category extends Model<InferAttributes<Category>, InferCreationAttributes<Category>> {

    // Must have
    
    declare Title: string
    //Can have
    declare id: CreationOptional<string>;
    declare Description: CreationOptional<string>
        
}

export default function initCategoryModel(sequelize: Sequelize) {
    Category.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            primaryKey: true
        },
        Title: {
            type: DataTypes.STRING,
            allowNull: false
            },
                    
        Description: {
            type: DataTypes.STRING,
            allowNull: true
            },
                   
        },
       
       
    {
        sequelize,
        modelName: "Category",
    })
    return Category;
}