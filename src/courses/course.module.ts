import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Student } from "../students/entities/student.entity";
import { Course } from "./entities/course.entity";
import { CourseController } from "./course.controller";
import { CourseService } from "./course.service";

@Module({
    imports: [TypeOrmModule.forFeature([Student, Course])],
    controllers: [CourseController],
    providers: [CourseService],
})
export class CourseModule {}