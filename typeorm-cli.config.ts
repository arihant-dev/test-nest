import { DataSource } from "typeorm";
import { Student } from "./src/students/entities/student.entity";
import { StudentRefactor1777480557610 } from "./src/migrations/1777480557610-StudentRefactor";
import { Course } from "./src/courses/entities/course.entity";


export default new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'pass123',
    database: 'postgres',
  entities: [Student, Course],
  migrations: [StudentRefactor1777480557610],
})