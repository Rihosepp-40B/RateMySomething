import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";

export class Report extends Model<InferAttributes<Report>, InferCreationAttributes<Report>> {

    // Must have
    declare Description: string;

    //Can have
    declare id: CreationOptional<string>;
    declare UserID: CreationOptional<string>
    declare ContentID: CreationOptional<string>
    declare CommentID: CreationOptional<string>
    declare ReportStatus: CreationOptional<string>

    //dbHas
    declare createdAt: CreationOptional<Date>
    declare updatedAt: CreationOptional<Date>
}

export default function initReportModel(sequelize: Sequelize) {
    Report.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            primaryKey: true
        },
        UserID: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'Users',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL',
        },
        ContentID: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'Contents',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE',
        },
        CommentID: {
            type: DataTypes.UUID,
            allowNull: true,
            // references: {
            //     model: 'Comments',
            //     key: 'id'
            // },
            // onUpdate: 'CASCADE',
            // onDelete: 'CASCADE',
        },
        Description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        ReportStatus: {
            type: DataTypes.STRING,
            defaultValue: "pending"
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    },
    {
        sequelize,
        modelName: "Report",
    })
    return Report;
}