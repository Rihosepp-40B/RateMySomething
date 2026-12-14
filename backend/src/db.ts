import { Sequelize, DataTypes } from "sequelize";

//modelpaths
import UserModel from "./models/User.ts";
import ContentModel from "./models/Content.ts";
import ReportModel from "./models/Report.ts";
import { report } from "node:process";
import CommentModel from "./models/Comment.ts";

const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USERNAME!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOSTNAME!,
        dialect: "mariadb",
        logging: console.log
    }
)

//andmebaasiühendus
const connect = async (): Promise<void> =>
{
    try{
        await sequelize.authenticate();
        console.log("Connection established")
    } catch (error)
    {
        console.log("db connection error", error)
    }
}

//mudeli registratsioon
const _User = UserModel(sequelize)
const _Content = ContentModel(sequelize)
const _Report = ReportModel(sequelize)
const _Comment = CommentModel(sequelize)

//andmebaasi instants ja seotused
const db =
{
    Sequelize, sequelize,
    //(modelobj)
    users: _User,
    contents: _Content,
    reports: _Report,
    comments: _Comment
}

const sync = async(): Promise<void> =>
{
    await sequelize.sync({alter:true})
    console.log("Synchronization comp1337")
}

export {db, sync, connect}
