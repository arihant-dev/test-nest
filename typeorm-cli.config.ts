import { DataSource } from "typeorm";
import { Student } from "./src/students/entities/student.entity";
import { StudentRefactor1777480557610 } from "./src/migrations/1777480557610-StudentRefactor";
import { Course } from "./src/courses/entities/course.entity";
import { Teacher } from "./src/teacher/entities/teacher.entity";
import { TeacherCreate1777486359609 } from "./src/migrations/1777486359609-TeacherCreate";
import { CoursesTeacherRelation1777884187700 } from "./src/migrations/1777884187700-CoursesTeacherRelation";


export default new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'pass123',
    database: 'postgres',
  entities: [Student, Course, Teacher],
  migrations: [CoursesTeacherRelation1777884187700, TeacherCreate1777486359609],
})