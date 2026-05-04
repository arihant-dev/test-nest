import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Type } from "class-transformer";
import { Teacher } from "./entities/teacher.entity";
import { Course } from "../courses/entities/course.entity";
import { TeacherController } from "./teacher.controller";
import { TeacherService } from "./teacher.service";

@Module({
    imports: [TypeOrmModule.forFeature([Teacher, Course])],
    controllers: [TeacherController],
    providers: [TeacherService],
})
export class TeacherModule {}